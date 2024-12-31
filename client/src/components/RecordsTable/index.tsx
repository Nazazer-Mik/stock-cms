import { useReducer } from "react";
import { StockMinRecord } from "../../utils";
import StockRecordRow from "../StockRecordRow";
import "./styles.scss";
import CheckBox from "../CheckBox";
import { useSelectedRows, useSelectedRowsDispatch } from "./rowsContext";

interface RecordsTableType {
  records: StockMinRecord[];
}

export default function RecordsTable({ records }: RecordsTableType) {
  const selectedRows = useSelectedRows();
  const dispatchSelectedRows = useSelectedRowsDispatch();

  return (
    <table className="items-container">
      <thead>
        <tr className="item">
          <th>
            <CheckBox
              onSelect={(checked) =>
                dispatchSelectedRows({
                  type: "ALL",
                  payload: { id: "1", checked: checked },
                })
              }
              checked={selectedRows[1]}
            />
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
              dispatchSelectedRows({
                type: "ROW",
                payload: { id: r._id, checked: checked },
              })
            }
          />
        ))}
      </tbody>
    </table>
  );
}
