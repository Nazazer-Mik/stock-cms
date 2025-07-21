import Button, { ButtonTypeMap } from "@mui/material/Button";
import { PopperPlacementType } from "@mui/material/Popper";
import Tooltip from "@mui/material/Tooltip";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { ReactNode } from "react";

interface IStyledButtonProps {
  variant: "text" | "outlined" | "contained";
  startIcon?: ReactNode;
  children: any;
  onClick?: () => void;
  type?: "button" | "submit" | "reset" | undefined;
}

const theme = createTheme({
  palette: {
    primary: {
      main: "#435058",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          fontFamily: "Inter, sans-serif",
          fontWeight: "400",
          fontSize: "1rem",
        },
      },
    },
  },
});

export function StyledButton({
  variant,
  startIcon,
  children,
  onClick,
  type = "button",
}: IStyledButtonProps) {
  return (
    <ThemeProvider theme={theme}>
      <Button
        variant={variant}
        startIcon={startIcon}
        sx={{ textTransform: "none" }}
        onClick={onClick}
        type={type}
      >
        {children}
      </Button>
    </ThemeProvider>
  );
}
