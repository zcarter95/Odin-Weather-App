const icons = {
  snow: "❄️",
  rain: "🌧️",
  fog: "🌫️",
  wind: "💨",
  cloudy: "☁️",
  "partly-cloudy-day": "⛅",
  "partly-cloud-night": "☁️",
  "clear-day": "☀️",
  "clear-night": "🌙",
};

export default class Icons {
  static getIcon(iconName) {
    return icons[iconName];
  }
}
