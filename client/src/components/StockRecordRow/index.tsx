import { Link } from "@tanstack/react-router";
import "./styles.scss";
import { StockMinRecord } from "../../utils";

interface StockRecordRowParams {
  recordMinInfo: StockMinRecord;
}

export default function StockRecordRow({
  recordMinInfo,
}: StockRecordRowParams) {
  const date = new Date(recordMinInfo.timeSubmitted);
  return (
    <tr className="stock-record-line">
      <td>
        <input type="checkbox" />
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
