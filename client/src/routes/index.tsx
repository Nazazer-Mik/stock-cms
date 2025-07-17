import { createFileRoute } from "@tanstack/react-router";
import "../styles/index.scss";
import { StockMinRecord } from "../utils";
import RecordSummary from "../components/RecordSummary";
import RecordsTable from "../components/RecordsTable";
import { SelectedRowsProvider } from "../components/RecordsTable/rowsContext";
import OptionsBar from "../components/OptionsBar";
import { useState } from "react";
import $api from "../http/axios-client";

// async function fetchRecords() {
//   const responseItemsList = await $api.get("records");

//   const allResponses = (responseItemsList.data as StockMinRecord[]).sort(
//     (a, b) =>
//       new Date(b.timeSubmitted).getTime() - new Date(a.timeSubmitted).getTime()
//   );

//   const responseLastRecordList = await $api.get(
//     `records/${allResponses[0]._id}`
//   );

//   return [allResponses, responseLastRecordList.data];
// }

export const Route = createFileRoute("/")({
  // loader: fetchRecords,
  gcTime: 0,
  component: HomeComponent,
});

function HomeComponent() {
  // const [allRecords, lastFullRecord] = Route.useLoaderData() as [
  //   StockMinRecord[],
  //   StockMinRecord,
  // ];
  // const [records, setRecords] = useState(allRecords);
  // const [lastRecord, setLastRecord] = useState(lastFullRecord);

  // const updateRecords = async () => {
  //   const [all, last] = await fetchRecords();
  //   setRecords(all);
  //   setLastRecord(last);
  // };

  return (
    <div className="homepage-container">
      {/* <SelectedRowsProvider records={records}>
        <OptionsBar update={updateRecords} />
        <div className="main-info">
          <RecordsTable records={records} />
          <RecordSummary record={lastRecord} />
        </div>
      </SelectedRowsProvider> */}
    </div>
  );
}
