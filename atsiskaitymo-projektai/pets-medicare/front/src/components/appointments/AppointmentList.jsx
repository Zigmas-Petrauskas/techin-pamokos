import AppointmentCard from "./AppointmentCard.jsx";

// Vizitų sąrašo atvaizdavimas
const AppointmentList = ({
  appointments,
  isLoading,
  isAdmin,
  onEdit,
  onDelete,
  onApprove,
  onRate,
  isSubmitting,
}) => {
  if (isLoading) {
    return (
      <p className="py-8 text-center text-(--color-text-muted)">
        Kraunami vizitai...
      </p>
    );
  }

  if (appointments.length === 0) {
    return (
      <p className="rounded-lg bg-(--color-surface) p-6 text-center text-(--color-text-muted)">
        Vizitų nerasta.
      </p>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 3xl:grid-cols-4">
      {appointments.map((appointment) => (
        <AppointmentCard
          key={appointment.id}
          appointment={appointment}
          isAdmin={isAdmin}
          onEdit={onEdit}
          onDelete={onDelete}
          onApprove={onApprove}
          onRate={onRate}
          isSubmitting={isSubmitting}
        />
      ))}
    </div>
  );
};

export default AppointmentList;
