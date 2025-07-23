import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { ReactNode } from "@tanstack/react-router";
import "./styles.scss";

interface IStyledDialogProps {
  title: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

const theme = createTheme({
  components: {
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: "white",
          padding: "2px 7px",
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          textShadow: "none",
          textDecoration: "none",
          color: "black",
          textAlign: "left",
          fontFamily: "Roboto, sans-serif",
          fontWeight: "500",
          fontSize: "1.4rem",
        },
      },
    },
    MuiDialogContentText: {
      styleOverrides: {
        root: {
          fontFamily: "Inter, sans-serif",
          color: "#435058",
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          input: {
            fontFamily: "Inter, sans-serif",
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#0ac2dc",
          },
        },
      },
    },
    MuiInput: {
      styleOverrides: {
        underline: {
          "&:after": {
            borderBottomColor: "#0ac2dc",
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontFamily: "Inter, sans-serif",

          "&.Mui-focused": {
            color: "#0ac2dc",
          },
        },
      },
    },
  },
});

export default function StyledDialog({
  title,
  open,
  onClose,
  children,
}: IStyledDialogProps) {
  return (
    <ThemeProvider theme={theme}>
      <Dialog open={open} onClose={onClose}>
        <DialogTitle>{title}</DialogTitle>
        {children}
      </Dialog>
    </ThemeProvider>
  );
}
