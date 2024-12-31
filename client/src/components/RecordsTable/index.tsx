import { useState } from "react";
import { StockMinRecord } from "../../utils";
import StockRecordRow from "../StockRecordRow";
import "./styles.scss";

interface RecordsTableType {
  records: StockMinRecord[];
}

interface RowsSelection {
  [index: string]: boolean;
}

export default function RecordsTable({ records }: RecordsTableType) {
  const [selectedRows, setSelectedRows] = useState<RowsSelection>(() => {
    return records.reduce((rows, r) => {
      rows[r._id] = false;
      return rows;
    }, {} as RowsSelection);
  });

  return (
    <table className="items-container">
      <thead>
        <tr className="item">
          <th>
            <input type="checkbox" />
          </th>
          <th>Completed On</th>
          <th>Time</th>
          <th>Handled By</th>
          <th>Missing Items</th>
          <th>Items ordered</th>
        </tr>
      </thead>

      <tbody>
        {records.map((r) => (
          <StockRecordRow
            recordMinInfo={r}
            key={r._id}
            selected={selectedRows[r._id]}
            onSelect={(checked) =>
              setSelectedRows({ ...selectedRows, [r._id]: checked })
            }
          />
        ))}
      </tbody>
    </table>
  );
}
