// The white input box. Any extra props (type, name, required...) are passed straight to <input>.
export default function AuthInput({ placeholder, ...props }) {
  return (
    <input
      placeholder={placeholder}
      className="w-full rounded bg-white px-3 py-2.5 text-xs text-neutral-800 outline-none placeholder:text-neutral-400 focus:ring-2 focus:ring-sage"
      {...props}
    />
  );
}
