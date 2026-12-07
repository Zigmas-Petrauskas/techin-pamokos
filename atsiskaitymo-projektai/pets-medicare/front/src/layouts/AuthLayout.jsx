import { Outlet } from "react-router-dom";
import { PawPrint } from "lucide-react";

// Bendras autentifikacijos puslapių išdėstymas
const AuthLayout = () => {
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <section className="w-full max-w-(--auth-form-width) rounded-lg bg-(--color-surface) p-4 shadow-(--shadow-card) md:p-6">
        {/* Sistemos logotipas ir pavadinimas */}
        <header className="mb-6 text-center">
          <PawPrint
            size={40}
            aria-hidden="true"
            className="mx-auto mb-2 text-(--color-primary)"
          />

          <h1 className="text-2xl font-bold text-(--color-primary)">
            Pets Medicare
          </h1>

          <p className="mt-1 text-(--color-text-muted)">
            Gyvūnų vizitų registracijos sistema
          </p>
        </header>

        {/* Prisijungimo arba registracijos puslapis */}
        <Outlet />
      </section>
    </main>
  );
};

export default AuthLayout;
