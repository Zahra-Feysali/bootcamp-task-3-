function RHFSelect({
  name,
  label,
  id,
  register,
  options,
  required,
  validationSchema,
  errors,
}) {
  return (
    <div>
      <label htmlFor={id} className="form__label">
        {label} {required && <span className="text-error">*</span>}
      </label>

      <select
        id={id}
        className="input w-full"
        {...register(name, validationSchema)}
      >
        <option value="" className="select__option">
          select a {label}
        </option>

        {options.map((option) => (
          <option key={option.id} value={option.id} className="select__option">
            {option.title}
          </option>
        ))}
      </select>

      {errors && errors[name] && (
        <span className="text-error mb-2 block text-sm">
          {errors[name]?.message}
        </span>
      )}
    </div>
  );
}

export default RHFSelect;
