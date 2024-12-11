import { createFileRoute } from "@tanstack/react-router";
import "../styles/stockTakeDynamic.scss";
import PanelButton from "../components/PanelButton";
import StockTable from "../components/StockTable";
import axios from "axios";
import { ENDPOINT_ADDRESS } from "../utils";

async function fetchTable() {
  const response = await axios.get((ENDPOINT_ADDRESS as string) + "/itemsList");
  console.log(response.data);
  return JSON.parse(response.data);
}

export const Route = createFileRoute("/index/$stockTakeId")({
  loader: fetchTable,
  component: RouteComponent,
});

function RouteComponent() {
  const tableData = Route.useLoaderData();
  return (
    <form className="stock-dynamic-container">
      <h2>Fill in the New Stock Record</h2>
      <StockTable />
      <PanelButton type="submit">Edit Record</PanelButton>
    </form>
  );
}
