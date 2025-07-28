import { createFileRoute, Link } from "@tanstack/react-router";
import { getDateTime } from "../../utils";
import "../../styles/newRecord.scss";
import { StyledButton } from "../../components/StyledButton";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";

export const Route = createFileRoute("/records/new")({
  component: RouteComponent,
});

const example = [
  { name: "AAA Battery", current: 3, minimum: 10 },
  { name: "Dymo Tape", current: 17, minimum: 15 },
  { name: "CR2 Pen", current: 10, minimum: 20 },
  { name: "Surface Charger", current: 20, minimum: 8 },
];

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
      <div className="items-container">//</div>
    </div>
  );
}
