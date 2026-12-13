import "./styles.css";
import Weather from "./modules/weather";
import UI from "./modules/ui";

const form = document.querySelector("form");
const ui = new UI(document.querySelector(".app"));
const weather = new Weather();

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  const location = data.search;

  const currentWeather = await weather.GetCurrentWeather(location);
  ui.updateCurrentWeather(currentWeather);
});
