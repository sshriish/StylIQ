export interface WeatherSnapshot {
  temperatureC: number;
  feelsLikeC: number;
  humidity: number;
  rainProbability: number;
  windSpeedKph: number;
  uvIndex: number;
  airQualityIndex: number | null;
}

// Fetches current conditions for a city via WeatherAPI.com.
// Feeds the dashboard "today's weather" widget and the outfit generator's
// weather score in the next build phase.
export async function getCurrentWeather(city: string): Promise<WeatherSnapshot> {
  const apiKey = process.env.WEATHER_API_KEY;
  if (!apiKey) {
    throw new Error("WEATHER_API_KEY is not configured");
  }

  const res = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(
      city
    )}&aqi=yes`,
    { next: { revalidate: 1800 } }
  );

  if (!res.ok) {
    throw new Error(`Weather API request failed: ${res.status}`);
  }

  const data = await res.json();

  return {
    temperatureC: data.current.temp_c,
    feelsLikeC: data.current.feelslike_c,
    humidity: data.current.humidity,
    rainProbability: data.current.precip_mm > 0 ? 100 : (data.current.chance_of_rain ?? 0),
    windSpeedKph: data.current.wind_kph,
    uvIndex: data.current.uv,
    airQualityIndex: data.current.air_quality?.["us-epa-index"] ?? null,
  };
}
