import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PawPrint, User, CalendarDays, Clock, Save, X } from "lucide-react";

import { appointmentSchema } from "../../schemas/appointmentSchemas.js";

import {
  createAppointment,
  updateAppointment,
} from "../../services/appointmentsService.js";

import InputField from "../ui/InputField.jsx";
import Button from "../ui/Button.jsx";
import FormMessage from "../ui/FormMessage.jsx";

// Bendra vizito registracijos ir redagavimo forma
const AppointmentForm = ({ appointment = null, onSuccess, onCancel }) => {
  const [message, setMessage] = useState("");

  // Nustatome, ar redaguojamas esamas vizitas
  const isEditing = Boolean(appointment);

  // Formos konfigūracija ir pradinės reikšmės
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      petName: appointment?.pet_name || "",
      ownerName: appointment?.owner_name || "",
      visitDate: appointment?.visit_date || "",
      visitTime: appointment?.visit_time?.slice(0, 5) || "",
      notes: appointment?.notes || "",
    },
  });

  // Vizito formos pateikimas
  const onSubmit = async (data) => {
    setMessage("");

    try {
      const response = isEditing
        ? await updateAppointment(appointment.id, data)
        : await createAppointment(data);

      onSuccess(response.message);
    } catch (error) {
      setMessage(error.response?.data?.message || "Nepavyko išsaugoti vizito.");
    }
  };

  return (
    <section className="mb-4 rounded-lg bg-(--color-surface) p-4 shadow-(--shadow-card)">
      <h3 className="mb-4 text-lg font-semibold text-(--color-primary)">
        {isEditing ? "Vizito redagavimas" : "Naujas vizitas"}
      </h3>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid gap-x-4 md:grid-cols-2">
          <InputField
            label="Gyvūno vardas"
            name="petName"
            placeholder="Įveskite gyvūno vardą"
            icon={PawPrint}
            register={register}
            error={errors.petName}
            disabled={isSubmitting}
          />

          <InputField
            label="Savininko vardas ir pavardė"
            name="ownerName"
            placeholder="Įveskite savininko duomenis"
            icon={User}
            register={register}
            error={errors.ownerName}
            disabled={isSubmitting}
          />

          <InputField
            label="Vizito data"
            name="visitDate"
            type="date"
            icon={CalendarDays}
            register={register}
            error={errors.visitDate}
            disabled={isSubmitting}
          />

          <InputField
            label="Vizito laikas"
            name="visitTime"
            type="time"
            icon={Clock}
            register={register}
            error={errors.visitTime}
            disabled={isSubmitting}
          />
        </div>

        {/* Vizito pastabos */}
        <div>
          <label htmlFor="notes" className="mb-1 block font-medium">
            Pastabos
          </label>

          <textarea
            id="notes"
            rows={3}
            placeholder="Įveskite vizito pastabas"
            disabled={isSubmitting}
            aria-invalid={Boolean(errors.notes)}
            aria-describedby="notes-error"
            {...register("notes")}
            className={`w-full resize-y rounded-md border bg-(--color-surface) p-3 ${
              errors.notes
                ? "border-(--color-error)"
                : "border-(--color-border)"
            }`}
          />

          <div
            id="notes-error"
            aria-live="polite"
            className="min-h-(--field-message-height) pt-1 text-(length:--font-size-small) text-(--color-error)"
          >
            {errors.notes?.message}
          </div>
        </div>

        <FormMessage message={message} />

        {/* Formos valdymo mygtukai */}
        <div className="flex flex-wrap justify-end gap-3">
          <Button
            icon={X}
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Atšaukti
          </Button>

          <Button type="submit" icon={Save} disabled={isSubmitting}>
            {isSubmitting ? "Saugoma..." : "Išsaugoti"}
          </Button>
        </div>
      </form>
    </section>
  );
};

export default AppointmentForm;
