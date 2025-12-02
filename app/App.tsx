import React, { useState } from "react";
import { ScrollView, ActivityIndicator, Text, RefreshControl  } from "react-native";
import { useWeather } from "./hooks/useWeather";
import { globalStyles } from "./styles/globalStyles";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

export default function App() {
  const {
    weather,
    loading,
    searchLoading,
    refreshing,
    onRefresh,
    searchCityWeather,
  } = useWeather();

  const [city, setCity] = useState("");

  if (loading) {
    return (
      <ScrollView contentContainerStyle={globalStyles.center}>
        <ActivityIndicator size="large" color="#fff" />
        <Text style={{ color: "#fff", marginTop: 10 }}>Loading weather...</Text>
      </ScrollView>
    );
  }

  return (
    <ScrollView
  contentContainerStyle={globalStyles.screen}
  refreshControl={
    <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      tintColor="#ffffffff"
      colors={["#567fd6ff"]}
    />
  }
>

      <SearchBar
        city={city}
        setCity={setCity}
        search={() => searchCityWeather(city)}
        loading={searchLoading}
      />

      {weather && <WeatherCard weather={weather} />}
    </ScrollView>
  );
}
