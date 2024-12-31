import { useState } from "react";
import "./styles.scss";
import { StockRecords } from "../../routes/newRecord";
import { MinItemRecord } from "../../utils";

interface StockTableProps {
  minTable: MinItemRecord[];
  quantities: StockRecords;
  setQuantities: React.Dispatch<React.SetStateAction<StockRecords>>;
  lockTable?: boolean;
}

export default function StockTable({
  minTable,
  quantities,
  setQuantities,
  lockTable = true,
}: StockTableProps) {
  return (
    <table className="items-container">
      <thead>
        <tr className="item">
          <th>Item</th>
          <th>Quantity</th>
          <th>Min Quality</th>
          <th>Enough Stock</th>
        </tr>
      </thead>

      <tbody>
        {minTable.map((elem, index) => (
          <tr className="stock-record-line" key={elem._id}>
            <td>{elem.item}</td>
            <td>
              <input
                type="number"
                className="quantity"
                readOnly={lockTable}
                min={0}
                value={quantities[elem._id].quantity.toString()}
                onChange={(e) =>
                  setQuantities({
                    ...quantities,
                    [elem._id]: {
                      ...quantities[elem._id],
                      quantity: Number(e.target.value),
                    },
                  })
                }
                required
              />
            </td>
            <td>{elem.minQuantity}</td>
            <td>
              {quantities[elem._id].quantity >= elem.minQuantity ? "✅" : "❌"}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
