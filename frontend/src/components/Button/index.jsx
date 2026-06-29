const Button = ({
  children,
  loading = false,
  type = "submit",
}) => {
  return (
    <button
      type={type}
      disabled={loading}
      className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
    >
      {loading ? "Please wait..." : children}
    </button>
  );
};

export default Button;
// chnage