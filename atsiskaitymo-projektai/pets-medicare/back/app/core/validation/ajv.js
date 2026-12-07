import Ajv from "ajv";
import addFormats from "ajv-formats";
import ajvErrors from "ajv-errors";
import { isStrongPassword } from "./strongPassword.js";

// Sukuriamas bendras validacijos objektas
const ajv = new Ajv({ allErrors: true, strict: true });

// Pridedame papildomų duomenų formatų validaciją
addFormats(ajv);

// Prijungiame individualius validacijos klaidų pranešimus
ajvErrors(ajv);

// Pridedame individualų slaptažodžio validacijos formatą
ajv.addFormat("strong-password", {
  type: "string",
  validate: isStrongPassword,
});

export default ajv;
