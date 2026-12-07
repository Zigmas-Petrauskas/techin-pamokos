import {
  getAppointments,
  addAppointment,
  editAppiontment,
  removeAppiontment,
  confirmAppiontment,
  evaluateAppointment,
} from "../../application/services/appointmentsService.js";

// Vizitų sarašo gavimas
export async function getAll(req, res) {
  const appointments = await getAppointments(req.user, req.query);

  return res.success("Vizitai sėkmingai gauti.", appointments);
}

// Naujo vizito sukūrimas
export async function create(req, res) {
  const appointment = await addAppointment(req.user, req.body);

  return res.success("Vizitas sėkmingai sukūrtas.", appointment, 201);
}

// Vizito redagavimas
export async function update(req, res) {
  const appointment = await editAppiontment(
    Number(req.params.id),
    req.user,
    req.body,
  );

  return res.success("Vizitas sėkmingai atnaujintas.", appointment);
}

// Vizito pašalinimas
export async function remove(req, res) {
  await removeAppiontment(Number(req.params.id), req.user);

  return res.success("Vizitas sėkmingai pašalintas.");
}

// Vizito patvirtinimas
export async function approve(req, res) {
  const appointment = await confirmAppiontment(Number(req.params.id), req.user);

  return res.success("Vizitas sėkmingai patvirtintas.", appointment);
}

// Viziti įvertinimas
export async function rate(req, res) {
  const appointment = await evaluateAppointment(
    Number(req.params.id),
    req.user,
    req.body.rating,
  );

  return res.success("Vizitas sėkmingai įvertintas.", appointment);
}
