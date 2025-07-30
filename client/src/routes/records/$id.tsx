import { createFileRoute, Link } from "@tanstack/react-router";
import "../../styles/index.id.scss";
import { StyledButton } from "../../components/StyledButton";
import DeleteForeverOutlinedIcon from "@mui/icons-material/DeleteForeverOutlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import BodySection from "../../components/BodySection";

import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import NotInterestedIcon from "@mui/icons-material/NotInterested";

export const Route = createFileRoute("/records/$id")({
  component: RouteComponent,
});

function DetailsBlock({ title, value }: { title: string; value: any }) {
  return (
    <div className="details-block">
      <div>{title}</div>
      <div>{value}</div>
    </div>
  );
}

function RouteComponent() {
  const recordId = Route.useParams().id;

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
            Stock take record for <b>21.01.2025</b>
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
            .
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
              <DetailsBlock title="Completed on:" value={"21.05.2025"} />
              <DetailsBlock
                title="Agent responsible for:"
                value="Nazar Mikhailychenko"
              />
              <DetailsBlock title="Total items missing:" value={"3"} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
