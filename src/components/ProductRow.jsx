import { HiOutlineEye, HiOutlineTrash } from "react-icons/hi";
import { TbPencilMinus } from "react-icons/tb";

function ProductRow({product, findCategory, openModal}) {
  const { id, title, createdAt, quantity } = product;

  return (
    <div className="flex justify-between items-center min-w-100 mb-4" key={id}>
      <span className="text-secondary-700">{title}</span>

      <div className="flex items-center gap-x-3">
        <span className="text-secondary-700">
          {new Date(createdAt).toLocaleDateString("fa-IR")}
        </span>

        <span className="inline-block px-3 py-0.5 whitespace-nowrap rounded-2xl text-sm border border-secondary-700 text-secondary-700">
          {findCategory(product.categoryId)}
        </span>

        <span className="badge">{quantity}</span>

        <button onClick={() => openModal("detail", product)}>
          <HiOutlineEye className="icon text-primary-900" />
        </button>

        <button onClick={() => openModal("edit", product)}>
          <TbPencilMinus className="icon text-primary-900" />
        </button>

        <button onClick={() => openModal("delete", product)}>
          <HiOutlineTrash className="icon text-error" />
        </button>
      </div>
    </div>
  );
}

export default ProductRow;


