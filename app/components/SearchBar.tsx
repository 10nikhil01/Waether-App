import { View, TextInput, Pressable, ActivityIndicator, Text, StyleSheet } from "react-native";

export default function SearchBar({
  city,
  setCity,
  search,
  loading,
}: {
  city: string;
  setCity: (v: string) => void;
  search: () => void;
  loading: boolean;
}) {
  return (
    <View style={styles.searchBox}>
      <TextInput
        placeholder="Search city (e.g., Delhi)"
        placeholderTextColor="#ddd"
        value={city}
        onChangeText={setCity}
        style={styles.input}
      />

      <Pressable style={styles.searchBtn} onPress={search}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.text}>Search</Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  searchBox: {
    width: "90%",
    marginBottom: 20,
    flexDirection: "row",
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.3)",
    padding: 12,
    borderRadius: 12,
    color: "#fff",
  },
  searchBtn: {
    backgroundColor: "rgba(255,255,255,0.4)",
    paddingHorizontal: 20,
    justifyContent: "center",
    borderRadius: 12,
  },
  text: { color: "#fff", fontWeight: "600" },
});
