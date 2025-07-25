import { ReactNode } from "react";
import "./styles.scss";

interface IElementsContainer {
  children: ReactNode;
}

export default function ElementsContainer({ children }: IElementsContainer) {
  return <div className="elements-container">{children}</div>;
}
