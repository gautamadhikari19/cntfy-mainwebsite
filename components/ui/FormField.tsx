import React from "react";

interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  disabled?: boolean;
  isTextArea?: boolean;
  rows?: number;
  placeholder?: string;
  autoComplete?: string;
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
  disabled = false,
  isTextArea = false,
  rows = 4,
  placeholder,
  autoComplete,
  value,
  onChange,
  error,
  className = "",
}: FormFieldProps) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;

  const baseInputStyles = `w-full rounded-lg border px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#9299A5]/80 transition-colors focus:outline-none focus:ring-1 disabled:opacity-50 disabled:cursor-not-allowed ${
    error
      ? "border-rose-500/70 bg-[#0D1118] focus:border-rose-400 focus:ring-rose-400"
      : "border-white/15 bg-[#0D1118] hover:border-white/25 focus:border-[#F5B82E] focus:ring-[#F5B82E]"
  }`;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-xs font-medium text-[#C5CCD6]">
        {label}{" "}
        {required && (
          <span className="text-[#F5B82E]" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {isTextArea ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          required={required}
          disabled={disabled}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`${baseInputStyles} resize-y`}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          disabled={disabled}
          placeholder={placeholder}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? errorId : undefined}
          className={baseInputStyles}
        />
      )}

      {error && (
        <p id={errorId} role="alert" className="text-xs text-rose-400 mt-0.5">
          {error}
        </p>
      )}
    </div>
  );
}
