import { CircleAlert, CircleCheck } from "lucide-react";

// Bendras formos klaidos arba sėkmės pranešimas
const FormMessage = ({ message = "", type = "error" }) => {
  const isSuccess = type === "success";

  const Icon = isSuccess ? CircleCheck : CircleAlert;

  return (
    <div className="min-h-(--form-message-height)" aria-live="polite">
      {message && (
        <div
          className={`flex items-center gap-2 rounded-md p-2 ${
            isSuccess
              ? "bg-(--color-success-background) text-(--color-success)"
              : "bg-(--color-error-background) text-(--color-error)"
          }`}
        >
          <Icon size={18} className="shrink-0" aria-hidden="true" />

          <span>{message}</span>
        </div>
      )}
    </div>
  );
};

export default FormMessage;
