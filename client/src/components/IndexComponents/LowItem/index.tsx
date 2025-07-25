import "./styles.scss";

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
  return (
    <div className="low-item-component">
      <div className="name">
        <div>{name}</div>
      </div>
      <div className="quantity">
        <div style={{ width: `${12 * maxDigits}px` }}>
          {current}/{minimum}
        </div>
      </div>
    </div>
  );
}
