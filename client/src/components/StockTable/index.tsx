import { useState } from "react";
import "./styles.scss";

interface MinStockRecord {
  _id: string;
  item: string;
  minQuantity: number;
  quantity?: number;
}

interface StockTableProps {
  minTable: MinStockRecord[];
  lockTable?: boolean;
}

interface Records<V> {
  [key: string]: V;
}

export default function StockTable({
  minTable,
  lockTable = true,
}: StockTableProps) {
  const dataTableTemp: Records<MinStockRecord & { quantity: number }> = {};

  minTable.forEach((e) => {
    dataTableTemp[e._id.toString()] = { ...e, quantity: 0 };
  });
  const [quantities, setQuantities] = useState(dataTableTemp);

  return (
    <table className="items-container">
      <tr className="item">
        <th>Item</th>
        <th>Quantity</th>
        <th>Min Quality</th>
        <th>Enough Stock</th>
      </tr>

      {minTable.map((elem, index) => (
        <tr className="stock-record-line" key={elem._id}>
          <td>{elem.item}</td>
          <td>
            <input
              type="number"
              className="quantity"
              readOnly={lockTable}
              min={0}
              value={quantities[elem._id].quantity}
              onChange={(e) => setQuantities({...quantities, `${elem._id}`: 5})} // ?
            />
          </td>
          <td>{elem.minQuantity}</td>
          <td>Yes</td>
        </tr>
      ))}
    </table>
  );
}
