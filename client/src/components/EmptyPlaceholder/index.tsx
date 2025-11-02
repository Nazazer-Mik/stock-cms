import { ReactNode } from "react";
import "./styles.scss";
import { FcApproval } from "react-icons/fc";

interface EmptyPlaceholderProps {
  message?: ReactNode;
  icon?: ReactNode;
}

export default function EmptyPlaceholder({
  message = "The list is empty yet...",
  icon = <FcApproval />,
}: EmptyPlaceholderProps) {
  return (
    <div className="empty-placeholder">
      <p className="placeholder-text">{message}</p> {icon}
    </div>
  );
}
