import { createFileRoute, Link } from "@tanstack/react-router";
import "../../styles/index.id.scss";
import { StyledButton } from "../../components/StyledButton";
import DeleteForeverOutlinedIcon from "@mui/icons-material/DeleteForeverOutlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import BodySection from "../../components/BodySection";

import DetailsBlock from "../../components/RecordsComponents/DetailsBlock";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import NotInterestedIcon from "@mui/icons-material/NotInterested";
import RecordsTable from "../../components/RecordsComponents/RecordsTable";
import $api from "../../http/axios-client";
import { IRecord } from "../../models/IRecord";
import { useEffect, useState } from "react";
import { getDateTime } from "../../utils";

export const Route = createFileRoute("/records/$id")({
  component: RouteComponent,
});

function checkFetched(item: any, value: any) {
  return item ? value : "Loading...";
}

async function fetchData(id: string): Promise<IRecord> {
  const record = await $api.get(`records/${id}`);
  return record.data;
}

function RouteComponent() {
  const recordId = Route.useParams().id;
  const [record, setRecord] = useState<IRecord>();

  useEffect(() => {
    (async () => {
      const r = await fetchData(recordId);
      setRecord(r);
    })();
  }, []);

  // Table setup
  const tableData = record?.items?.map((i) => [i.name, i.current!, i.minimum]);

  console.log(record);

  return (
    <div className="existing-record-page-container">
      <div className="record-title">
        <Link to="/">
          <StyledButton variant="text" startIcon={<ArrowBackOutlinedIcon />}>
            Back
          </StyledButton>
        </Link>
        <div>
          <div>
            Stock take record for{" "}
            <b>{record ? getDateTime(record?.completed) : "Loading..."}</b>
          </div>
        </div>
      </div>
      <div className="grid-container">
        <div className="left">
          <BodySection
            title="List of Items Counted"
            description=""
            icon={<HistoryOutlinedIcon style={{ color: "#435058" }} />}
          >
            {tableData ? <RecordsTable data={tableData} /> : "Loading..."}
          </BodySection>
        </div>
        <div className="right">
          <StyledButton
            startIcon={<DeleteForeverOutlinedIcon />}
            variant="contained"
          >
            Delete Record
          </StyledButton>
          <div className="record-details">
            <h3>Stock record details</h3>
            <div className="details-container">
              <DetailsBlock
                title="Completed on:"
                value={record ? getDateTime(record?.completed) : "Loading..."}
                icon={<CalendarMonthIcon />}
              />
              <DetailsBlock
                title="Agent responsible for:"
                value={checkFetched(record, record?.agent)}
                icon={<AccountCircleIcon />}
              />
              <DetailsBlock
                title="Total items missing:"
                value={checkFetched(record, record?.missing)}
                icon={<NotInterestedIcon />}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
