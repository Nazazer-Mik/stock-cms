import { createTheme, ThemeProvider } from "@mui/material/styles";
import TextField from "@mui/material/TextField";

const theme = createTheme({
  palette: {
    primary: {
      main: "#00000060",
    },
  },
  components: {
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontFamily: "Inter, sans-serif",
          fontWeight: "400",
          fontSize: "1.1em",
          marginLeft: "5px",
        },
        shrink: {
          marginLeft: "-2px",
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: "10px",
          width: "25vw",
        },
        input: {
          fontFamily: "Inter, sans-serif",
          fontWeight: "400",
          fontSize: "1.1em",
          paddingLeft: "25px",
          paddingRight: "25px",
        },
      },
    },
  },
});

interface ILightSearchProps {
  placeholder: string;
  value: string;
  setValue: (val: string) => void;
}

export default function LightSearch({
  placeholder,
  value,
  setValue,
}: ILightSearchProps) {
  return (
    <ThemeProvider theme={theme}>
      <TextField
        // id="outlined-password-input"
        label={placeholder}
        value={value}
        onChange={(e) => setValue(e.currentTarget.value)}
      />
    </ThemeProvider>
  );
}
