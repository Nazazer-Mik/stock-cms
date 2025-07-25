import { ReactNode } from "react";
import "./styles.scss";

interface IQuantityPlateProps {
  title: string;
  icon: ReactNode;
  quantity: number | string;
  color: string;
}

export default function QuantityPlate({
  title,
  icon,
  quantity,
  color,
}: IQuantityPlateProps) {
  return (
    <div className="quantity-plate">
      <div>
        <h3>{title}</h3>
        <p style={{ color }}>{quantity}</p>
      </div>
      <div style={{ color }}>{icon}</div>
    </div>
  );
}
