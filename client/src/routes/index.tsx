import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import "../styles/index.scss";
import PanelButton from "../components/PanelButton";
import StockRecordRow from "../components/StockRecordRow";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

function HomeComponent() {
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

        <StockRecordRow linkPath="123" />
        <StockRecordRow linkPath="123" />
        <StockRecordRow linkPath="123" />
      </table>
    </div>
  );
}
