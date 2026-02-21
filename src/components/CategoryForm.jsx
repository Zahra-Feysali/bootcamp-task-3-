import { useState } from "react";
import Input from "../ui/RHFInput";
import { useForm } from "react-hook-form";
import { useCategories } from "../context/CategoriesContext";

function CategoryForm() {
  const { setCategories } = useCategories();
  const [isShow, setIsShow] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    const newCategory = {
      ...data,
      id: Date.now(),
      createdAt: new Date().toISOString(),
    };

    setCategories((prev) => [...prev, newCategory]);

    reset();
  };

  return (
    <div className="mb-8">
      <button
        className={`text-lg font-medium text-secondary-500 ${isShow && "hidden"}`}
        onClick={() => setIsShow(true)}
      >
        Add New category?
      </button>

      <div className={`${!isShow && "hidden"}`}>
        <h2 className="text-xl font-bold text-primary-900 mb-2">
          Add New category
        </h2>

        <form
          className="bg-secondary-200 p-4 rounded-xl space-y-4"
          onSubmit={handleSubmit(onSubmit)}
        >
          <Input
            id="category-title"
            label="title"
            type="text"
            name="title"
            register={register}
            required
            validationSchema={{
              required: "the title is essential",
            }}
            errors={errors}
          />

          <div>
            <label htmlFor="category-description" className="form__label">
              description
            </label>

            <textarea
              className="input w-full"
              id="category-description"
              {...register("description")}
            />
          </div>

          <div className="flex justify-between items-center gap-x-4">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => {
                reset();
                setIsShow(false);
              }}
            >
              Cancel
            </button>

            <button type="submit" className="btn btn--primary">
              Add Category
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CategoryForm;
