// Vardo keitimas į šauksmininko linksnį
export const getVocativeName = (name = "") => {
  const firstName = name.trim();
  const lowerName = firstName.toLocaleLowerCase("lt-LT");

  // Administratoriaus paskyra
  if (lowerName === "administratorius") {
    return "administratoriau";
  }

  // Vardai, kurie baigiasi „ius“
  if (lowerName.endsWith("ius")) {
    return `${firstName.slice(0, -3)}iau`;
  }

  // Vardai, kurie baigiasi „as“
  if (lowerName.endsWith("as")) {
    return `${firstName.slice(0, -2)}ai`;
  }

  // Vardai, kurie baigiasi „us“
  if (lowerName.endsWith("us")) {
    return `${firstName.slice(0, -2)}au`;
  }

  // Vardai, kurie baigiasi „is“ arba „ys“
  if (lowerName.endsWith("is") || lowerName.endsWith("ys")) {
    return `${firstName.slice(0, -2)}i`;
  }

  // Vardai, kurie baigiasi „ė“
  if (lowerName.endsWith("ė")) {
    return `${firstName.slice(0, -1)}e`;
  }

  // Kitų vardų nekeičiame
  return firstName;
};
