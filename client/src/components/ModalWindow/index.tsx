import { IoMdInformationCircle } from "react-icons/io";
import "./styles.scss";
import PanelButton from "../PanelButton";
import {
  useModalWindowContext,
  useModalWindowSetterContext,
} from "./windowContext";

export default function ModalWindow() {
  const options = useModalWindowContext();
  const setOptions = useModalWindowSetterContext();

  return (
    <div
      className={`modal-container ${options?.show ? "" : "hidden-modal-window"}`}
    >
      <div
        className={`modal-window ${options?.show ? "" : "hidden-modal-window"}`}
      >
        <h3>
          <IoMdInformationCircle />
          <div>{options?.title}</div>
        </h3>
        <p>{options?.text}</p>
        <div className="button-row">
          <PanelButton
            type="button"
            action={() => {
              options.callback();
              setOptions({ ...options, show: false });
            }}
          >
            Ok
          </PanelButton>
          <PanelButton
            type="button"
            action={() => setOptions({ ...options, show: false })}
          >
            Cancel
          </PanelButton>
        </div>
      </div>
    </div>
  );
}
