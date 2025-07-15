import { createFileRoute } from "@tanstack/react-router";
import "../styles/stockTakeDynamic.scss";
import PanelButton from "../components/PanelButton";
import StockTable from "../components/StockTable";
import { MinItemRecord, StockMinRecord } from "../utils";
import { useState } from "react";
import { StockRecords } from "./newRecord";
import $api from "../http/axios-client";

async function fetchTable(id: string) {
  const responseItemsList = await $api.get("items");
  const responseRecordList = await $api.get(`records/${id}`);

  return {
    minData: responseItemsList.data,
    record: responseRecordList.data as StockMinRecord,
  };
}

export const Route = createFileRoute("/records/$stockTakeId")({
  loader: ({ params }) => fetchTable(params.stockTakeId),
  component: RouteComponent,
});

function RouteComponent() {
  const tableData = Route.useLoaderData();
  const convertedToQuanities: StockRecords = {};
  (tableData.record.stock as MinItemRecord[]).forEach((elem) => {
    convertedToQuanities[elem._id] = { ...elem } as MinItemRecord & {
      quantity: number;
    };
  });
  const [quantities, setQuantities] = useState(convertedToQuanities);

  return (
    <form className="stock-dynamic-container">
      <h2>Review of Stock Record</h2>
      <StockTable
        minTable={tableData.minData}
        quantities={quantities}
        setQuantities={setQuantities}
      />
      <PanelButton type="submit">Edit Record</PanelButton>
    </form>
  );
}
