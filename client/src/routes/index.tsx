import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import "../styles/index.scss";
import PanelButton from "../components/PanelButton";
import StockRecordRow from "../components/StockRecordRow";
import axios from "axios";
import { ENDPOINT_ADDRESS, StockMinRecord } from "../utils";
import ItemBubble from "../components/ItemBubble";

async function fetchRecords() {
  const responseItemsList = await axios.get(
    (ENDPOINT_ADDRESS as string) + "/records"
  );

  const allResponses = responseItemsList.data;
  const responseLastRecordList = await axios.get(
    (ENDPOINT_ADDRESS as string) + `/records/${allResponses[0]._id}`
  );

  return [allResponses, responseLastRecordList.data];
}

export const Route = createFileRoute("/")({
  loader: fetchRecords,
  component: HomeComponent,
});

function HomeComponent() {
  const [records, lastRecord] = Route.useLoaderData() as [
    StockMinRecord[],
    StockMinRecord,
  ];

  const getMissingObjects = () => {
    return lastRecord.stock?.map((item) => {
      if (
        typeof item.quantity == "number" &&
        item.quantity < item.minQuantity
      ) {
        const lacking = item.minQuantity - item.quantity;
        return <ItemBubble num={lacking} name={item.item} />;
      }
    });
  };

  return (
    <div className="homepage-container">
      <div className="options-panel">
        <Link to="/newRecord">
          <PanelButton type="button">New Stock Take Record</PanelButton>
        </Link>
        <PanelButton type="button">Delete Stock Take Record</PanelButton>
      </div>
      <div className="main-info">
        <table className="items-container">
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

          {records.map((r) => (
            <StockRecordRow recordMinInfo={r} key={r._id} />
          ))}
        </table>
        <div className="last-record-summary">
          <h3>Items to order from last stock check:</h3>
          <div className="items-container">{getMissingObjects()}</div>
        </div>
      </div>
    </div>
  );
}
