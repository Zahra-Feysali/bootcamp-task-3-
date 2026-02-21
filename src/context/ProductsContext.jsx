import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

import useLocalStorageState from "../hooks/useLocalStorageState";

const ProductsContext = createContext();

export default function ProductsProvider({ children }) {
  const [products, setProducts] = useLocalStorageState("products", []);

  const [filters, setFilters] = useState({
    search: "",
    sort: "latest",
    category: "",
  });

  const updateFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (filters.search) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(filters.search)
      );
    }

    // Category
    if (filters.category) {
      result = result.filter(
        (p) => Number(p.categoryId) === Number(filters.category)
      );
    }

    // Sort
    if (filters.sort === "latest") {
      result.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    }

    if (filters.sort === "earliest") {
      result.sort(
        (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
      );
    }

    return result;
  }, [products, filters]);

  return (
    <ProductsContext.Provider
      value={{
        products,
        setProducts,
        filters,
        updateFilter,
        filteredProducts,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export const useProducts = () => {
  const context = useContext(ProductsContext);

  if (!context)
    throw new Error(
      "useProducts must be used inside ProductsProvider"
    );

  return context;
};