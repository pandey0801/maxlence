const Input = ({
  label,
  type = "text",
  placeholder,
  register,
  name,
  validation = {},
  errors,
}) => {
  return (
    <div className="mb-5">
      <label className="mb-2 block text-sm font-semibold text-gray-700">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        {...register(name, validation)}
        className={`w-full rounded-lg border bg-white px-4 py-2 text-gray-900 shadow-sm outline-none transition placeholder:text-gray-400
        ${errors[name]
            ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-300"
            : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
          }`}
      />

      {errors[name] && (
        <p className="mt-1 text-sm text-red-500">
          {errors[name].message}
        </p>
      )}
    </div>
  );
};

export default Input;

// chnage