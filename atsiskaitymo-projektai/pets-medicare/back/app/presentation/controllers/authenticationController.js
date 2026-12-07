import {
  registerUser,
  loginUser,
} from "../../application/services/authenticationService.js";

// JWT slapuko nustatymai
const cookieOptions = {
  httpOnly: true,
  secure: false,
  sameSite: "lax",
  path: "/",
};

// Vartotojo registracija
export async function register(req, res) {
  const user = await registerUser(req.body);

  return res.success("vartotojas sėkmingai užregistruotas.", user, 201);
}

// Vartotojo prisijungimas
export async function login(req, res) {
  const { token, user } = await loginUser(req.body);

  // Išsaugome JWT žetoną HTTP slapuke
  res.cookie("token", token, cookieOptions);

  return res.success("Sėkmingai prisijungėte.", user);
}

// Vartotojo atsijungimas
export function logout(req, res) {
  // Pašaliname JWT slapuką
  res.clearCookie("token", cookieOptions);

  return res.success("Sėkmingai atsijungėte.");
}

// Prisijungusio vartotojo duomenų gavimas
export function getCurrentUser(req, res) {
  return res.success("Vartotojo duomenys sėkmingai gauti", req.user);
}
