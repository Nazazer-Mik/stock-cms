import { createFileRoute } from "@tanstack/react-router";
import "../styles/stockTakeDynamic.scss";
import PanelButton from "../components/PanelButton";
import StockTable from "../components/StockTable";

export const Route = createFileRoute("/index/$stockTakeId")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <form className="stock-dynamic-container">
      <h2>Fill in the New Stock Record</h2>
      <StockTable />
      <PanelButton type="submit">Edit Record</PanelButton>
    </form>
  );
}
