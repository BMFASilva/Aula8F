import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Keyboard,
  Image,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import { getWeatherByCity } from "../../scripts/weatherApi";
import { getCityImage } from "../../scripts/imageApi";
import attractions from "../../assets/attractions.json";

export default function HomeScreen() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [cityImage, setCityImage] = useState<string | null>(null);

  async function handleSearch() {
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    setWeather(null);
    setCityImage(null);
    Keyboard.dismiss();

    try {
      const data = await getWeatherByCity(city);
      setWeather(data);

      // depois de obter a cidade, procura imagem
      const imageUrl = await getCityImage(city);
      setCityImage(imageUrl);
    } catch (err) {
      setError("Cidade não encontrada.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Previsão do Tempo</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite o nome da cidade..."
          value={city}
          onChangeText={setCity}
          onSubmitEditing={handleSearch}
        />
        <TouchableOpacity style={styles.button} onPress={handleSearch}>
          <Text style={styles.buttonText}>Buscar</Text>
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 20 }} />}

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {weather && (
        <View style={styles.infoContainer}>
          <Text style={styles.cityName}>{weather.name}</Text>
          <Text style={styles.temp}>{Math.round(weather.main.temp)}°C</Text>
          <Text style={styles.desc}>{weather.weather[0].description}</Text>

          <MapView
            style={styles.map}
            initialRegion={{
              latitude: weather.coord.lat,
              longitude: weather.coord.lon,
              latitudeDelta: 0.1,
              longitudeDelta: 0.1,
            }}
          >
            <Marker
              coordinate={{
                latitude: weather.coord.lat,
                longitude: weather.coord.lon,
              }}
              title={weather.name}
              description={weather.weather[0].description}
              pinColor="blue"
            />

            {weather.name.toLowerCase() === "porto" &&
              attractions.map((point, index) => (
                <Marker
                  key={index}
                  coordinate={{
                    latitude: point.latitude,
                    longitude: point.longitude,
                  }}
                  title={point.name}
                  description={point.description}
                  pinColor="red"
                />
              ))}
          </MapView>

          {/* Imagem da cidade */}
          {cityImage && (
            <Image
              source={{ uri: cityImage }}
              style={styles.cityImage}
              resizeMode="cover"
            />
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef6f9",
    alignItems: "center",
    paddingTop: 60,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
  },
  input: {
    flex: 1,
    backgroundColor: "white",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  button: {
    marginLeft: 10,
    backgroundColor: "#007AFF",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
  },
  infoContainer: {
    marginTop: 20,
    alignItems: "center",
    width: "100%",
  },
  cityName: {
    fontSize: 24,
    fontWeight: "600",
  },
  temp: {
    fontSize: 48,
    fontWeight: "bold",
    marginVertical: 10,
  },
  desc: {
    fontSize: 20,
    textTransform: "capitalize",
    marginBottom: 10,
  },
  map: {
    width: "90%",
    height: 300,
    borderRadius: 15,
  },
  cityImage: {
    marginTop: 15,
    width: "90%",
    height: 200,
    borderRadius: 15,
  },
  error: {
    color: "red",
    marginTop: 10,
  },
});
