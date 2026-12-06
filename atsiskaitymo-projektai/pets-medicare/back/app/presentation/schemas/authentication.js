import ajv from "../../core/validation/ajv.js";

const registerSchema = {
  type: "object",
  properties: {
    firstName: {
      type: "string",
      minLength: 2,
      maxLength: 100,
    },
    lastName: {
      type: "string",
      minLength: 2,
      maxLength: 100,
    },
    email: {
      type: "string",
      format: "email",
      maxLength: 255,
    },
    password: {
      type: "string",
      format: "strong-password",
      maxLength: 128,
    },
  },

  required: ["firstName", "lastName", "email", "password"],
  additionalProperties: false,
  errorMessage: {
    required: {
      firstName: "Vardas privalomas.",
      lastName: "Pavardė ptivaloma.",
      email: "El.paštas privalomas.",
      password: "Slaptažodis privalomas.",
    },

    properties: {
      firstName: "Vardą turį sudaryti nuo 2 iki 100 simbolių.",
      lastName: "Pavardę turi susdryti nuo 2 iki 100 simboliu.",
      email: "Neteisingas el. pašto adresas.",
      password:
        "Slaptažodį turi sudaryti bent 8 simboliai, dižiosios, mažosios raidės, skaičiau ir specialus simbolis",
    },
    additionalProperties: "Pateikti neteisingi registracijos duomenys",
  },
};

const loginSchema = {
  type: "object",
  properties: {
    email: {
      type: "string",
      format: "email",
      maxLength: 255,
    },
    password: {
      type: "string",
      minLength: 1,
      maxLength: 128,
    },
  },

  required: ["email", "password"],
  additionalProperties: false,
  errorMessage: {
    required: {
      email: "El. paštas privalomas.",
      password: "Slaptažodis privalomas",
    },
    additionalProperties: "Pateikti neteisingi prisijungimo duomenys",
  },
};

// Sukompiliuojame registracijos ir prisijungimo validacijos schemą
export const validateRegisterBody = ajv.compile(registerSchema);
export const validateLoginBody = ajv.compile(loginSchema);
