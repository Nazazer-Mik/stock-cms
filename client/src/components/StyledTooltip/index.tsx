import { PopperPlacementType } from "@mui/material/Popper";
import Tooltip from "@mui/material/Tooltip";
import { createTheme, ThemeProvider } from "@mui/material/styles";

interface IStyledTooltipProps {
  title: string;
  placement: PopperPlacementType;
  children: any;
  disabled?: boolean;
}

const theme = createTheme({
  palette: {
    primary: {
      main: "#435058",
    },
  },
  components: {
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontFamily: "Inter, sans-serif",
          fontWeight: "400",
          fontSize: "0.85rem",
        },
      },
    },
  },
});

export function StyledTooltip({
  title,
  placement,
  children,
  disabled = false,
}: IStyledTooltipProps) {
  return (
    <ThemeProvider theme={theme}>
      <Tooltip
        className="styled-tooltip"
        title={title}
        placement={placement}
        arrow
        disableHoverListener={disabled}
        disableFocusListener={disabled}
        disableTouchListener={disabled}
        disableInteractive={disabled}
      >
        {children}
      </Tooltip>
    </ThemeProvider>
  );
}
