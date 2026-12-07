import { useState } from "react";
import { PawPrint, LogOut } from "lucide-react";

import { useAuth } from "../hooks/useAuth.js";
import Button from "../components/ui/Button.jsx";
import FormMessage from "../components/ui/FormMessage.jsx";

// Pagrindinis vizitų valdymo puslapis
const AppointmentsPage = () => {
  const { user, isAdmin, logout } = useAuth();

  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Vartotojo atsijungimas
  const handleLogout = async () => {
    setMessage("");
    setIsSubmitting(true);

    try {
      await logout();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Nepavyko atsijungti nuo sistemos.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-(--content-max-width) p-4">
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
          disabled={isSubmitting}
        >
          {isSubmitting ? "Atsijungiama..." : "Atsijungti"}
        </Button>
      </header>

      <section className="mt-4 rounded-lg bg-(--color-surface) p-4 shadow-(--shadow-card)">
        <h2 className="text-xl font-semibold">
          Sveiki, {user.first_name} {user.last_name}!
        </h2>

        <p className="mt-2 text-(--color-text-muted)">
          El. paštas: {user.email}
        </p>

        <p className="mt-2">
          Rolė: {isAdmin ? "Administratorius" : "Pacientas"}
        </p>
      </section>

      <FormMessage message={message} />
    </main>
  );
};

export default AppointmentsPage;
