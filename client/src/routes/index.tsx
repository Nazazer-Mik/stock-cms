import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import "../styles/index.scss";
import PanelButton from "../components/PanelButton";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

function HomeComponent() {
  return (
    <div className="homepage-container">
      <div className="options-panel">
        <PanelButton />
      </div>
      <table className="items-container">
        <tr className="item">
          <th>Completed On</th>
          <th>Handled By</th>
          <th>Missing Items</th>
          <th>Items ordered</th>
        </tr>

        <tr>
          <td>{new Date().toUTCString()}</td>
          <td>First Last Name</td>
          <td>3</td>
          <td>No</td>
        </tr>

        <tr>
          <td>{new Date().toUTCString()}</td>
          <td>User23492579234</td>
          <td>5</td>
          <td>No</td>
        </tr>
        <tr>
          <td>{new Date().toUTCString()}</td>
          <td>User28734293472</td>
          <td>1</td>
          <td>No</td>
        </tr>
      </table>
    </div>
  );
}
