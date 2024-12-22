import { Link } from "@tanstack/react-router";
import "./styles.scss";
import { StockMinRecord } from "../../utils";

interface StockRecordRowParams {
  recordMinInfo: StockMinRecord;
}

export default function StockRecordRow({
  recordMinInfo,
}: StockRecordRowParams) {
  return (
    <tr className="stock-record-line">
      <td>
        <Link
          to="/records/$stockTakeId"
          params={{ stockTakeId: recordMinInfo._id }}
        >
          {recordMinInfo.timeSubmitted}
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
