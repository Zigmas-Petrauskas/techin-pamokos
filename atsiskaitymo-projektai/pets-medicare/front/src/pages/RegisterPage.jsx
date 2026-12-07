import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { User, Mail, Lock, UserPlus } from "lucide-react";

import { registerUser } from "../services/authenticationService.js";
import { registerSchema } from "../schemas/authenticationSchemas.js";

import InputField from "../components/ui/InputField.jsx";
import Button from "../components/ui/Button.jsx";
import FormMessage from "../components/ui/FormMessage.jsx";

// Vartotojo registracijos puslapis
const RegisterPage = () => {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  // Registracijos formos konfigūracija
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },
  });

  // Registracijos formos pateikimas
  const onSubmit = async (data) => {
    setMessage("");

    try {
      await registerUser(data);

      setMessageType("success");
      setMessage("Registracija sėkminga. Dabar galite prisijungti.");

      reset();
    } catch (error) {
      setMessageType("error");
      setMessage(
        error.response?.data?.message || "Nepavyko užregistruoti vartotojo.",
      );
    }
  };

  return (
    <div>
      <h2 className="mb-4 text-center text-xl font-semibold">Registracija</h2>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <InputField
          label="Vardas"
          name="firstName"
          placeholder="Įveskite vardą"
          icon={User}
          register={register}
          error={errors.firstName}
          disabled={isSubmitting}
        />

        <InputField
          label="Pavardė"
          name="lastName"
          placeholder="Įveskite pavardę"
          icon={User}
          register={register}
          error={errors.lastName}
          disabled={isSubmitting}
        />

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

        <FormMessage message={message} type={messageType} />

        <Button type="submit" icon={UserPlus} disabled={isSubmitting} fullWidth>
          {isSubmitting ? "Registruojama..." : "Registruotis"}
        </Button>
      </form>

      <p className="mt-4 text-center text-(--color-text-muted)">
        Jau turite paskyrą?{" "}
        <Link
          to="/login"
          className="font-medium text-(--color-primary) hover:underline"
        >
          Prisijunkite
        </Link>
      </p>
    </div>
  );
};

export default RegisterPage;
