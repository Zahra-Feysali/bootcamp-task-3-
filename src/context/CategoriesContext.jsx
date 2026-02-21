import { createContext, useContext } from "react";
import useLocalStorageState from "../hooks/useLocalStorageState";

const CategoriesContext = createContext();

export default function CategoriesProvider({ children }) {
  const [categories, setCategories] = useLocalStorageState("categories", []);

  return (
    <CategoriesContext.Provider value={{ categories, setCategories }}>
      {children}
    </CategoriesContext.Provider>
  );
}

export const useCategories = () => {
  const context = useContext(CategoriesContext);
  
  if (!context)
    throw new Error(
      "useCategories must be used inside CategoriesProvider"
    );

  return context;
};
