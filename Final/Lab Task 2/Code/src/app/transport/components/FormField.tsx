
interface FormFieldProps {
  label: string;
  name: string;
  type?: "text" | "email" | "tel" | "number" | "password";
  value: string;
  placeholder?: string;
  error?: string;
  valid?: boolean;
  onChange: (value: string) => void;
  onBlur: () => void;
}

export default function FormField({
  label,
  name,
  type = "text",
  value,
  placeholder,
  error,
  valid,
  onChange,
  onBlur,
}: FormFieldProps) {
  let inputClass =
    "w-full rounded-md border px-3 py-2.5 text-sm outline-none focus:ring-2";

  if (error) {
    inputClass +=
      " border-red-500 focus:border-red-500 focus:ring-red-200";
  } else if (valid) {
    inputClass +=
      " border-green-500 focus:border-green-500 focus:ring-green-200";
  } else {
    inputClass +=
      " border-gray-300 focus:border-blue-500 focus:ring-blue-200";
  }

  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        {label} <span className="text-red-500">*</span>
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        min={type === "number" ? 1 : undefined}
        max={type === "number" ? 6 : undefined}
        className={inputClass}
      />

      {error && (
        <p className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
