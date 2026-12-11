import { View, Text } from "react-native";

import type { WeatherData } from "../types/weather";
import styles from "../styles";

type WeatherInfoProps = {
  weather: WeatherData;
};

export default function WeatherInfo({ weather }: WeatherInfoProps) {
  return (
    <View style={styles.weatherCard}>
      <Text> Helsinki</Text>
      <Text style={styles.temperature}>
        {Math.round(weather.temperature_2m)} °C
      </Text>
      <Text>
        Feels like {Math.round(weather.apparent_temperature)} °C
      </Text>
    </View>
  );
}
