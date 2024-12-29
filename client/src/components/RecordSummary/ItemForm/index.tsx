import { useState } from "react";
import "./styles.scss";

export default function ItemForm({ num, name }: { num: number; name: string }) {
  const [active, setActive] = useState(true);
  return (
    <div
      className={`item-block ${active ? "" : "disabled"}`}
      onClick={() => setActive(!active)}
    >
      <span className="number">{num}</span>
      <span>{name}</span>
    </div>
  );
}
