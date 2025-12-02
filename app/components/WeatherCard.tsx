import { View, Text, StyleSheet } from "react-native";
import { formatUnixTime } from "../utils/formatTime";
import DetailRow from "./DetailRow";

export default function WeatherCard({ weather }: any) {
  return (
    <View style={styles.card}>
      <Text style={styles.city}>
        {weather.name}, {weather.sys.country}
      </Text>

      <Text style={styles.temp}>{Math.round(weather.main.temp)}°C</Text>
      <Text style={styles.description}>{weather.weather[0].description}</Text>

      <View style={styles.details}>
        <DetailRow label="Feels Like" value={`${weather.main.feels_like}°C`} />
        <DetailRow label="Min Temp" value={`${weather.main.temp_min}°C`} />
        <DetailRow label="Max Temp" value={`${weather.main.temp_max}°C`} />
        <DetailRow label="Humidity" value={`${weather.main.humidity}%`} />
        <DetailRow label="Pressure" value={`${weather.main.pressure} hPa`} />
        <DetailRow label="Sea Level" value={`${weather.main.sea_level ?? "N/A"}`} />
        <DetailRow label="Ground Level" value={`${weather.main.grnd_level ?? "N/A"}`} />
        <DetailRow label="Wind Speed" value={`${weather.wind.speed} m/s`} />
        <DetailRow label="Wind Direction" value={`${weather.wind.deg}°`} />
        <DetailRow label="Cloudiness" value={`${weather.clouds.all}%`} />
        <DetailRow label="Visibility" value={`${weather.visibility / 1000} km`} />
        <DetailRow label="Sunrise" value={formatUnixTime(weather.sys.sunrise)} />
        <DetailRow label="Sunset" value={formatUnixTime(weather.sys.sunset)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "90%",
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
  },
  city: { fontSize: 28, color: "#fff", fontWeight: "700" },
  temp: { fontSize: 70, color: "#fff", fontWeight: "200", marginVertical: 10 },
  description: { fontSize: 20, color: "#fff", textTransform: "capitalize" },
  details: { width: "100%", marginTop: 20 },
});
