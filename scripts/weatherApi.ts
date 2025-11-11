import axios from "axios";

const API_KEY = "0ebb6a1786ee37a78a487162846b7356";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export async function getWeatherByCity(city: string) {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: city,
        appid: API_KEY,
        units: "metric",
        lang: "pt",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Erro ao obter o tempo:", error);
    throw error;
  }
}
