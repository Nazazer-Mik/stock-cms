import { useEffect } from "react";
import {
  usePopupWindowContext,
  usePopupWindowSetterContext,
} from "./popupContext";
import "./styles.scss";

export default function PopupWindow() {
  const options = usePopupWindowContext();
  const setOptions = usePopupWindowSetterContext();

  const colorSet = {
    SUCCESS: "#7ebf00",
    WARNING: "#df7100",
    FAILURE: "#c20000",
  };

  useEffect(() => {
    if (options.show) {
      setTimeout(() => {
        setOptions({ ...options, show: false });
      }, 3000);
    }
  }, [options]);

  return (
    <div
      className={`popup-window ${options.show ? "" : "hidden-window"}`}
      style={{ backgroundColor: colorSet[options.status] }}
    >
      {options.text}
    </div>
  );
}
