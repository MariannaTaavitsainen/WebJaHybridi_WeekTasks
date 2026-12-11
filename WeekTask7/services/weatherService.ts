import type { WeatherData } from "../types/weather";

export async function getWeatherData(
  latitude: number,
  longitude: number,
): Promise<WeatherData> {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature`,
  );

  if (!response.ok) {
    throw new Error("Weather data could not be fetched");
  }

  const data = await response.json();

  return {
    temperature_2m: data.current.temperature_2m,
    apparent_temperature: data.current.apparent_temperature,
  };
}
