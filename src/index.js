import "./styles.css";
import Weather from "./modules/weather";
import UI from "./modules/ui";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

const form = document.querySelector("form");
const fButton = document.querySelector("#f-button");
const cButton = document.querySelector("#c-button");
const ui = new UI(document.querySelector(".app"));
const weather = new Weather();

var currentWeather = await weather.getCurrentWeather("London");
ui.updateCurrentWeather(currentWeather);

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  const location = data.search;

  try {
    currentWeather = await weather.getCurrentWeather(location);
    ui.updateCurrentWeather(currentWeather);
  } catch {
    ui.showError(location);
  }
});

fButton.addEventListener("click", (event) => {
  event.currentTarget.classList.add("selected");
  cButton.classList.remove("selected");
  ui.updateUnit(currentWeather);
});

cButton.addEventListener("click", (event) => {
  event.currentTarget.classList.add("selected");
  fButton.classList.remove("selected");
  ui.updateUnit(currentWeather);
});
