import { createFileRoute, useNavigate } from "@tanstack/react-router";
import StockTable from "../components/StockTable";
import PanelButton from "../components/PanelButton";
import axios from "axios";
import { ENDPOINT_ADDRESS } from "../utils";
import { SyntheticEvent, useState } from "react";

export interface MinStockRecord {
  _id: string;
  item: string;
  minQuantity: number;
  quantity?: number;
}

export interface Records<V> {
  [key: string]: V;
}

export type StockRecords = Records<MinStockRecord & { quantity: number }>;

async function fetchTable() {
  const response = await axios.get((ENDPOINT_ADDRESS as string) + "/items");
  return { minData: JSON.parse(response.data) };
}

export const Route = createFileRoute("/newRecord")({
  loader: fetchTable,
  component: RouteComponent,
});

function RouteComponent() {
  const tableData = Route.useLoaderData();
  const navigate = useNavigate({ from: "/newRecord" });

  const dataTableTemp: Records<MinStockRecord & { quantity: number }> = {};

  (tableData.minData as MinStockRecord[]).forEach((e) => {
    dataTableTemp[e._id.toString()] = { ...e, quantity: 0 };
  });
  const [quantities, setQuantities] = useState<StockRecords>(dataTableTemp);

  const formSubmitEvent = async (e: SyntheticEvent) => {
    e.preventDefault();
    const completeData = {
      stock: Object.values(quantities),
      timeSubmitted: new Date().toUTCString(),
      agent: "Nazar Mikhailychenko",
      itemsOrdered: false,
    };

    try {
      const res = await axios.post(
        (ENDPOINT_ADDRESS as string) + "/newRecord",
        JSON.stringify(completeData)
      );

      navigate({ to: "/" });
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <form className="stock-dynamic-container" onSubmit={formSubmitEvent}>
      <h2>Fill in the New Stock Record</h2>
      <StockTable
        minTable={tableData.minData}
        lockTable={false}
        quantities={quantities}
        setQuantities={setQuantities}
      />
      <PanelButton type="submit">Create New Record</PanelButton>
    </form>
  );
}
