import { createTheme, ThemeProvider } from "@mui/material/styles";
import TableContainer from "@mui/material/TableContainer";
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";

const theme = createTheme({
  palette: {
    primary: {
      main: "#c86900",
    },
  },
});

interface IrecordsTableProps {
  data: (string | number)[][];
}

function chooseColor(current: number, minimum: number) {
  if (current === 0) {
    return "#FF8080";
  } else if (current < minimum) {
    return "#FFC280";
  } else {
    return "transparent";
  }
}

export default function RecordsTable({ data }: IrecordsTableProps) {
  const headers = ["Item name", "Current stock", "Minimum stock"];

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
                    key={row[0]?.toString()}
                    style={{
                      backgroundColor: chooseColor(
                        Number(row[1]),
                        Number(row[2])
                      ),
                    }}
                  >
                    {row.map((field, i) => {
                      if (i + 1 > headers.length) return;

                      const align = i === 0 ? "left" : "center";

                      return (
                        <TableCell align={align} key={i.toString()}>
                          {field}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
      </ThemeProvider>
    </div>
  );
}
