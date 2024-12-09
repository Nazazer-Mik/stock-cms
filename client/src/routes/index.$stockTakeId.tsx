import { createFileRoute } from "@tanstack/react-router";
import "../styles/stockTakeDynamic.scss";
import PanelButton from "../components/PanelButton";

export const Route = createFileRoute("/index/$stockTakeId")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <form className="stock-dynamic-container">
      <h2>Fill in the New Stock Record</h2>
      <table className="items-container">
        <tr className="item">
          <th>Item</th>
          <th>Quantity</th>
          <th>Min Quality</th>
          <th>Enough Stock</th>
        </tr>

        <tr className="stock-record-line">
          <td>AA Battery</td>
          <td>56</td>
          <td>10</td>
          <td>Yes</td>
        </tr>
        <tr className="stock-record-line">
          <td>AAA Battery</td>
          <td>67</td>
          <td>20</td>
          <td>No</td>
        </tr>
      </table>

      <PanelButton type="submit">Submit Record</PanelButton>
    </form>
  );
}
