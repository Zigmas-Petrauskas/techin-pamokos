import {
  PawPrint,
  User,
  CalendarDays,
  Clock,
  Star,
  Pencil,
  Trash2,
  Check,
} from "lucide-react";

import Button from "../ui/Button.jsx";

// Atskiro vizito informacijos ir veiksmų atvaizdavimas
const AppointmentCard = ({
  appointment,
  isAdmin,
  onEdit,
  onDelete,
  onApprove,
  onRate,
  isSubmitting,
}) => {
  const isApproved = appointment.status === "approved";

  return (
    <article className="rounded-lg bg-(--color-surface) p-4 shadow-(--shadow-card)">
      {/* Gyvūno vardas ir vizito būsena */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-lg font-semibold text-(--color-primary)">
          <PawPrint size={22} aria-hidden="true" />
          {appointment.pet_name}
        </h3>

        <span
          className={`rounded-md px-2 py-1 text-(length:--font-size-small) font-medium ${
            isApproved
              ? "bg-(--color-success-background) text-(--color-success)"
              : "bg-(--color-warning-background) text-(--color-warning)"
          }`}
        >
          {isApproved ? "Patvirtintas" : "Laukiama patvirtinimo"}
        </span>
      </div>

      {/* Pagrindinė vizito informacija */}
      <div className="grid gap-2">
        <p className="flex items-center gap-2">
          <User size={18} aria-hidden="true" />
          {appointment.owner_name}
        </p>

        <p className="flex items-center gap-2">
          <CalendarDays size={18} aria-hidden="true" />
          {appointment.visit_date}
        </p>

        <p className="flex items-center gap-2">
          <Clock size={18} aria-hidden="true" />
          {appointment.visit_time.slice(0, 5)}
        </p>

        <p className="flex items-center gap-2">
          <Star size={18} aria-hidden="true" />
          {appointment.rating ? `${appointment.rating} / 5` : "Neįvertintas"}
        </p>
      </div>

      {/* Vizito pastabos */}
      <div className="mt-4 border-t border-(--color-border) pt-3">
        <p className="mb-1 font-medium">Pastabos</p>

        <p className="whitespace-pre-wrap wrap-break-word text-(--color-text-muted)">
          {appointment.notes || "Pastabų nėra."}
        </p>
      </div>

      {/* Paciento vizito kokybės vertinimas */}
      {!isAdmin && (
        <div className="mt-4 border-t border-(--color-border) pt-3">
          <p className="mb-2 font-medium">Vizito įvertinimas</p>

          <div className="flex gap-2">
            {Array.from({ length: 5 }, (_, index) => {
              const rating = index + 1;

              return (
                <button
                  key={rating}
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => onRate(appointment.id, rating)}
                  aria-label={`Įvertinti ${rating} iš 5`}
                  aria-pressed={appointment.rating === rating}
                  className="text-(--color-warning) transition-opacity hover:opacity-70 disabled:opacity-50"
                >
                  <Star
                    size={24}
                    fill={
                      rating <= (appointment.rating || 0)
                        ? "currentColor"
                        : "none"
                    }
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Vizito valdymo mygtukai */}
      <div className="mt-4 flex flex-wrap gap-2 border-t border-(--color-border) pt-3">
        <Button
          icon={Pencil}
          variant="secondary"
          onClick={() => onEdit(appointment)}
          disabled={isSubmitting}
        >
          Redaguoti
        </Button>

        <Button
          icon={Trash2}
          variant="danger"
          onClick={() => onDelete(appointment)}
          disabled={isSubmitting}
        >
          Ištrinti
        </Button>

        {/* Vizitą gali patvirtinti tik administratorius */}
        {isAdmin && !isApproved && (
          <Button
            icon={Check}
            onClick={() => onApprove(appointment.id)}
            disabled={isSubmitting}
          >
            Patvirtinti
          </Button>
        )}
      </div>
    </article>
  );
};

export default AppointmentCard;
