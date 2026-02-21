import CategoryForm from "./components/CategoryForm";
import Header from "./components/Header";
import ProductForm from "./components/ProductForm";
import ProductsFilters from "./components/ProductsFilters";
import ProductsList from "./components/ProductsList";
import ProductsProvider from "./context/ProductsContext";
import CategoriesProvider from "./context/CategoriesContext";

function App() {
  return (
    <ProductsProvider>
      <CategoriesProvider>
        <div className="h-screen pt-20">
          <Header />

          <div className="container mx-auto p-4 lg:max-w-7xl flex flex-col md:flex-row md:justify-between gap-x-12">
            <section className="flex-1">
              <CategoryForm />

              <ProductForm />
            </section>

            <section className="flex-1">
              <ProductsFilters />

              <ProductsList />
            </section>
          </div>
        </div>
      </CategoriesProvider>
    </ProductsProvider>
  );
}

export default App;
