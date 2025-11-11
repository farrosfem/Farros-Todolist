import { Items } from "./context";
import { useState } from "react";

export const DataItems = ({ children }) => {
  const [dataItem, setDataItem] = useState([]);

  return (
    <Items.Provider value={{ dataItem, setDataItem }}>
      {children}
    </Items.Provider>
  );
};
