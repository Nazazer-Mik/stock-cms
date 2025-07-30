import { createFileRoute, Link } from "@tanstack/react-router";
import "../../styles/index.id.scss";
import { StyledButton } from "../../components/StyledButton";
import DeleteForeverOutlinedIcon from "@mui/icons-material/DeleteForeverOutlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";

export const Route = createFileRoute("/records/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  const recordId = Route.useParams().id;

  return (
    <div className="existing-record-page-container">
      <div className="title">
        <Link to="/">
          <StyledButton variant="text" startIcon={<ArrowBackOutlinedIcon />}>
            Back
          </StyledButton>
        </Link>
        <div>
          <HistoryOutlinedIcon />
          <div>
            Stock take record for <b>21.01.2025</b>
          </div>
        </div>
      </div>
      <div className="grid-container">
        <div className="left"></div>
        <div className="right">
          <StyledButton
            startIcon={<DeleteForeverOutlinedIcon />}
            variant="contained"
          >
            Delete Record
          </StyledButton>
        </div>
      </div>
    </div>
  );
}
