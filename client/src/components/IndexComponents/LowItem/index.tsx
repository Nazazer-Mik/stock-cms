import { StyledTooltip } from "../../StyledTooltip";
import "./styles.scss";
import WarningIcon from "@mui/icons-material/Warning";

interface ILowItem {
  name: string;
  current: number | string;
  minimum: number | string;
  maxDigits: number;
}

export default function LowItem({
  name,
  current,
  minimum,
  maxDigits,
}: ILowItem) {
  const color = current == 0 ? "#c64d4b" : "#c86900";

  return (
    <div className="low-item-component">
      <div className="name">
        <div title={name}>{name}</div>
      </div>
      <div className="quantity" style={{ backgroundColor: color }}>
        {current == 0 && (
          <StyledTooltip title="Item is out of stock" placement="top">
            <WarningIcon />
          </StyledTooltip>
        )}
        <div style={{ width: `${12 * maxDigits}px` }}>
          {current}/{minimum}
        </div>
      </div>
    </div>
  );
}
