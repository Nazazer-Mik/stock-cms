import { Link } from "@tanstack/react-router";
import "./styles.scss";
import { StockMinRecord } from "../../utils";

interface StockRecordRowParams {
  recordMinInfo: StockMinRecord;
  onSelect: (new_state: boolean) => void;
  selected: boolean;
}

export default function StockRecordRow({
  recordMinInfo,
  onSelect,
  selected,
}: StockRecordRowParams) {
  const date = new Date(recordMinInfo.timeSubmitted);
  return (
    <tr className="stock-record-line">
      <td>
        <input
          type="checkbox"
          onChange={(e) => onSelect(e.currentTarget.checked)}
          checked={selected}
        />
      </td>
      <td>
        <Link
          to="/records/$stockTakeId"
          params={{ stockTakeId: recordMinInfo._id }}
        >
          {`${`${date.getDate()}`.padStart(2, "0")}.${`${date.getMonth()}`.padStart(2, "0")}.${date.getFullYear()}`}
        </Link>
      </td>
      <td>
        <Link
          to="/records/$stockTakeId"
          params={{ stockTakeId: recordMinInfo._id }}
        >
          {`${`${date.getHours()}`.padStart(2, "0")}:${`${date.getMinutes()}`.padStart(2, "0")}:${`${date.getSeconds()}`.padStart(2, "0")}`}
        </Link>
      </td>
      <td>
        <Link
          to="/records/$stockTakeId"
          params={{ stockTakeId: recordMinInfo._id }}
        >
          {recordMinInfo.agent}
        </Link>
      </td>
      <td>
        <Link
          to="/records/$stockTakeId"
          params={{ stockTakeId: recordMinInfo._id }}
        >
          {recordMinInfo.itemsMissing}
        </Link>
      </td>
      <td>
        <Link
          to="/records/$stockTakeId"
          params={{ stockTakeId: recordMinInfo._id }}
        >
          {recordMinInfo.itemsOrdered ? "Yes" : "No"}
        </Link>
      </td>
    </tr>
  );
}
