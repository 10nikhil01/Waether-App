import { useState, useEffect } from "react";
import * as Location from "expo-location";
import { fetchWeatherByCity, fetchWeatherByCoords } from "../services/weatherService";

export const useWeather = () => {
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Load GPS weather
  const loadWeather = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        alert("Location permission denied");
        setLoading(false);
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = loc.coords;

      const data = await fetchWeatherByCoords(latitude, longitude);
      setWeather(data);
      setLoading(false);
    } catch (err) {
      alert("Error fetching location weather");
      setLoading(false);
    }
  };

  // Search weather
  const searchCityWeather = async (city: string) => {
    if (!city.trim()) return alert("Enter a city name");

    try {
      setSearchLoading(true);
      const data = await fetchWeatherByCity(city);

      if (data.cod === "404") {
        alert("City not found");
        setSearchLoading(false);
        return;
      }

      setWeather(data);
      setSearchLoading(false);
    } catch (err) {
      alert("Error searching city");
      setSearchLoading(false);
    }
  };

  // Pull to refresh
  const onRefresh = async () => {
    setRefreshing(true);
    await loadWeather();
    setRefreshing(false);
  };

  useEffect(() => {
    loadWeather();
  }, []);

  return {
    weather,
    loading,
    searchLoading,
    refreshing,
    loadWeather,
    searchCityWeather,
    onRefresh,
  };
};
