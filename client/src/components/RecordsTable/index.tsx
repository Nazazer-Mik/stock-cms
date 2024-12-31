import { useReducer } from "react";
import { StockMinRecord } from "../../utils";
import StockRecordRow from "../StockRecordRow";
import "./styles.scss";

interface RecordsTableType {
  records: StockMinRecord[];
}

interface RowsSelection {
  [index: string]: boolean;
}

interface RowsSelectionAction {
  type: "ALL" | "ROW";
  payload: {
    id: string;
    checked: boolean;
  };
}

function SelectedRowsReducer(
  state: RowsSelection,
  action: RowsSelectionAction
) {
  const { type, payload } = action;

  switch (type) {
    case "ALL":
      let generalState = true;

      // See if all boxes are checked
      for (const [k, v] of Object.entries(state)) {
        if (k === "1") continue;
        generalState &&= v;
      }

      // If All checked -> uncheck all
      // If some unchecked -> check all
      const newState: RowsSelection = { ...state };
      Object.keys(state).forEach((k) => (newState[k] = !generalState));

      return newState;
    case "ROW":
      let generalStateRow = true;

      for (const [k, v] of Object.entries(state)) {
        if (k === payload.id || k === "1") continue;
        generalStateRow &&= v;
      }

      if (payload.checked) {
        if (generalStateRow) {
          return {
            ...state,
            "1": true,
            [payload.id]: true,
          };
        } else {
          return {
            ...state,
            [payload.id]: true,
          };
        }
      } else {
        return {
          ...state,
          "1": false,
          [payload.id]: false,
        };
      }
  }
}

export default function RecordsTable({ records }: RecordsTableType) {
  const [selectedRows, dispatchSelectedRows] = useReducer(
    SelectedRowsReducer,
    (() => {
      const rows = records.reduce((rows, r) => {
        rows[r._id] = false;
        return rows;
      }, {} as RowsSelection);
      rows[1] = false;

      return rows;
    })()
  );

  console.log(selectedRows);

  return (
    <table className="items-container">
      <thead>
        <tr className="item">
          <th>
            <input
              type="checkbox"
              onChange={(e) =>
                dispatchSelectedRows({
                  type: "ALL",
                  payload: { id: "1", checked: e.currentTarget.checked },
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
