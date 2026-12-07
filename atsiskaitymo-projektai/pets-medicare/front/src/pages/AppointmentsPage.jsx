import { useState, useEffect } from "react";
import { PawPrint, LogOut, CalendarDays, Plus } from "lucide-react";
import { useAuth } from "../hooks/useAuth.js";
import { useAppointments } from "../hooks/useAppointments.js";
import {
  deleteAppointment,
  approveAppointment,
  rateAppointment,
} from "../services/appointmentsService.js";
import Button from "../components/ui/Button.jsx";
import FormMessage from "../components/ui/FormMessage.jsx";
import AppointmentFilters from "../components/appointments/AppointmentFilters.jsx";
import AppointmentList from "../components/appointments/AppointmentList.jsx";
import AppointmentForm from "../components/appointments/AppointmentForm.jsx";
import ConfirmModal from "../components/ui/ConfirmModal.jsx";
import { getVocativeName } from "../utils/nameUtils.js";

// Pagrindinis vizitų valdymo puslapis
const AppointmentsPage = () => {
  const { user, isAdmin, logout } = useAuth();

  const {
    appointments,
    isLoading,
    error,
    search,
    setSearch,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    refreshAppointments,
  } = useAppointments();

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingAppointment, setDeletingAppointment] = useState(null);

  // Vizito formos būsena
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState(null);

  // Automatiškai paslepiame sėkmės pranešimą po 2 sekundžių
  useEffect(() => {
    if (!message || messageType !== "success") {
      return;
    }

    const timeoutId = setTimeout(() => {
      setMessage("");
    }, 2000);

    // Išvalome laikmatį pasikeitus pranešimui arba uždarius puslapį
    return () => {
      clearTimeout(timeoutId);
    };
  }, [message, messageType]);

  // Vartotojo atsijungimas
  const handleLogout = async () => {
    setMessage("");
    setIsSubmitting(true);

    try {
      await logout();
    } catch (error) {
      setMessageType("error");
      setMessage(
        error.response?.data?.message || "Nepavyko atsijungti nuo sistemos.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Atidarome naujo vizito formą
  const handleCreate = () => {
    setMessage("");
    setEditingAppointment(null);
    setIsFormOpen(true);
  };

  // Atidarome vizito redagavimo formą
  const handleEdit = (appointment) => {
    setMessage("");
    setEditingAppointment(appointment);
    setIsFormOpen(true);
  };

  // Uždarome vizito formą
  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingAppointment(null);
  };

  // Sėkmingai išsaugojus vizitą
  const handleFormSuccess = (successMessage) => {
    handleCancel();

    setMessageType("success");
    setMessage(successMessage);

    refreshAppointments();
  };

  // Bendra vizito valdymo užklausų funkcija
  const executeAppointmentAction = async (action) => {
    setMessage("");
    setIsSubmitting(true);

    try {
      const response = await action();

      setMessageType("success");
      setMessage(response.message);

      refreshAppointments();
    } catch (error) {
      setMessageType("error");
      setMessage(error.response?.data?.message || "Nepavyko atlikti veiksmo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Vizito ištrynimas
  const handleDelete = (appointment) => {
    setDeletingAppointment(appointment);
  };

  // Atšaukiame vizito ištrynimą
  const handleDeleteCancel = () => {
    setDeletingAppointment(null);
  };

  // Patvirtiname vizito ištrynimą
  const handleDeleteConfirm = async () => {
    if (!deletingAppointment) {
      return;
    }

    await executeAppointmentAction(() =>
      deleteAppointment(deletingAppointment.id),
    );

    setDeletingAppointment(null);
  };

  // Vizito patvirtinimas
  const handleApprove = async (id) => {
    await executeAppointmentAction(() => approveAppointment(id));
  };

  // Vizito kokybės vertinimas
  const handleRate = async (id, rating) => {
    await executeAppointmentAction(() => rateAppointment(id, rating));
  };

  return (
    <main className="mx-auto max-w-(--content-max-width) p-4">
      {/* Sistemos antraštė */}
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-(--color-surface) p-4 shadow-(--shadow-card)">
        <div className="flex items-center gap-3">
          <PawPrint
            size={32}
            className="text-(--color-primary)"
            aria-hidden="true"
          />

          <h1 className="text-xl font-bold text-(--color-primary)">
            Pets Medicare
          </h1>
        </div>

        <Button
          icon={LogOut}
          variant="secondary"
          onClick={handleLogout}
          disabled={isSubmitting || isFormOpen}
        >
          Atsijungti
        </Button>
      </header>

      {/* Prisijungusio vartotojo informacija */}
      <section className="mt-4 rounded-lg bg-(--color-surface) p-4 shadow-(--shadow-card)">
        <h2 className="text-xl font-semibold">
          Sveiki, {getVocativeName(user.first_name)}!
        </h2>
      </section>

      {/* Vizitų valdymas */}
      <section className="mt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-semibold">
            <CalendarDays
              size={24}
              className="text-(--color-primary)"
              aria-hidden="true"
            />

            {isAdmin ? "Visi vizitai" : "Mano vizitai"}
          </h2>

          {/* Naują vizitą gali registruoti tik pacientas */}
          {!isAdmin && (
            <Button
              icon={Plus}
              onClick={handleCreate}
              disabled={isFormOpen || isSubmitting}
            >
              Naujas vizitas
            </Button>
          )}
        </div>

        {/* Vizito kūrimo arba redagavimo forma */}
        {isFormOpen && (
          <AppointmentForm
            key={editingAppointment?.id ?? "new"}
            appointment={editingAppointment}
            onSuccess={handleFormSuccess}
            onCancel={handleCancel}
          />
        )}

        {/* Vizitų paieška ir rūšiavimas */}
        <AppointmentFilters
          search={search}
          setSearch={setSearch}
          sortBy={sortBy}
          setSortBy={setSortBy}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
        />

        <FormMessage
          message={error || message}
          type={error ? "error" : messageType}
        />

        {/* Vizitų sąrašas */}
        <AppointmentList
          appointments={appointments}
          isLoading={isLoading}
          isAdmin={isAdmin}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onApprove={handleApprove}
          onRate={handleRate}
          isSubmitting={isSubmitting || isFormOpen}
        />
      </section>

      {/* Vizito ištrynimo patvirtinimo modalas */}
      <ConfirmModal
        isOpen={Boolean(deletingAppointment)}
        title="Vizito ištrynimas"
        message={`Ar tikrai norite ištrinti augintinio „${deletingAppointment?.pet_name ?? ""}“ vizitą?`}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
        isSubmitting={isSubmitting}
      />
    </main>
  );
};

export default AppointmentsPage;
