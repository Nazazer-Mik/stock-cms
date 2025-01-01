import { Link, useNavigate } from "@tanstack/react-router";
import "./styles.scss";
import PanelButton from "../PanelButton";
import { IoMdAddCircle } from "react-icons/io";
import { MdDeleteForever } from "react-icons/md";
import { useSelectedRows } from "../RecordsTable/rowsContext";
import { useModalWindowSetterContext } from "../ModalWindow/windowContext";
import { usePopupWindowSetterContext } from "../PopupWindow/popupContext";
import axios from "axios";
import { ENDPOINT_ADDRESS } from "../../utils";
import { TbRefresh } from "react-icons/tb";

export default function OptionsBar({ update }: { update: () => void }) {
  const selectedRows = useSelectedRows();
  const setModalWindowOptions = useModalWindowSetterContext();
  const setPopupWindowOptions = usePopupWindowSetterContext();

  const deleteRecords = () => {
    const recordsToDelete: string[] = []; // Their ID's
    for (const [k, v] of Object.entries(selectedRows)) {
      if (v) {
        recordsToDelete.push(k);
      }
    }

    if (recordsToDelete.length === 0) {
      setPopupWindowOptions({
        show: true,
        text: "Please, select records to delete first.",
        status: "WARNING",
      });
      return;
    }

    setModalWindowOptions({
      show: true,
      title: "Are you sure?",
      text: "Please confirm if you would like to delete selected records. This action is irreversible at the current stage of development.",
      callback: async () => {
        try {
          const res = await axios.delete(
            (ENDPOINT_ADDRESS as string) + "/records",
            {
              data: {
                records: recordsToDelete.filter((r) => r !== "1"),
              },
            }
          );
          await update();
        } catch (e) {
          console.log(e);
        }
      },
    });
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
      <PanelButton type="button" className="refresh" action={update}>
        <TbRefresh style={{ color: "#435058" }} />
      </PanelButton>
    </div>
  );
}
