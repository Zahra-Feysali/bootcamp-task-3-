import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi";
import { useDarkMode } from "../hooks/useDarkMode";
import { useProducts } from "../context/ProductsContext";

function Header() {
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  const { products } = useProducts();

  return (
    <div className="flex bg-secondary-200 justify-between items-center py-4 fixed top-0 mb-6 px-4 xl:px-12 right-0 left-0 h-15">
      <div className="flex gap-x-2 items-center">
        <h1 className="text-sm md:text-xl font-bold text-secondary-600">
          number of warehouse products :
        </h1>

        <span className="badge">{products.length}</span>
      </div>

      <button onClick={toggleDarkMode}>
        {isDarkMode ? (
          <HiOutlineSun className="icon text-primary-900" />
        ) : (
          <HiOutlineMoon className="icon text-primary-900" />
        )}
      </button>
    </div>
  );
}

export default Header;
