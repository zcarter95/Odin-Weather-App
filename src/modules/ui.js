import Icons from "./icons";
import convert from "convert";

export default class UI {
  constructor(root) {
    this.elements = {
      location: root.querySelector("#location"),
      icon: root.querySelector("#icon"),
      temperature: root.querySelector("#temp"),
      conditions: root.querySelector("#conditions"),
      feelsLike: root.querySelector("#feels-like-text"),
      humidity: root.querySelector("#humidity-text"),
      wind: root.querySelector("#wind-text"),
      forecast: root.querySelector(".forecast"),
      forecastBoxes: root.querySelectorAll(".forecast .small-box"),
    };
  }

  updateCurrentWeather(weather) {
    document.body.dataset.theme = weather.icon;
    this.elements.location.textContent = weather.address;
    this.elements.icon.textContent = Icons.getIcon(weather.icon);
    this.elements.temperature.textContent = `${Math.round(weather.temperature)}°F`;
    this.elements.conditions.textContent = weather.conditions;
    this.elements.feelsLike.textContent = `${Math.round(weather.feelsLike)}°F`;
    this.elements.humidity.textContent = `${Math.round(weather.humidity)}%`;
    this.elements.wind.textContent = `${Math.round(weather.windSpeed)} mph`;

    const error = document.getElementById("error");
    error.classList.add("hidden");
    for (const [index, box] of this.elements.forecastBoxes.entries()) {
      const date = box.querySelector(".title");
      const icon = box.querySelector(".icon");
      const high = box.querySelector(".temp-high");
      const low = box.querySelector(".temp-low");

      const forecastDay = weather.days[index];
      const forecastDate = new Date(`${forecastDay.date}T00:00:00`);
      date.textContent = forecastDate.toLocaleDateString("en-US", {
        weekday: "short",
      });
      icon.textContent = Icons.getIcon(forecastDay.icon);
      high.textContent = `${Math.round(forecastDay.tempMax)}°F`;
      low.textContent = `${Math.round(forecastDay.tempMin)}°F`;
    }
  }

  updateUnit(weather) {
    this.elements.temperature.textContent = convertUnit(weather.temperature);
    this.elements.feelsLike.textContent = convertUnit(weather.feelsLike);

    for (const [index, box] of this.elements.forecastBoxes.entries()) {
      const high = box.querySelector(".temp-high");
      const low = box.querySelector(".temp-low");

      const forecastDay = weather.days[index];

      high.textContent = convertUnit(forecastDay.tempMax);
      low.textContent = convertUnit(forecastDay.tempMin);
    }
  }

  showError(location) {
    const error = document.getElementById("error");
    error.textContent = `${location} not found, please try another location.`;
    error.classList.remove("hidden");
  }
}

function convertUnit(temp) {
  const selectedButton = document.getElementsByClassName("selected")[0];
  if (selectedButton.id === "f-button") {
    return `${Math.round(temp)}°F`;
  } else if (selectedButton.id === "c-button") {
    return `${Math.round(convert(temp, "fahrenheit").to("celsius"))}°C`;
  }
}
