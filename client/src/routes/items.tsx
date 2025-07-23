import { createFileRoute } from "@tanstack/react-router";
import "../styles/items.scss";
import BodySection from "../components/BodySection";
import InventoryIcon from "@mui/icons-material/Inventory";
import { FormEvent, useState } from "react";
import { ITableOptions } from "../utils";
import { StyledButton } from "../components/StyledButton";
import AddIcon from "@mui/icons-material/Add";
import StyledDialog from "../components/StyledDialog";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import $api from "../http/axios-client";
import { ValidationError } from "yup";
import InputAdornment from "@mui/material/InputAdornment";

export const Route = createFileRoute("/items")({
  component: RouteComponent,
});

interface IItem {
  name: string;
  curr: number;
  min: number;
  price: number;
}

function RouteComponent() {
  const [options, setOptions] = useState<ITableOptions>({
    pageNumber: 1,
    pagesTotal: 1,
    search: "",
  });

  // Dialog setup
  const [dialogOpen, setDialogOpen] = useState(false);

  // Table setup
  const headers = [
    "Item name",
    "Current stock",
    "Minimum stock",
    "Price",
    "Status",
    "Actions",
  ];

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

      console.log(item);

      await $api.post("items", {
        item,
      });
      // await fetchData();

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
        icon={<InventoryIcon />}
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
                <label htmlFor="item-curr" className="dialog-label">
                  Current Stock
                </label>
                <TextField
                  autoFocus
                  margin="none"
                  id="item-curr"
                  name="item-curr"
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
                <label htmlFor="item-min" className="dialog-label">
                  Minimum Stock
                </label>
                <TextField
                  autoFocus
                  margin="none"
                  id="item-min"
                  name="item-min"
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
            </div>
            <label htmlFor="item-price" className="dialog-label">
              Price
            </label>
            <TextField
              autoFocus
              margin="none"
              id="item-price"
              name="item-price"
              type="number"
              fullWidth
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
    </div>
  );
}
