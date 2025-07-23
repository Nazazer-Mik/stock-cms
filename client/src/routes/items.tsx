import { createFileRoute } from "@tanstack/react-router";
import "../styles/items.scss";
import BodySection from "../components/BodySection";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import { FormEvent, useEffect, useState } from "react";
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
import { StyledTooltip } from "../components/StyledTooltip";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import AlertDialog from "../components/AlertDialog";

export const Route = createFileRoute("/items")({
  component: RouteComponent,
});

interface IItem {
  _id: any;
  name: string;
  minimum: number;
  price: number;
}

function RouteComponent() {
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

  // Dialog setup
  const [dialogOpen, setDialogOpen] = useState(false);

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
    } catch (e) {
      console.log(e);
    }
  };

  // Table setup
  const headers = ["Item name", "Minimum stock", "Price", "Actions"];

  const itemsArray = items.length
    ? items.map((i) => [
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
          }}
        >
          <div
            style={{
              marginRight: "15px",
              borderRadius: "50px",
              backgroundColor: "#e0f0e5",
            }}
          >
            <Inventory2Icon
              style={{
                width: "40px",
                height: "40px",
                padding: "5px",
              }}
            />
          </div>
          {i.name}
        </div>,
        i.minimum,
        i.price,
        <div className="item-actions">
          <div className="bin">
            <StyledTooltip title="Delete" placement="right">
              <DeleteForeverIcon onClick={() => openRemDialog(i._id)} />
            </StyledTooltip>
          </div>
        </div>,
      ])
    : null;

  const addItem = async (e: FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();

      const formData = new FormData(e.currentTarget);
      const itemData: Record<string, any> = {};
      formData.forEach((v, k) => {
        const key = (k as string).replace("item-", "");
        itemData[key] = v;
      });

      const item = itemData as IItem;

      await $api.post("items", {
        item,
      });
      await fetchData();

      setDialogOpen(false);
    } catch (e) {
      console.log(e);
    }
  };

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
            onClick={() => setDialogOpen(true)}
          >
            Add Item
          </StyledButton>
        </div>
        <PaginatedTable
          headers={headers}
          data={itemsArray}
          pages={options.pagesTotal}
          keyIndex={0}
          page={options.pageNumber}
          setPage={(v) =>
            setOptions({
              ...options,
              pageNumber: v,
            })
          }
        />
      </BodySection>
      <StyledDialog
        title="Add new item to the list"
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
      >
        <DialogContent sx={{ paddingBottom: 0 }}>
          <form onSubmit={addItem}>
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
            />
            <div className="stock-item-numbers">
              <div>
                <label htmlFor="item-min" className="dialog-label">
                  Minimum Stock
                </label>
                <TextField
                  margin="none"
                  id="item-minimum"
                  name="item-minimum"
                  type="number"
                  variant="outlined"
                  defaultValue={0}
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
                  type="number"
                  variant="outlined"
                  defaultValue={0}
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
            <DialogActions style={{ marginTop: "15px" }}>
              <StyledButton
                onClick={() => setDialogOpen(false)}
                variant="outlined"
              >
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
