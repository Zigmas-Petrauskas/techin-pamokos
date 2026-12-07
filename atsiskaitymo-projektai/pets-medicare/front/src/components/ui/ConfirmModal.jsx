import { useEffect, useRef } from "react";
import { Trash2, X } from "lucide-react";

import Button from "./Button.jsx";

// Bendras veiksmo patvirtinimo modalas
const ConfirmModal = ({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  isSubmitting = false,
}) => {
  const dialogRef = useRef(null);

  // Atidarome arba uždarome modalą
  useEffect(() => {
    const dialog = dialogRef.current;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Modalo uždarymas paspaudus Escape
  const handleCancel = (event) => {
    event.preventDefault();

    if (!isSubmitting) {
      onCancel();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleCancel}
      aria-labelledby="confirm-modal-title"
      aria-describedby="confirm-modal-message"
      className="m-auto w-11/12 max-w-(--auth-form-width) rounded-lg bg-(--color-surface) p-6 text-(--color-text) shadow-(--shadow-card) backdrop:bg-black/50"
    >
      <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-(--color-error-background) text-(--color-error)">
        <Trash2 size={24} aria-hidden="true" />
      </div>

      <h2 id="confirm-modal-title" className="mb-3 text-xl font-semibold">
        {title}
      </h2>

      <p id="confirm-modal-message" className="mb-3 text-(--color-text-muted)">
        {message}
      </p>

      <p className="mb-6 text-sm text-(--color-text-muted)">
        Šio veiksmo atšaukti nebus galima.
      </p>

      <div className="flex flex-wrap justify-end gap-3">
        <Button
          icon={X}
          variant="secondary"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Atšaukti
        </Button>

        <Button
          icon={Trash2}
          variant="danger"
          onClick={onConfirm}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Trinama..." : "Ištrinti"}
        </Button>
      </div>
    </dialog>
  );
};

export default ConfirmModal;
