const Input = ({
  label,
  id,
  type = "text",
  error,
  helper,
  className = "",
  ...props
}) => {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        className={`w-full px-3 py-2 text-sm border rounded-md bg-white text-slate-900 placeholder-slate-400 transition-colors
          ${error ? "border-red-400 focus:outline-red-500" : "border-slate-300"}`}
        {...props}
      />
      {error && <p className="text-xs text-red-600 mt-0.5">{error}</p>}
      {helper && !error && <p className="text-xs text-slate-500 mt-0.5">{helper}</p>}
    </div>
  );
};

export default Input;
