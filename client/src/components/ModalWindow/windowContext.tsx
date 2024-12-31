import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useState,
} from "react";

interface WindowPropsType {
  show: boolean;
  title: string;
  text: string;
  callback: () => void;
}

interface ModalWindowProviderContextType {
  children: ReactNode;
}

const ModalWindowContext = createContext<WindowPropsType>({
  show: false,
  title: "",
  text: "",
  callback: () => null,
});
const ModalWindowSetterContext = createContext<
  Dispatch<SetStateAction<WindowPropsType>>
>(() => null);

export function ModalWindowProvider({
  children,
}: ModalWindowProviderContextType) {
  const [windowProps, setWindowProps] = useState<WindowPropsType>({
    show: false,
    title: "",
    text: "",
    callback: () => null,
  });

  return (
    <ModalWindowContext.Provider value={windowProps}>
      <ModalWindowSetterContext.Provider value={setWindowProps}>
        {children}
      </ModalWindowSetterContext.Provider>
    </ModalWindowContext.Provider>
  );
}

export function useModalWindowContext() {
  const context = useContext(ModalWindowContext);
  if (context === undefined) {
    throw new Error(
      "useSelectedRows must be used within a SelectedRowsProvider"
    );
  }
  return context;
}

export function useModalWindowSetterContext() {
  const context = useContext(ModalWindowSetterContext);
  if (context === undefined) {
    throw new Error(
      "useSelectedRows must be used within a SelectedRowsProvider"
    );
  }
  return context;
}
