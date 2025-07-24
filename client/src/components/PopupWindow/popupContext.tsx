import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useState,
} from "react";

export type TStatus = "SUCCESS" | "WARNING" | "FAILURE";

export interface PopupPropsType {
  show: boolean;
  text: string;
  status: TStatus;
}

interface PopupProviderContextType {
  children: ReactNode;
}

const PopupWindowContext = createContext<PopupPropsType>({
  show: false,
  text: "",
  status: "SUCCESS",
});
const PopupWindowSetterContext = createContext<
  Dispatch<SetStateAction<PopupPropsType>>
>(() => null);

export function PopupWindowProvider({ children }: PopupProviderContextType) {
  const [popupProps, setPopupProps] = useState<PopupPropsType>({
    show: false,
    text: "",
    status: "SUCCESS",
  });

  return (
    <PopupWindowContext.Provider value={popupProps}>
      <PopupWindowSetterContext.Provider value={setPopupProps}>
        {children}
      </PopupWindowSetterContext.Provider>
    </PopupWindowContext.Provider>
  );
}

export function usePopupWindowContext() {
  const context = useContext(PopupWindowContext);
  if (context === undefined) {
    throw new Error(
      "useSelectedRows must be used within a SelectedRowsProvider"
    );
  }
  return context;
}

export function usePopupWindowSetterContext() {
  const context = useContext(PopupWindowSetterContext);
  if (context === undefined) {
    throw new Error(
      "useSelectedRows must be used within a SelectedRowsProvider"
    );
  }
  return context;
}
