function RHFInput({
  id,
  label,
  type,
  name,
  required,
  register,
  validationSchema,
  errors,
}) {
  return (
    <div>
      <label htmlFor={id} className="form__label">
        {label} {required && <span className="text-error">*</span>}
      </label>

      <input
        type={type}
        className="input w-full md:w-auto"
        id={id}
        {...register(name, validationSchema)}
      />

      {errors && errors[name] && (
        <span className="text-error mb-2 block text-sm">
          {errors[name]?.message}
        </span>
      )}
    </div>
  );
}

export default RHFInput;
