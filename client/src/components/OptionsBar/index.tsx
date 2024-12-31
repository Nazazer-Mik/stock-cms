import { Link } from "@tanstack/react-router";
import "./styles.scss";
import PanelButton from "../PanelButton";
import { IoMdAddCircle } from "react-icons/io";
import { MdDeleteForever } from "react-icons/md";
import { useSelectedRows } from "../RecordsTable/rowsContext";

export default function OptionsBar() {
  const selectedRows = useSelectedRows();

  const deleteRecords = () => {
    const recordsToDelete = []; // Their ID's
    for (const [k, v] of Object.entries(selectedRows)) {
      if (v) {
        recordsToDelete.push(k);
      }
    }
    console.log("removing: " + recordsToDelete);
  };

  return (
    <div className="options-panel">
      <Link to="/newRecord">
        <PanelButton type="button">
          <IoMdAddCircle style={{ color: "#4fbe08" }} />
          <div> New Stock Take Record</div>
        </PanelButton>
      </Link>
      <PanelButton type="button" action={deleteRecords}>
        <MdDeleteForever style={{ color: "#cd0000" }} />
        <div> Delete Stock Take Record</div>
      </PanelButton>
    </div>
  );
}
