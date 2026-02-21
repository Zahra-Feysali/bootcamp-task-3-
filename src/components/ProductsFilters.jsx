import { useCategories } from "../context/CategoriesContext";
import { useProducts } from "../context/ProductsContext";
import Select from "../ui/Select";

const sortOptions = [
  {
    title: "latest",
    id: "latest",
  },

  {
    title: "earliest",
    id: "earliest",
  },
];

function ProductsFilters() {
  const { categories } = useCategories();
  const {filters, updateFilter } = useProducts();

  return (
    <div className="mb-8">
      <h2 className="border-b border-secondary-400 text-secondary-500 font-bold mb-5">
        Filters
      </h2>

      <div className="flex items-center justify-between mb-6">
        <label htmlFor="search-filter" className="filter__label">
          search
        </label>

        <input
          type="text"
          className="input"
          id="search-filter"
          value={filters.search}
          onChange={(e) =>
            updateFilter("search", e.target.value.trim().toLowerCase())
          }
        />
      </div>

      <Select
        label="sort"
        options={sortOptions}
        id="sort-filter"
        value={filters.sort}
        onChange={(e) => updateFilter("sort", e.target.value)}
      />

      <Select
        label="category"
        options={[
          {
            title: "All",
            id: "",
          },
          ...categories,
        ]}
        id="category-filter"
        value={filters.category}
        onChange={(e) => updateFilter("category", e.target.value)}
      />
    </div>
  );
}

export default ProductsFilters;
