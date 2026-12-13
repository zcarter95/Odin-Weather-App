export default class Weather {
  async GetCurrentWeather(location) {
    const url = new URL(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location)}?include=current`,
    );
    try {
      const response = await fetch(url);
      const responseJson = await response.json();
      console.log(BuildWeatherObject(responseJson));
      return BuildWeatherObject(responseJson);
    } catch (error) {
      return error;
    }
  }
}

function BuildWeatherObject(apiResponse) {
  return {
    address: apiResponse.address,
    conditions: apiResponse.currentConditions.conditions,
    temperature: apiResponse.currentConditions.temp,
    feelsLike: apiResponse.currentConditions.feelslike,
    humidity: apiResponse.currentConditions.humidity,
    icon: apiResponse.currentConditions.icon,
    windSpeed: apiResponse.currentConditions.windspeed,
    days: apiResponse.days.map((day) => ({
      icon: day.icon,
      date: day.datetime,
      tempMax: day.tempmax,
      tempMin: day.tempmin,
    })),
  };
}
