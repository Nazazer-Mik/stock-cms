import React from "react";
import "./styles.scss";

interface InvisibleCopyProps {
  children?: React.ReactNode;
}

export default function InvisibleCopy({ children }: InvisibleCopyProps) {
  return <div className="invisible-copy">{children}</div>;
}
