import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import "../styles/index.scss";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

function HomeComponent() {
  return (
    <div className="homepage-container">
      <table className="items-container">
        <tr className="item">
          <th>Item Name</th>
          <th>Current Quantity</th>
          <th>Minimum Quantity</th>
        </tr>
        <tr>
          <td>HDMI Cable 3M</td>
          <td>10</td>
          <td>26</td>
        </tr>
      </table>
    </div>
  );
}
