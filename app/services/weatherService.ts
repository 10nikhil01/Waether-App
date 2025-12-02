const API_KEY = "3e13c251fdfe064ed1e4ededa3a2e595";

export const fetchWeatherByCoords = async (lat: number, lon: number) => {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
  const res = await fetch(url);
  return await res.json();
};

export const fetchWeatherByCity = async (city: string) => {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
  const res = await fetch(url);
  return await res.json();
};
