import { createFileRoute } from "@tanstack/react-router";
import "../styles/items.scss";
import BodySection from "../components/BodySection";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import { FormEvent, useEffect, useRef, useState } from "react";
import { ITableOptions } from "../utils";
import { StyledButton } from "../components/StyledButton";
import AddIcon from "@mui/icons-material/Add";
import StyledDialog from "../components/StyledDialog";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import $api from "../http/axios-client";
import InputAdornment from "@mui/material/InputAdornment";
import { useDebounce } from "@uidotdev/usehooks";
import PaginatedTable from "../components/PaginatedTable";
import AlertDialog from "../components/AlertDialog";
import Bin from "../components/Bin";
import Edit from "../components/Edit";
import { usePopup } from "../components/PopupWindow";
import { AxiosError } from "axios";
import { IItem } from "../models/IItem";
import EmptyPlaceholder from "../components/EmptyPlaceholder";
import { FcAddDatabase } from "react-icons/fc";
import InvisibleCopy from "../components/InvisibleCopy";
import ExternalLink from "../components/ExternalLink";

export const Route = createFileRoute("/items")({
  component: RouteComponent,
});

const INPUT_DEFAULTS = {
  name: "",
  minimum: 0,
  price: 0,
  sku: "",
  link: "",
};

function generateItemIcon(itemName: string) {
  return (
    <div className="item-icon">
      <div className="icon">
        <Inventory2Icon />
      </div>
      <InvisibleCopy>{itemName}</InvisibleCopy>
    </div>
  );
}

function RouteComponent() {
  const showPopup = usePopup();

  const [errorText, setErrorText] = useState("");
  const [items, setItems] = useState<IItem[]>([]);
  const [options, setOptions] = useState<ITableOptions>({
    pageNumber: 1,
    pagesTotal: 1,
    search: "",
  });
  const debouncedUserSearch = useDebounce(options.search, 300);

  const fetchData = async () => {
    try {
      (async () => {
        const usersDataRes = (
          await $api.get("items", {
            params: {
              search: options.search,
              page: options.pageNumber,
              pageSize: 20,
            },
          })
        ).data;

        setItems(usersDataRes.items);
        setOptions({ ...options, pagesTotal: usersDataRes.options.pagesTotal });
      })();
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    fetchData();
  }, [debouncedUserSearch, options.pageNumber]);

  // Add / Edit Methods
  const getItemTrimmed = (formData: FormData) => {
    const itemData: Record<string, any> = {};
    formData.forEach((v, k) => {
      const key = (k as string).replace("item-", "");
      itemData[key] = v;
    });

    const item = itemData as IItem;
    return { ...item, name: item.name.trim() };
  };

  const addItem = async (e: FormEvent<HTMLFormElement>, id: string) => {
    try {
      e.preventDefault();

      const formData = new FormData(e.currentTarget);
      const itemTrimmed = getItemTrimmed(formData);

      await $api.post("items", {
        item: itemTrimmed,
      });
      await fetchData();

      closeDialog();
      showPopup("Item successfully created!", "SUCCESS");
    } catch (e) {
      if (e instanceof AxiosError) {
        if (e.status === 400) {
          setErrorText((e.response as any).data.fieldInfo);
        }
      } else {
        console.log(e);
      }
    }
  };

  const editItem = async (e: FormEvent<HTMLFormElement>, id: string) => {
    try {
      e.preventDefault();

      const formData = new FormData(e.currentTarget);
      const itemTrimmed = getItemTrimmed(formData);

      await $api.put("items", {
        item: itemTrimmed,
        id: id,
      });

      await fetchData();
      setDialogOpen(false);
    } catch (e) {
      console.log(e);
    }
  };

  // Dialog setup
  const [inputDefaults, setInputDefaults] = useState(INPUT_DEFAULTS);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogFunction, setDialogFunction] = useState<
    (e: FormEvent<HTMLFormElement>) => any
  >(() => addItem);

  const openDialog = (mode: "create" | "edit", id: any = null) => {
    if (mode === "edit") {
      const item = items.filter((i) => i._id == id)[0];

      setInputDefaults({
        ...item,
      });
      setDialogFunction(() => (e: any) => editItem(e, item._id));
    } else {
      setInputDefaults(INPUT_DEFAULTS);
      setDialogFunction(() => addItem);
    }

    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setErrorText("");
  };

  // Alert dialog setup
  const [idToDelete, setIdToDelete] = useState("");
  const [remDialogOpen, setRemDialogOpen] = useState(false);

  const openRemDialog = (id: any) => {
    setRemDialogOpen(true);
    setIdToDelete(id);
  };

  const deleteItem = async () => {
    try {
      await $api.delete("items", {
        data: {
          id: idToDelete,
        },
      });
      await fetchData();
      setRemDialogOpen(false);
      setIdToDelete("");
      showPopup("Item successfully deleted!", "SUCCESS");
    } catch (e) {
      console.log(e);
    }
  };

  // Table setup
  const headers = [
    "Item name",
    "Minimum stock",
    "Price",
    "SKU",
    "Product URL",
    "Added by",
    "Actions",
  ];

  const itemsArray = items.length
    ? items.map((i) => [
        generateItemIcon(i.name),
        i.minimum,
        i.price,
        <center>
          <InvisibleCopy>{i.sku}</InvisibleCopy>
        </center>,
        <ExternalLink href={i.link} />,
        i.addedBy,
        <div className="item-actions">
          <Edit editFunction={() => openDialog("edit", i._id)} />
          <Bin deleteFunction={() => openRemDialog(i._id)} />
        </div>,
        i._id,
      ])
    : null;

  return (
    <div className="items-page-container">
      <BodySection
        title="Stock Items Management"
        description="Add, remove or edit items used in stock takes"
        icon={<Inventory2Icon />}
        searchValue={options.search}
        searchPlaceholder="Search items..."
        setSearchValue={(v) => setOptions({ ...options, search: v })}
      >
        <div className="button-panel">
          <StyledButton
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => openDialog("create")}
          >
            Add Item
          </StyledButton>
        </div>
        {itemsArray && itemsArray.length ? (
          <PaginatedTable
            headers={headers}
            data={itemsArray}
            pages={options.pagesTotal}
            keyIndex={5}
            page={options.pageNumber}
            setPage={(v) =>
              setOptions({
                ...options,
                pageNumber: v,
              })
            }
          />
        ) : (
          <EmptyPlaceholder
            message={
              <>
                No items here yet! Get started with{" "}
                <u onClick={() => openDialog("create")}> creating one </u>
              </>
            }
            icon={<FcAddDatabase />}
          />
        )}
      </BodySection>
      <StyledDialog
        title="Add new item to the list"
        open={dialogOpen}
        onClose={closeDialog}
      >
        <DialogContent sx={{ paddingBottom: 0 }}>
          <form onSubmit={dialogFunction}>
            <label htmlFor="item-name" className="dialog-label">
              Item Name
            </label>
            <TextField
              autoFocus
              margin="none"
              id="item-name"
              name="item-name"
              type="text"
              fullWidth
              variant="outlined"
              placeholder="Example: Foam Cleaner"
              required
              defaultValue={inputDefaults.name}
            />
            <div className="stock-item-numbers">
              <div>
                <label htmlFor="item-minimum" className="dialog-label">
                  Minimum Stock
                </label>
                <TextField
                  margin="none"
                  id="item-minimum"
                  name="item-minimum"
                  type="number"
                  variant="outlined"
                  defaultValue={inputDefaults.minimum}
                  slotProps={{
                    htmlInput: {
                      min: 0,
                    },
                  }}
                />
              </div>
              <div>
                <label htmlFor="item-price" className="dialog-label">
                  Price
                </label>
                <TextField
                  margin="none"
                  id="item-price"
                  name="item-price"
                  type="float"
                  variant="outlined"
                  defaultValue={inputDefaults.price}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">£</InputAdornment>
                      ),
                    },
                    htmlInput: {
                      min: 0,
                    },
                  }}
                />
              </div>
            </div>
            <label htmlFor="item-sku" className="dialog-label">
              Product Code
            </label>
            <TextField
              autoFocus
              margin="none"
              id="item-sku"
              name="item-sku"
              type="text"
              fullWidth
              variant="outlined"
              placeholder="SKU/Barcode/Model number"
              defaultValue={inputDefaults.sku}
            />

            <div style={{ height: "15px" }} />

            <label htmlFor="item-link" className="dialog-label">
              Purchase Link
            </label>
            <TextField
              autoFocus
              margin="none"
              id="item-link"
              name="item-link"
              type="text"
              fullWidth
              variant="outlined"
              placeholder="https://example.com/product"
              defaultValue={inputDefaults.link}
            />

            <p className="error" style={{ textAlign: "center" }}>
              {errorText}
            </p>
            <DialogActions style={{ marginTop: "15px" }}>
              <StyledButton onClick={closeDialog} variant="outlined">
                Cancel
              </StyledButton>
              <StyledButton type="submit" variant="outlined">
                Submit
              </StyledButton>
            </DialogActions>
          </form>
        </DialogContent>
      </StyledDialog>
      <AlertDialog
        title="Are you sure you want to delete this item?"
        open={remDialogOpen}
        onClose={() => setRemDialogOpen(false)}
        onSubmit={deleteItem}
      />
    </div>
  );
}
