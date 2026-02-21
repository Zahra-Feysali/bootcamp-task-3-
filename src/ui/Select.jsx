function Select({ options, id, label, onChange, value }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <label htmlFor={id} className="filter__label">
        {label}
      </label>

      <select className="input" id={id} onChange={onChange} value={value}>
        {options.map((item) => (
          <option key={item.id} value={item.id} className="select__option">
            {item.title}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;
