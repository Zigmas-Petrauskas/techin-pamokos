export function isStrongPassword(password) {
  return (
    typeof password === "string" &&
    password.length >= 8 &&
    /[A-ZĄČĘĖĮŠŲŪŽ]/.test(password) &&
    /[a-ząčęėįšųūž]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^\p{L}\p{N}\s]/u.test(password)
  );
}
