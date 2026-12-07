import {
  findAllAppointments,
  findAppointmentById,
  createAppointment,
  updateAppointment,
  deleteAppointment,
  approveAppointment,
  rateAppointment,
} from "../../infrastructure/database/repositories/appointmentsRepository.js";

// Vito egzistavimo ir prieigos tesių tikrinimas

async function checkAppointmentAccess(id, user) {
  const appointment = await findAppointmentById(id);

  // Patikriname, ar vizitas egzistuoja
  if (!appointment) {
    const error = new Error("Viszitas nerastas.");
    error.status = 404;
    throw error;
  }

  // Administratorius gali valdyti visus vizitus, o klientas tik savo
  if (user.role !== "admin" && appointment.user_id !== user.id) {
    const error = new Error("Neturite teisių atlikti šio veiksmo.");
    error.status = 404;
    throw error;
  }

  return appointment;
}

// Vizitų sarašas, paieška ir rūšiavimas
export async function getAppointments(user, query) {
  return await findAllAppointments(user, query);
}

// Naujo vizito kūrimas
export async function addAppointment(user, data) {
  // Tik registruoti pacientai gali kurti vizitus
  if (user.role !== "user") {
    const error = new Error("Vizitus gali kurti tik registruoti vartotojai.");
    error.status = 403;
    throw error;
  }
  return await createAppointment(user.id, data);
}

// Vizito redagavimas
export async function editAppiontment(id, user, data) {
  // Patikriname vizito egzistavimą ir vartotojo teises
  await checkAppointmentAccess(id, user);

  const appointment = await updateAppointment(id, data);

  if (!appointment) {
    const error = new Error("Viszitas nerastas.");
    error.status = 404;
    throw error;
  }

  return appointment;
}

// Vizito pašalinimas
export async function removeAppiontment(id, user) {
  // Patikriname vizito egzistavimą ir vartotojo teises
  await checkAppointmentAccess(id, user);

  const appointment = await deleteAppointment(id);

  if (!appointment) {
    const error = new Error("Viszitas nerastas.");
    error.status = 404;
    throw error;
  }

  return appointment;
}

// Vizito patvirtinimas
export async function confirmAppiontment(id, user) {
  //Vizitus patrirtinti gali ti kadministratorius
  await checkAppointmentAccess(id, user);

  if (user.role !== "admin") {
    const error = new Error("Vizitus gali patvirtinti tik administratorius.");
    error.status = 404;
    throw error;
  }

  const appointment = await checkAppointmentAccess(id, user);
  // Patikriname, ar vizitas dar nepatvirtintas
  if (appointment.status === "approved") {
    const error = new Error("Vizitas jau patvirtintas.");
    error.status = 409;
    throw error;
  }

  const updateAppointment = await approveAppointment(id);

  if (!updateAppointment) {
    const error = new Error("Nepavyko patvirtinti vizito.");
    error.status = 409;
    throw error;
  }

  return updateAppointment;
}

// Vizito įvertinimas
export async function evaluateAppointment(id, user, rating) {
  // Tik registruoti klientao gali vertinti vizitus
  if (user.role !== "user") {
    const error = new Error(
      "Vizitus gali įvertinti tik registruoti vartotojai.",
    );
    error.status = 403;
    throw error;
  }

  //Klientas gali įvertinti tik savo vizitą
  await checkAppointmentAccess(id, user);

  const appointment = await rateAppointment(id, rating);

  if (!appointment) {
    const error = new Error("Vizitas nerastas.");
    error.status = 404;
    throw error;
  }

  return appointment;
}
