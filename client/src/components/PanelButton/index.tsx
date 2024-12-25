import { ReactNode } from "react";
import "./styles.scss";

interface PanelButtonProps {
  type: "button" | "submit";
  children: ReactNode;
}

export default function PanelButton({ type, children }: PanelButtonProps) {
  return (
    <button type={type} className="form-button">
      {children}
    </button>
  );
}
