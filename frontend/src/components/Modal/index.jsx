export default function Modal({ title, children, open = false }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-4 shadow-lg">
        <h3 className="mb-3 text-lg font-semibold">{title}</h3>
        <div>{children}</div>
      </div>
    </div>
  );
}
