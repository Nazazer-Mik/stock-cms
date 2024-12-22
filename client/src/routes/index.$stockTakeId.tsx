import { createFileRoute } from "@tanstack/react-router";
import "../styles/stockTakeDynamic.scss";
import PanelButton from "../components/PanelButton";
import StockTable from "../components/StockTable";
import axios from "axios";
import { ENDPOINT_ADDRESS } from "../utils";

async function fetchTable() {
  const responseItemsList = await axios.get(
    (ENDPOINT_ADDRESS as string) + "/itemsList"
  );
  //const responseRecordList = await axios.get((ENDPOINT_ADDRESS as string) + "/453");
  return { minData: JSON.parse(responseItemsList.data) };
}

export const Route = createFileRoute("/index/$stockTakeId")({
  loader: fetchTable,
  component: RouteComponent,
});

function RouteComponent() {
  const tableData = Route.useLoaderData();

  return (
    <form className="stock-dynamic-container">
      <h2>Review of Stock Record</h2>
      <StockTable minTable={tableData.minData} />
      <PanelButton type="submit">Edit Record</PanelButton>
    </form>
  );
}
