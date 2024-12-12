import { createFileRoute } from "@tanstack/react-router";
import StockTable from "../components/StockTable";
import PanelButton from "../components/PanelButton";
import axios from "axios";
import { ENDPOINT_ADDRESS } from "../utils";

async function fetchTable() {
  const response = await axios.get((ENDPOINT_ADDRESS as string) + "/itemsList");
  return { minData: JSON.parse(response.data) };
}

export const Route = createFileRoute("/newRecord")({
  loader: fetchTable,
  component: RouteComponent,
});

function RouteComponent() {
  const tableData = Route.useLoaderData();

  return (
    <form className="stock-dynamic-container">
      <h2>Fill in the New Stock Record</h2>
      <StockTable minTable={tableData.minData} lockTable={false} />
      <PanelButton type="submit">Create New Record</PanelButton>
    </form>
  );
}
