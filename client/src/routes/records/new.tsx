import { createFileRoute, Link } from "@tanstack/react-router";
import { getDateTime } from "../../utils";
import "../../styles/newRecord.scss";
import { StyledButton } from "../../components/StyledButton";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";

export const Route = createFileRoute("/records/new")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="new-record-page-container">
      <div className="title">
        <Link to="/">
          <StyledButton variant="text" startIcon={<ArrowBackOutlinedIcon />}>
            Back
          </StyledButton>
        </Link>
        <p>
          Complete Stock Take for <b>{getDateTime(Date())}</b>
        </p>
        <StyledButton variant="contained">Submit Record</StyledButton>
      </div>
    </div>
  );
}
