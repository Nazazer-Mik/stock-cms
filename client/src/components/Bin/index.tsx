import { StyledTooltip } from "../StyledTooltip";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import "./styles.scss";

export default function Bin({ deleteFunction }: { deleteFunction: () => any }) {
  return (
    <div className="bin-global">
      <StyledTooltip title="Delete" placement="right">
        <DeleteForeverIcon onClick={deleteFunction} />
      </StyledTooltip>
    </div>
  );
}
