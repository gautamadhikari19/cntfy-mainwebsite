import React from "react";

interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  isTextArea?: boolean;
  rows?: number;
  placeholder?: string;
  value?: string;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  error?: string;
  className?: string;
}

export default function FormField({
  label,
  name,
  type = "text",
  required = false,
  isTextArea = false,
  rows = 4,
  placeholder,
  value,
  onChange,
  error,
  className = "",
}: FormFieldProps) {
  const id = `field-${name}`;
  const baseInputStyles =
    "w-full rounded-lg border border-white/10 bg-[#0D1118] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#9299A5]/50 transition-colors focus:border-[#F5B82E] focus:outline-none focus:ring-1 focus:ring-[#F5B82E]";

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-xs font-medium text-[#9299A5]">
        {label} {required && <span className="text-[#F5B82E]">*</span>}
      </label>

      {isTextArea ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${baseInputStyles} resize-y`}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={baseInputStyles}
        />
      )}

      {error && (
        <p id={`${id}-error`} className="text-xs text-rose-400 mt-0.5">
          {error}
        </p>
      )}
    </div>
  );
}
