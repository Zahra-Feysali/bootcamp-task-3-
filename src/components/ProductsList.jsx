import Modal from "./../ui/Modal";
import ConfirmDelete from "./../ui/ConfirmDelete";
import { useState } from "react";
import ProductForm from "./ProductForm";
import ProductDetail from "./ProductDetail";
import { useProducts } from "../context/ProductsContext";
import { useCategories } from "../context/CategoriesContext";
import ProductRow from "./ProductRow";

function ProductsList() {
  const { setProducts, filteredProducts } = useProducts();
  const { categories } = useCategories();
  const [activeModal, setActiveModal] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const findCategory = (categoryId) => {
    return categories.find((category) => category.id === parseInt(categoryId))
      ?.title;
  };

  const openModal = (type, product) => {
    setSelectedProduct(product);
    setActiveModal(type);
  };

  const closeModal = () => {
    setActiveModal(null);
    setSelectedProduct(null);
  };

  const handleConfirmDelete = () => {
    if (!selectedProduct) return;

    setProducts((prev) => prev.filter((p) => p.id !== selectedProduct.id));

    closeModal();
  };

  return (
    <div>
      <h2 className="border-b border-secondary-400 text-secondary-500 font-bold mb-5 text-xl">
        ProductsList
      </h2>

      <div className="overflow-x-auto pb-3">
        {filteredProducts.map((product) => (
          <ProductRow
            key={product.id}
            product={product}
            findCategory={findCategory}
            openModal={openModal}
          />
        ))}
      </div>

      <Modal
        open={activeModal === "detail"}
        title={`${selectedProduct?.title} detail`}
        onClose={closeModal}
      >
        <ProductDetail product={selectedProduct} findCategory={findCategory} />
      </Modal>

      <Modal
        open={activeModal === "edit"}
        title={`${selectedProduct?.title} edit`}
        onClose={closeModal}
      >
        <ProductForm
          categories={categories}
          setProducts={setProducts}
          productToEdit={selectedProduct}
          onClose={closeModal}
        />
      </Modal>

      <Modal
        open={activeModal === "delete"}
        title={`${selectedProduct?.title} delete`}
        onClose={closeModal}
      >
        <ConfirmDelete
          resourceName={selectedProduct?.title}
          onClose={closeModal}
          onConfirm={handleConfirmDelete}
          disabled={false}
        />
      </Modal>
    </div>
  );
}

export default ProductsList;
