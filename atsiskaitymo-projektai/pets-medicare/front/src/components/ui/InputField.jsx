// Bendras formos įvesties laukas
const InputField = ({
  label,
  name,
  type = "text",
  placeholder = "",
  icon: Icon,
  register,
  error,
  disabled = false,
}) => {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block font-medium">
        {label}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={18}
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-(--color-text-muted)"
          />
        )}

        <input
          id={name}
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={`${name}-error`}
          {...register(name)}
          className={`h-(--input-height) w-full rounded-md border bg-(--color-surface) pr-3 ${
            Icon ? "pl-10" : "pl-3"
          } ${error ? "border-(--color-error)" : "border-(--color-border)"}`}
        />
      </div>

      {/* Rezervuota vieta validacijos klaidai */}
      <div
        id={`${name}-error`}
        aria-live="polite"
        className="min-h-(--field-message-height) pt-1 text-(length:--font-size-small) text-(--color-error)"
      >
        {error?.message}
      </div>
    </div>
  );
};

export default InputField;
