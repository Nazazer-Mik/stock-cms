import { useEffect } from "react";
import {
  usePopupWindowContext,
  usePopupWindowSetterContext,
} from "./popupContext";
import "./styles.scss";

export default function PopupWindow() {
  const options = usePopupWindowContext();
  const setOptions = usePopupWindowSetterContext();

  useEffect(() => {
    if (options.show) {
      setTimeout(() => {
        setOptions({ ...options, show: false });
      }, 2000);
    }
  }, [options]);

  return (
    <div className={`popup-window ${options.show ? "" : "hidden"}`}>
      {options.text}
    </div>
  );
}
