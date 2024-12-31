import { ReactNode } from "react";
import "./styles.scss";

interface PanelButtonProps {
  type: "button" | "submit";
  children: ReactNode;
  action?: () => void;
}

export default function PanelButton({
  type,
  children,
  action = () => null,
}: PanelButtonProps) {
  return (
    <button type={type} className="form-button" onClick={action}>
      {children}
    </button>
  );
}
