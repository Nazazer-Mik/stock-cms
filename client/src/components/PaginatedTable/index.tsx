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
import { useLocation, useNavigate } from "@tanstack/react-router";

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
  data: (string | ReactNode)[][] | null;
  pages: number;
  keyIndex: number;
  linkIndex?: number;
  page: number;
  setPage: (page: number) => void;
}

export default function PaginatedTable({
  headers,
  data,
  pages,
  keyIndex,
  linkIndex,
  page,
  setPage,
}: IPaginatedTableProps) {
  const location = useLocation().href;
  const navigate = useNavigate({ from: location });

  return (
    <div className="paginated-table-container">
      <ThemeProvider theme={theme}>
        <TableContainer>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                {headers.map((h, i) => {
                  const align = i === 0 ? "left" : "center";
                  return (
                    <TableCell align={align} key={h}>
                      {h}
                    </TableCell>
                  );
                })}
              </TableRow>
            </TableHead>
            <TableBody>
              {data &&
                data.map((row, j) => (
                  <TableRow
                    sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                    key={row[keyIndex]?.toString()}
                    onClick={() => {
                      if (linkIndex) {
                        navigate({ to: row[linkIndex] as string });
                      }
                    }}
                  >
                    {row.map((field, i) => {
                      if (i + 1 > headers.length) return;

                      const align = i === 0 ? "left" : "center";

                      return (
                        <TableCell
                          align={align}
                          key={i.toString()}
                          style={{
                            maxWidth: "15vw",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {field}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Pagination
          count={pages}
          color="primary"
          page={page}
          onChange={(e, v) => setPage(v)}
        />
      </ThemeProvider>
    </div>
  );
}
