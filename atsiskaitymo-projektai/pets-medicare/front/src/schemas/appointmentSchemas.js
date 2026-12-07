import { z } from "zod";

// Vizito registracijos ir redagavimo validacija
export const appointmentSchema = z.object({
  petName: z
    .string()
    .trim()
    .min(1, "Gyvūno vardas privalomas.")
    .max(100, "Negali viršyti 100 simbolių."),

  ownerName: z
    .string()
    .trim()
    .min(2, "Įveskite savininko vardą.")
    .max(200, "Negali viršyti 200 simbolių."),

  visitDate: z
    .string()
    .min(1, "Pasirinkite vizito datą.")
    .pipe(z.iso.date("Neteisinga vizito data.")),

  visitTime: z
    .string()
    .min(1, "Pasirinkite vizito laiką.")
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Neteisingas vizito laikas."),

  notes: z.string().trim().max(2000, "Pastabos negali viršyti 2000 simbolių."),
});

// Vizito kokybės vertinimo validacija
export const ratingSchema = z.object({
  rating: z
    .number()
    .int()
    .min(1, "Mažiausias įvertinimas yra 1.")
    .max(5, "Didžiausias įvertinimas yra 5."),
});
