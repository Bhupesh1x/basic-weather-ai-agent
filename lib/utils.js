export function getWeatherDetails(city) {
  if (city?.toLowerCase() === "mumbai") return "30°C";
  if (city?.toLowerCase() === "delhi") return "10°C";
  if (city?.toLowerCase() === "jaipur") return "15°C";
  if (city?.toLowerCase() === "pune") return "24°C";
  if (city?.toLowerCase() === "kashmir") return "5°C";
  if (city?.toLowerCase() === "chennai") return "38°C";
  if (city?.toLowerCase() === "bangalore") return "26°C";
}