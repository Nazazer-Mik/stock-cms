import { StyledTooltip } from "../StyledTooltip";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import "./styles.scss";

export default function Edit({ editFunction }: { editFunction: () => any }) {
  return (
    <div className="edit-global">
      <StyledTooltip title="Edit" placement="top">
        <BorderColorIcon onClick={editFunction} />
      </StyledTooltip>
    </div>
  );
}
