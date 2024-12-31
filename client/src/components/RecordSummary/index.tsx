import { CgMenu, CgMenuGridO } from "react-icons/cg";
import "./styles.scss";
import { MinItemRecord, StockMinRecord } from "../../utils";
import ItemForm from "./ItemForm";
import { useState } from "react";

export default function RecordSummary({ record }: { record: StockMinRecord }) {
  const [viewType, setViewType] = useState<"bubble" | "line">("bubble");
  const getMissingObjects = (stock: MinItemRecord[]) => {
    return stock
      .filter((a) => (a.quantity as number) - a.minQuantity < 0)
      .sort((a, b) => (b.quantity as number) - (a.quantity as number))
      .map((item) => {
        if (
          typeof item.quantity == "number" &&
          item.quantity < item.minQuantity
        ) {
          const lacking = item.minQuantity - item.quantity;
          return <ItemForm num={lacking} name={item.item} key={item._id} />;
        }
      });
  };

  return (
    <div className="last-record-summary">
      <h3>
        Items to order from last stock check:
        {viewType === "bubble" ? (
          <CgMenuGridO onClick={() => setViewType("line")} />
        ) : (
          <CgMenu onClick={() => setViewType("bubble")} />
        )}
      </h3>
      <div className={`items-container ${viewType}`}>
        {getMissingObjects(record.stock as MinItemRecord[])}
      </div>
    </div>
  );
}
