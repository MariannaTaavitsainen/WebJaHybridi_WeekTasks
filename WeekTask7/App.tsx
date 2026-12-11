import { useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { Pressable, Text, TextInput, View } from "react-native";

import WeatherInfo from "./components/weatherInfo";
import { getWeatherData } from "./services/weatherService";
import styles from "./styles";
import type { WeatherData } from "./types/weather";

export default function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [guess, setGuess] = useState("");
  const [result, setResult] = useState("");

  function checkGuess() {
    if (!weatherData || guess === "") {
      return;
    }

    const guessedTemperature = Number(guess);

    if (Number.isNaN(guessedTemperature)) {
      setResult("Please enter a number.");
      return;
    }

    const difference = Math.abs(
      guessedTemperature - weatherData.temperature_2m
    );

    if (difference === 0) {
      setResult(`Perfect! You guessed exactly right.`);
    } else if (difference <= 3) {
      setResult(`Great guess! Only ${difference.toFixed(0)} °C off.`);
    } else if (difference <= 5) {
      setResult(`Not bad! You were ${difference.toFixed(0)} °C off."`);
    } else if (difference <= 15) {
      setResult(`Quite far. The difference was ${difference.toFixed(0)} °C.`);
    } else {
      setResult(
        "Hey dude, do you have any clue about Finnish weather circumstances? "
      );
    }

  }

  useEffect(() => {
    async function fetchWeather() {
      try {
        const data = await getWeatherData(60.17, 24.94);
        setWeatherData(data);
      } catch (error) {
        console.error("Weather fetch failed:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Guess the weather temperature in Helsinki
      </Text>

      {loading && <Text>Loading...</Text>}

      {weatherData && (
        <>
          <TextInput
            keyboardType="numeric"
            onChangeText={setGuess}
            placeholder="Enter your guess in °C"
            style={styles.input}
            value={guess}
          />
          <Pressable style={styles.button} onPress={checkGuess}>
            <Text style={styles.buttonText}>Check guess</Text>
          </Pressable>

          {result !== "" && (
            <>
              <Text>{result}</Text>
              <WeatherInfo weather={weatherData} />
            </>
          )}
        </>
      )}

      <StatusBar style="auto" />
    </View>
  );
}
