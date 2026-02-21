import { useForm } from "react-hook-form";
import RHFInput from "../ui/RHFInput";
import { useEffect } from "react";
import { useProducts } from "../context/ProductsContext";
import { useCategories } from "../context/CategoriesContext";
import RHFSelect from "../ui/RHFSelect";

function ProductForm({ productToEdit = null, onClose }) {
  const { setProducts } = useProducts();
  const { categories } = useCategories();

  const isEditSession = Boolean(productToEdit?.id);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      title: "",
      quantity: "",
      categoryId: "",
    },
  });

  useEffect(() => {
    if (isEditSession) {
      reset({
        title: productToEdit.title,
        quantity: productToEdit.quantity,
        categoryId: productToEdit.categoryId,
      });
    } else {
      reset({
        title: "",
        quantity: "",
        categoryId: "",
      });
    }
  }, [productToEdit, isEditSession, reset]);

  const onSubmit = (data) => {
    if (isEditSession) {
      setProducts((prev) =>
        prev.map((p) => (p.id === productToEdit.id ? { ...p, ...data } : p)),
      );
    } else {
      const newProduct = {
        ...data,
        id: Date.now(),
        createdAt: new Date().toISOString(),
      };

      setProducts((prev) => [...prev, newProduct]);
    }

    reset();

    onClose();
  };

  return (
    <div className="mb-8">
      {!isEditSession && (
        <h2 className="text-xl font-bold text-primary-900 mb-2">
          Add New Product
        </h2>
      )}

      <form
        className="bg-secondary-200 p-4 rounded-xl space-y-4"
        onSubmit={handleSubmit(onSubmit)}
      >
        <RHFInput
          id="product-title"
          label="title"
          type="text"
          name="title"
          register={register}
          required
          validationSchema={{
            required: "the title is required",
          }}
          errors={errors}
        />

        <RHFInput
          id="product-quantity"
          label="quantity"
          type="number"
          name="quantity"
          register={register}
          required
          validationSchema={{
            required: "the quantity is required",
            min: {
              value: 1,
              message: "must be at least 1",
            },
          }}
          errors={errors}
        />

        <RHFSelect
          label="category"
          register={register}
          validationSchema={{
            required: "Category selection is required",
          }}
          errors={errors}
          options={categories}
          required
          id="product-category"
          name="categoryId"
        />

        <button type="submit" className="btn btn--primary w-full">
          {isEditSession ? "Save Changes" : "Add Product"}
        </button>
      </form>
    </div>
  );
}

export default ProductForm;
