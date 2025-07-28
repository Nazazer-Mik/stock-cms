import TextField from "@mui/material/TextField";
import "./styles.scss";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useState } from "react";

const theme = createTheme({
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#0ac2dc",
          },
        },
      },
    },
  },
});

interface IItemRecordProps {
  name: string;
  minimum: number;
}

export default function ItemRecord({ name, minimum }: IItemRecordProps) {
  return (
    <div className="item-record-tile">
      <p>{name}</p>
      <div className="numbers">
        <p>Expected: {minimum}</p>
        <ThemeProvider theme={theme}>
          <TextField
            variant="outlined"
            placeholder="Item quantity"
            type="number"
          />
        </ThemeProvider>
      </div>
    </div>
  );
}
