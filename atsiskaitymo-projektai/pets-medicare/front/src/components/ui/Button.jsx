// Bendras sistemos mygtukas
const Button = ({
  children,
  type = "button",
  icon: Icon,
  disabled = false,
  onClick,
  variant = "primary",
  fullWidth = false,
}) => {
  // Mygtukų spalvų variantai
  const variants = {
    primary: "bg-(--color-primary) text-white hover:bg-(--color-primary-hover)",

    secondary: "bg-(--color-primary-light) text-(--color-primary)",

    danger: "bg-(--color-error) text-white hover:opacity-90",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`flex h-(--button-height) items-center justify-center gap-2 rounded-md px-4 font-medium transition-colors disabled:opacity-50 ${
        variants[variant]
      } ${fullWidth ? "w-full" : ""}`}
    >
      {Icon && <Icon size={18} aria-hidden="true" />}

      {children}
    </button>
  );
};

export default Button;
