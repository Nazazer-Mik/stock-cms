import { createTheme, ThemeProvider } from "@mui/material/styles";
import Pagination from "@mui/material/Pagination";
import TableContainer from "@mui/material/TableContainer";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import Paper from "@mui/material/Paper";
import "./styles.scss";
import { ReactNode } from "react";

const theme = createTheme({
  palette: {
    primary: {
      main: "#c86900",
    },
  },
  components: {
    MuiInputLabel: {
      styleOverrides: {
        root: {
          //   fontFamily: "Inter, sans-serif",
        },
      },
    },
  },
});

interface IPaginatedTableProps {
  headers: string[];
  data: (string | ReactNode)[][];
}

export default function PaginatedTable({
  headers,
  data,
}: IPaginatedTableProps) {
  return (
    <div className="paginated-table-container">
      <ThemeProvider theme={theme}>
        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                {headers.map((h, i) => {
                  const align = i === 0 ? "left" : "center";
                  return <TableCell align={align}>{h}</TableCell>;
                })}
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((row) => (
                <TableRow
                  // key={row.name}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  {row.map((field, i) => {
                    const align = i === 0 ? "left" : "center";

                    return <TableCell align={align}>{field}</TableCell>;
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Pagination count={10} color="primary" />
      </ThemeProvider>
    </div>
  );
}
