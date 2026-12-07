import { z } from "zod";

// Vartotojo registracijos validacija
export const registerSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "Vardą turi sudaryti bent 2 simboliai.")
    .max(100, "Vardas negali viršyti 100 simbolių."),

  lastName: z
    .string()
    .trim()
    .min(2, "Pavardę turi sudaryti bent 2 simboliai.")
    .max(100, "Pavardė negali viršyti 100 simbolių."),

  email: z
    .string()
    .trim()
    .min(1, "El. paštas privalomas.")
    .max(255, "El. paštas negali viršyti 255 simbolių.")
    .pipe(z.email("Neteisingas el. pašto adresas.")),

  password: z
    .string()
    .min(8, "Slaptažodį turi sudaryti bent 8 simboliai.")
    .regex(/[A-Z]/, "Reikalinga didžioji raidė.")
    .regex(/[a-z]/, "Reikalinga mažoji raidė.")
    .regex(/[0-9]/, "Reikalingas skaičius.")
    .regex(/[^a-zA-Z0-9\s]/, "Reikalingas specialus simbolis."),
});

// Vartotojo prisijungimo validacija
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "El. paštas privalomas.")
    .pipe(z.email("Neteisingas el. pašto adresas.")),

  password: z.string().min(1, "Slaptažodis privalomas."),
});
