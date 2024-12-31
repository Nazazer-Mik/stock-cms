import { IoMdInformationCircle } from "react-icons/io";
import "./styles.scss";
import PanelButton from "../PanelButton";

interface ModalWindowTypes {
  title: string;
  text: string;
}

export default function ModalWindow({ title, text }: ModalWindowTypes) {
  return (
    <div className="modal-container">
      <div className="modal-window">
        <h3>
          <IoMdInformationCircle />
          <div>{title}</div>
        </h3>
        <p>{text}</p>
        <div className="button-row">
          <PanelButton type="button">Ok</PanelButton>
          <PanelButton type="button">Cancel</PanelButton>
        </div>
      </div>
    </div>
  );
}
