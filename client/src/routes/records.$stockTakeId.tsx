import { createFileRoute } from "@tanstack/react-router";
import "../styles/stockTakeDynamic.scss";
import PanelButton from "../components/PanelButton";
import StockTable from "../components/StockTable";
import axios from "axios";
import { ENDPOINT_ADDRESS, MinItemRecord, StockMinRecord } from "../utils";
import { useState } from "react";
import { StockRecords } from "./newRecord";

async function fetchTable(id: string) {
  const responseItemsList = await axios.get(
    (ENDPOINT_ADDRESS as string) + "/items"
  );
  const responseRecordList = await axios.get(
    (ENDPOINT_ADDRESS as string) + `/records/${id}`
  );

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
