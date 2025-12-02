export default function Input({ ...props }) {
  return (
    <input
      {...props}
      className="border px-3 py-2 rounded w-full outline-none focus:ring-2"
    />
  );
}
