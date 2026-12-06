import ajv from "../../core/validation/ajv.js";

// Vizito kūrimo ir redagavimo validacija
const appointmentBodySchema = {
  type: "object",
  properties: {
    petName: {
      type: "string",
      minLength: 1,
      maxLength: 100,
    },
    ownerName: {
      type: "string",
      minLength: 2,
      maxLength: 200,
    },
    visitDate: {
      type: "string",
      format: "date",
    },
    visitTime: {
      type: "string",
      pattern: "^([01][0-9]|2[0-3]):[0-5][0-9]$",
    },
    notes: {
      type: "string",
      maxLength: 200,
    },
  },
  required: ["petName", "ownerName", "visitDate", "visitTime", "notes"],
  additionalProperties: false,
  errorMessage: {
    required: {
      petName: "Gyvūno vardas privalomas.",
      ownerName: "Savininko vardas privalomas.",
      visitDate: "Vizito data privaloma.",
      visitTime: "vizito laikas privalomas.",
      notes: "Pastabų laukas privalomas.",
    },
    properties: {
      petName: "Neteisngai pateiktas gyvūno vardas.",
      ownerName: "Neteisingai pateiktas gyvūno savininkas.",
      visitDate: "Neteisinga vizito data.",
      visitTime: "Neteisingas vizito laikas.",
      notes: "Pastabos negali viršyti 2000 sombolių.",
    },
    additionalProperties: "Pateikti neteisingi vizito duomenys.",
  },
};

// Vizito ID validacija
const appointmentParamsSchema = {
  type: "object",
  properties: {
    id: {
      type: "string",
      pattern: "^[1-9][0-9]*$",
    },
  },
  required: ["id"],
  additionalProperties: false,
  errorMessage: {
    required: {
      id: "Vizito ID privalomas.",
    },
    properties: {
      id: "Neteisingas vizito ID.",
    },
    additionalProperties: "Pateikti neleistini URL parametrai.",
  },
};

// Vizitų paieškos ir rūšiavimo validacija

const appointmentQuerySchema = {
  type: "object",
  properties: {
    search: {
      type: "string",
      maxLength: 200,
    },
    sortBy: {
      type: "string",
      enum: ["petName", "ownerName", "visitDate"],
    },
    sortOrder: {
      type: "string",
      enum: ["asc", "desc"],
    },
  },
  additionalProperties: false,
  errorMessage: {
    properties: {
      search: "Neteisngai pateiktas paieškos tekstas",
      sortBy: "Neteisingas rūšiavimo laukas",
      sortOrder: "Neteisinga rūšiavimo kryptis",
    },
    additionalProperties: "Pateikti neleistini paieškos parametrai.",
  },
};

// Vizito įvertinimo validacija
const appointmentRatingSchema = {
  type: "object",
  properties: {
    rating: {
      type: "integer",
      minimum: 1,
      maximum: 5,
    },
  },
  required: ["rating"],
  additionalProperties: false,
  errorMessage: {
    required: {
      rating: "Vizito įvertinimas privalomas.",
    },
    properties: {
      rating: "Vizito įvertinimas turi būti nuo 1 iki 5.",
    },
    additionalProperties: "Pateikti neleistini įvertinimo parametrai.",
  },
};

// Validacijos schemų kompiliavimas
export const validateAppoitnmentBody = ajv.compile(appointmentBodySchema);
export const validateAppoitnmentParams = ajv.compile(appointmentParamsSchema);
export const validateAppoitnmentQuery = ajv.compile(appointmentQuerySchema);
export const validateAppoitnmentRating = ajv.compile(appointmentRatingSchema);
