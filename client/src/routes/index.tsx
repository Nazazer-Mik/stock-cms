import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import "../styles/index.scss";
import PanelButton from "../components/PanelButton";
import StockRecordRow from "../components/StockRecordRow";
import axios from "axios";
import { ENDPOINT_ADDRESS, StockMinRecord } from "../utils";

async function fetchRecords() {
  const responseItemsList = await axios.get(
    (ENDPOINT_ADDRESS as string) + "/records"
  );
  return JSON.parse(responseItemsList.data);
}

export const Route = createFileRoute("/")({
  loader: fetchRecords,
  component: HomeComponent,
});

function HomeComponent() {
  const records = Route.useLoaderData() as StockMinRecord[];

  return (
    <div className="homepage-container">
      <div className="options-panel">
        <Link to="/newRecord">
          <PanelButton type="button">New Stock Take Record</PanelButton>
        </Link>
      </div>
      <table className="items-container">
        <tr className="item">
          <th>Completed On</th>
          <th>Handled By</th>
          <th>Missing Items</th>
          <th>Items ordered</th>
        </tr>

        {records.map((r) => (
          <StockRecordRow recordMinInfo={r} key={r._id} />
        ))}
      </table>
    </div>
  );
}
