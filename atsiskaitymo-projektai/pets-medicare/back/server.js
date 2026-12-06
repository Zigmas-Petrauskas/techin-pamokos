import app from "./app.js";
import { checkDatabaseConnection } from "./app/infrastructure/database/databaseConnection.js";

const PORT = Number(process.env.PORT) || 3000;

// Pariktiname prisijungimą prei duomenų bazės
await checkDatabaseConnection();

app.listen(PORT, () =>
  console.log(`Serveris paleistas: http://localhost:${PORT}`),
);
