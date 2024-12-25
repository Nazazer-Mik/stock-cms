import { useState } from "react";
import "./styles.scss";

export default function ItemBubble({
  num,
  name,
}: {
  num: number;
  name: string;
}) {
  const [active, setActive] = useState(true);
  return (
    <div
      className={`item-block ${active ? "" : "disabled"}`}
      onClick={() => setActive(!active)}
    >
      {num} - {name}
    </div>
  );
}
