import { ReactNode } from "react";
import "./styles.scss";

export default function DetailsBlock({
  title,
  value,
  icon,
}: {
  title: string;
  value: any;
  icon: ReactNode;
}) {
  return (
    <div className="records-details-block">
      <div>{title}</div>
      <div>
        {icon}
        <div>{value}</div>
      </div>
    </div>
  );
}
