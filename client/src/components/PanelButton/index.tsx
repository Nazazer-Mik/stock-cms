import { ReactNode } from "react";
import "./styles.scss";

interface PanelButtonProps {
  type: "button" | "submit";
  children: ReactNode;
  action?: () => void;
  className?: string;
}

export default function PanelButton({
  type,
  children,
  action = () => null,
  className,
}: PanelButtonProps) {
  return (
    <button type={type} className={`form-button ${className}`} onClick={action}>
      {children}
    </button>
  );
}
