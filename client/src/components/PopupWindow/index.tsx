import { useEffect, useState } from "react";
import {
  TStatus,
  usePopupWindowContext,
  usePopupWindowSetterContext,
} from "./popupContext";
import "./styles.scss";

import { FaCheckSquare } from "react-icons/fa";
import { FaExclamationTriangle } from "react-icons/fa";
import { FaTimesCircle } from "react-icons/fa";

const CUSTOMIZATION = {
  SUCCESS: {
    color: "#7ebf00",
    progressColor: "#a8e050",
    icon: <FaCheckSquare />,
  },
  WARNING: {
    color: "#df7100",
    progressColor: "#ffb366",
    icon: <FaExclamationTriangle />,
  },
  FAILURE: {
    color: "#c20000",
    progressColor: "#ff6666",
    icon: <FaTimesCircle />,
  },
};

export default function PopupWindow() {
  const options = usePopupWindowContext();
  const setOptions = usePopupWindowSetterContext();
  const [animationRunId, setAnimationRunId] = useState(0);

  useEffect(() => {
    if (options.show) {
      setAnimationRunId((prev) => prev + 1);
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
      style={{ backgroundColor: CUSTOMIZATION[options.status].color }}
    >
      {CUSTOMIZATION[options.status].icon}
      {options.text}
      <div
        key={animationRunId}
        className={`progress-bar ${options.show ? "active" : ""}`}
        style={{ backgroundColor: CUSTOMIZATION[options.status].progressColor }}
      />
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
