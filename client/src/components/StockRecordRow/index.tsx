import { Link } from "@tanstack/react-router";
import "./styles.scss";

interface StockRecordRowParams {
  linkPath: string;
}

export default function StockRecordRow({ linkPath }: StockRecordRowParams) {
  return (
    <tr className="stock-record-line">
      <td>
        <Link to="/index/$stockTakeId" params={{ stockTakeId: linkPath }}>
          {new Date().toUTCString()}
        </Link>
      </td>
      <td>
        <Link to="/index/$stockTakeId" params={{ stockTakeId: linkPath }}>
          First Last Name
        </Link>
      </td>
      <td>
        <Link to="/index/$stockTakeId" params={{ stockTakeId: linkPath }}>
          3
        </Link>
      </td>
      <td>
        <Link to="/index/$stockTakeId" params={{ stockTakeId: linkPath }}>
          No
        </Link>
      </td>
    </tr>
  );
}
