import Icons from "./icons";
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
    this.elements.temperature.textContent = `${weather.temperature}°F`;
    this.elements.conditions.textContent = weather.conditions;
    this.elements.feelsLike.textContent = weather.feelsLike;
    this.elements.humidity.textContent = weather.humidity;
    this.elements.wind.textContent = `${weather.windSpeed} mph`;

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
      high.textContent = `${forecastDay.tempMax}°F`;
      low.textContent = `${forecastDay.tempMin}°F`;
    }
  }
}
