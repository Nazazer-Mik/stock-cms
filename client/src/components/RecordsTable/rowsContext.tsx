import { createContext, ReactNode, useContext, useReducer } from "react";
import { StockMinRecord } from "../../utils";

export interface RowsSelection {
  [index: string]: boolean;
}

export interface RowsSelectionAction {
  type: "ALL" | "ROW";
  payload: {
    id: string;
    checked: boolean;
  };
}

const SelectedRowsContext = createContext({} as RowsSelection);
const SelectedRowsDispatchContext = createContext(
  (() => ({}) as RowsSelection) as React.Dispatch<RowsSelectionAction>
);

function SelectedRowsReducer(
  state: RowsSelection,
  action: RowsSelectionAction
) {
  const { type, payload } = action;
  let generalState = true;

  // See if all boxes are checked
  for (const [k, v] of Object.entries(state)) {
    if (k === payload.id || k === "1") continue;
    generalState &&= v;
  }

  switch (type) {
    case "ALL":
      // If All checked -> uncheck all
      // If some unchecked -> check all
      const newState: RowsSelection = { ...state };
      Object.keys(state).forEach((k) => (newState[k] = !generalState));

      return newState;
    case "ROW":
      if (payload.checked) {
        if (generalState) {
          return {
            ...state,
            "1": true,
            [payload.id]: true,
          };
        } else {
          return {
            ...state,
            [payload.id]: true,
          };
        }
      } else {
        return {
          ...state,
          "1": false,
          [payload.id]: false,
        };
      }
  }
}

interface RowsContextType {
  children: ReactNode;
  records: StockMinRecord[];
}

export function SelectedRowsProvider({ children, records }: RowsContextType) {
  const [selectedRows, dispatchSelectedRows] = useReducer(
    SelectedRowsReducer,
    (() => {
      const rows = records.reduce((rows, r) => {
        rows[r._id] = false;
        return rows;
      }, {} as RowsSelection);
      rows[1] = false;

      return rows;
    })()
  );

  return (
    <SelectedRowsContext.Provider value={selectedRows}>
      <SelectedRowsDispatchContext.Provider value={dispatchSelectedRows}>
        {children}
      </SelectedRowsDispatchContext.Provider>
    </SelectedRowsContext.Provider>
  );
}

export function useSelectedRows() {
  const context = useContext(SelectedRowsContext);
  if (context === undefined) {
    throw new Error(
      "useSelectedRows must be used within a SelectedRowsProvider"
    );
  }
  return context;
}

export function useSelectedRowsDispatch() {
  const context = useContext(SelectedRowsDispatchContext);
  if (context === undefined) {
    throw new Error(
      "useSelectedRowsDispatch must be used within a SelectedRowsProvider"
    );
  }
  return context;
}
