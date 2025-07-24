import { useEffect } from "react";
import {
  PopupPropsType,
  TStatus,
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
        setTimeout(() => {
          setOptions({ ...options, show: false });
        }, 3500);
      }, 300);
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

export function usePopup() {
  const setPopup = usePopupWindowSetterContext();
  const showPopup = (text: string, status: TStatus) =>
    setPopup({
      show: true,
      text,
      status,
    });

  return showPopup;
}
