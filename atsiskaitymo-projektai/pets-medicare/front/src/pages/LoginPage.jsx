import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Lock, LogIn } from "lucide-react";

import { useAuth } from "../hooks/useAuth.js";
import { loginSchema } from "../schemas/authenticationSchemas.js";

import InputField from "../components/ui/InputField.jsx";
import Button from "../components/ui/Button.jsx";
import FormMessage from "../components/ui/FormMessage.jsx";

// Vartotojo prisijungimo puslapis
const LoginPage = () => {
  const { login } = useAuth();

  const [message, setMessage] = useState("");

  // Prisijungimo formos konfigūracija
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // Prisijungimo formos pateikimas
  const onSubmit = async (data) => {
    setMessage("");

    try {
      await login(data);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Nepavyko prisijungti prie sistemos.",
      );
    }
  };

  return (
    <div>
      <h2 className="mb-4 text-center text-xl font-semibold">Prisijungimas</h2>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <InputField
          label="El. paštas"
          name="email"
          type="email"
          placeholder="Įveskite el. paštą"
          icon={Mail}
          register={register}
          error={errors.email}
          disabled={isSubmitting}
        />

        <InputField
          label="Slaptažodis"
          name="password"
          type="password"
          placeholder="Įveskite slaptažodį"
          icon={Lock}
          register={register}
          error={errors.password}
          disabled={isSubmitting}
        />

        <FormMessage message={message} />

        <Button type="submit" icon={LogIn} disabled={isSubmitting} fullWidth>
          {isSubmitting ? "Jungiamasi..." : "Prisijungti"}
        </Button>
      </form>

      <p className="mt-4 text-center text-(--color-text-muted)">
        Neturite paskyros?{" "}
        <Link
          to="/register"
          className="font-medium text-(--color-primary) hover:underline"
        >
          Registruokitės
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
