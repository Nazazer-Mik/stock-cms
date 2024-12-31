import { createFileRoute, Link } from "@tanstack/react-router";
import "../styles/index.scss";
import PanelButton from "../components/PanelButton";
import StockRecordRow from "../components/StockRecordRow";
import axios from "axios";
import { ENDPOINT_ADDRESS, StockMinRecord } from "../utils";
import RecordSummary from "../components/RecordSummary";
import RecordsTable from "../components/RecordsTable";

async function fetchRecords() {
  const responseItemsList = await axios.get(
    (ENDPOINT_ADDRESS as string) + "/records"
  );

  const allResponses = (responseItemsList.data as StockMinRecord[]).sort(
    (a, b) =>
      new Date(b.timeSubmitted).getTime() - new Date(a.timeSubmitted).getTime()
  );

  const responseLastRecordList = await axios.get(
    (ENDPOINT_ADDRESS as string) + `/records/${allResponses[0]._id}`
  );

  return [allResponses, responseLastRecordList.data];
}

export const Route = createFileRoute("/")({
  loader: fetchRecords,
  component: HomeComponent,
});

function HomeComponent() {
  const [records, lastRecord] = Route.useLoaderData() as [
    StockMinRecord[],
    StockMinRecord,
  ];

  return (
    <div className="homepage-container">
      <div className="options-panel">
        <Link to="/newRecord">
          <PanelButton type="button">New Stock Take Record</PanelButton>
        </Link>
        <PanelButton type="button">Delete Stock Take Record</PanelButton>
      </div>
      <div className="main-info">
        <RecordsTable records={records} />
        <RecordSummary record={lastRecord} />
      </div>
    </div>
  );
}
