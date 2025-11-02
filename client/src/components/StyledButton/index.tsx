import Button from "@mui/material/Button";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { ReactNode } from "react";

interface IStyledButtonProps {
  variant: "text" | "outlined" | "contained";
  startIcon?: ReactNode;
  children: any;
  onClick?: () => void;
  type?: "button" | "submit" | "reset" | undefined;
  disabled?: boolean;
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

          "&.Mui-disabled": {
            color: "#e9f2f2 !important",
            backgroundColor: "#818487 !important",
          },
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
  disabled = false,
}: IStyledButtonProps) {
  return (
    <ThemeProvider theme={theme}>
      <Button
        variant={variant}
        startIcon={startIcon}
        sx={{ textTransform: "none" }}
        onClick={onClick}
        type={type}
        disabled={disabled}
      >
        {children}
      </Button>
    </ThemeProvider>
  );
}
