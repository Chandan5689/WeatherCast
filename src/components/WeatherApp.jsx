import { AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { DataInsights } from "./DataInsights";
import { HeroSection } from "./HeroSection";
import { HourlyForecast } from "./HourlyForecast";
import { LoadingScreen } from "./LoadingScreen";
import { SavedLocations } from "./SavedLocations";
import { SearchBar } from "./SearchBar";
import { SettingsToggle } from "./SettingsToggle";
import { WeatherAnimations } from "./WeatherAnimations";
import { WeatherBackground } from "./WeatherBackground";
import { WeeklyForecast } from "./WeeklyForecast";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const WEATHER_API_BASE = "https://api.openweathermap.org/data/2.5";
const SAVED_LOCATIONS_KEY = "weather-app-saved-locations";
const MAX_SAVED_LOCATIONS = 3;
const DEFAULT_LOCATION_QUERY = { cityName: "Kathmandu" };

const initialWeather = {
  location: "--",
  country: "--",
  temperature: 0,
  feelsLike: 0,
  description: "Loading",
  condition: "partly-cloudy",
  humidity: 0,
  windSpeed: 0,
  windDirection: "--",
  pressure: 0,
  visibility: 0,
  uvIndex: 0,
  airQuality: 0,
  sunrise: "--",
  sunset: "--",
};

const mapCondition = (main, iconCode) => {
  const normalized = (main || "").toLowerCase();
  const isNight = iconCode?.includes("n");

  if (normalized === "clear" && isNight) return "clear-night";
  if (normalized === "clear") return "sunny";
  if (normalized.includes("thunder")) return "stormy";
  if (normalized.includes("drizzle") || normalized.includes("rain")) return "rainy";
  if (normalized.includes("snow")) return "snowy";
  if (normalized.includes("mist") || normalized.includes("fog") || normalized.includes("haze")) return "foggy";
  if (normalized.includes("cloud")) return "partly-cloudy";

  return "partly-cloudy";
};

const getWindDirection = (degrees) => {
  if (typeof degrees !== "number") return "--";

  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const normalized = ((degrees % 360) + 360) % 360;
  const index = Math.round(normalized / 45) % 8;

  return directions[index];
};

const formatLocalTime = (unixSeconds, timezoneOffset) => {
  if (!unixSeconds) return "--";

  const localDate = new Date((unixSeconds + timezoneOffset) * 1000);
  const hours = localDate.getUTCHours();
  const minutes = localDate.getUTCMinutes();
  const suffix = hours >= 12 ? "PM" : "AM";
  const twelveHour = hours % 12 || 12;
  const minuteString = String(minutes).padStart(2, "0");

  return `${twelveHour}:${minuteString} ${suffix}`;
};

const shortTimeFromUnix = (unixSeconds, timezoneOffset) => {
  const localDate = new Date((unixSeconds + timezoneOffset) * 1000);
  const hours = localDate.getUTCHours();
  const suffix = hours >= 12 ? "PM" : "AM";
  const twelveHour = hours % 12 || 12;

  return `${twelveHour} ${suffix}`;
};

const dayLabelFromUnix = (unixSeconds, timezoneOffset) => {
  const localDate = new Date((unixSeconds + timezoneOffset) * 1000);
  return localDate.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
};

const dayDateFromUnix = (unixSeconds, timezoneOffset) => {
  const localDate = new Date((unixSeconds + timezoneOffset) * 1000);
  return localDate.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
};

const dayChipFromUnix = (unixSeconds, timezoneOffset) => {
  const localDate = new Date((unixSeconds + timezoneOffset) * 1000);
  return localDate.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
};

const mapAirQuality = (aqiValue) => {
  if (!aqiValue) return 0;
  return aqiValue * 20;
};


function WeatherApp() {
  const [isDark, setIsDark] = useState(false);
  const [isCelsius, setIsCelsius] = useState(true);
  const [currentTime, setCurrentTime] = useState("");
  const [weather, setWeather] = useState(initialWeather);
  const [hourlyForecast, setHourlyForecast] = useState([]);
  const [dailyForecast, setDailyForecast] = useState([]);
  const [savedLocations, setSavedLocations] = useState([]);
  const [hasInitializedLocation, setHasInitializedLocation] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const activeLocationRef = useRef(DEFAULT_LOCATION_QUERY);

  useEffect(() => {
    const storedLocations = window.localStorage.getItem(SAVED_LOCATIONS_KEY);

    if (!storedLocations) return;

    try {
      const parsed = JSON.parse(storedLocations);
      if (Array.isArray(parsed)) {
        setSavedLocations(parsed);
      }
    } catch {
      setSavedLocations([]);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(SAVED_LOCATIONS_KEY, JSON.stringify(savedLocations));
  }, [savedLocations]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
      setCurrentTime(timeString);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);

    return () => clearInterval(interval);
  }, []);

  const updateSavedLocationsFromNearby = async (lat, lon, currentEntry, units) => {
    const fallback = [currentEntry].slice(0, MAX_SAVED_LOCATIONS);

    try {
      const nearbyResponse = await fetch(
        `${WEATHER_API_BASE}/find?lat=${lat}&lon=${lon}&cnt=10&units=${units}&appid=${API_KEY}`
      );

      if (!nearbyResponse.ok) {
        setSavedLocations(fallback);
        return;
      }

      const nearbyData = await nearbyResponse.json();
      const nearby = (nearbyData.list || [])
        .filter((item) => item?.name)
        .filter((item) => item.name.toLowerCase() !== currentEntry.name.toLowerCase())
        .slice(0, MAX_SAVED_LOCATIONS - 1)
        .map((item) => ({
          name: item.name,
          country: item.sys?.country || "--",
          temp: Math.round(item.main?.temp ?? 0),
          condition: mapCondition(item.weather?.[0]?.main, item.weather?.[0]?.icon),
          lat: item.coord?.lat,
          lon: item.coord?.lon,
          isCurrent: false,
        }));

      setSavedLocations([currentEntry, ...nearby].slice(0, MAX_SAVED_LOCATIONS));
    } catch {
      setSavedLocations(fallback);
    }
  };

  const fetchWeatherData = async ({ cityName, lat, lon }) => {
    if (!API_KEY) {
      console.error("Missing VITE_OPENWEATHER_API_KEY in environment variables.");
      return;
    }

    const normalizedCity = cityName?.trim?.() || "";
    if (!normalizedCity && (typeof lat !== "number" || typeof lon !== "number")) return;

    setIsLoading(true);

    try {
      const units = isCelsius ? "metric" : "imperial";
      const weatherUrl = normalizedCity
        ? `${WEATHER_API_BASE}/weather?q=${encodeURIComponent(normalizedCity)}&units=${units}&appid=${API_KEY}`
        : `${WEATHER_API_BASE}/weather?lat=${lat}&lon=${lon}&units=${units}&appid=${API_KEY}`;

      const weatherResponse = await fetch(weatherUrl);

      if (!weatherResponse.ok) {
        throw new Error("Weather request failed");
      }

      const currentData = await weatherResponse.json();
      const currentLat = currentData.coord?.lat;
      const currentLon = currentData.coord?.lon;

      const [forecastResponse, airResponse] = await Promise.all([
        fetch(
          `${WEATHER_API_BASE}/forecast?lat=${currentLat}&lon=${currentLon}&units=${units}&appid=${API_KEY}`
        ),
        fetch(`${WEATHER_API_BASE}/air_pollution?lat=${currentLat}&lon=${currentLon}&appid=${API_KEY}`),
      ]);

      const forecastData = forecastResponse.ok ? await forecastResponse.json() : { list: [] };
      const airData = airResponse.ok ? await airResponse.json() : { list: [] };

      const currentCondition = mapCondition(currentData.weather?.[0]?.main, currentData.weather?.[0]?.icon);
      const timezoneOffset = currentData.timezone || 0;
      const aqiValue = airData.list?.[0]?.main?.aqi || 0;
      const cloudCoverage = currentData.clouds?.all ?? 50;

      const mappedWeather = {
        location: currentData.name,
        country: currentData.sys?.country || "--",
        temperature: Math.round(currentData.main?.temp ?? 0),
        feelsLike: Math.round(currentData.main?.feels_like ?? 0),
        description: currentData.weather?.[0]?.description || "--",
        condition: currentCondition,
        humidity: currentData.main?.humidity ?? 0,
        windSpeed: Math.round(currentData.wind?.speed ?? 0),
        windDirection: getWindDirection(currentData.wind?.deg),
        pressure: currentData.main?.pressure ?? 0,
        visibility: Math.round((currentData.visibility || 0) / 1609),
        uvIndex: Math.max(1, Math.min(11, Math.round((100 - cloudCoverage) / 10))),
        airQuality: mapAirQuality(aqiValue),
        sunrise: formatLocalTime(currentData.sys?.sunrise, timezoneOffset),
        sunset: formatLocalTime(currentData.sys?.sunset, timezoneOffset),
      };

      let previousDayKey = "";
      const hourly = (forecastData.list || []).slice(0, 12).map((item, index) => {
        const localDayKey = new Date((item.dt + timezoneOffset) * 1000).toISOString().slice(0, 10);
        const showDayChip = index > 0 && localDayKey !== previousDayKey;
        previousDayKey = localDayKey;

        return {
          id: item.dt,
          time: index === 0 ? "Now" : shortTimeFromUnix(item.dt, timezoneOffset),
          temperature: Math.round(item.main?.temp ?? 0),
          condition: mapCondition(item.weather?.[0]?.main, item.weather?.[0]?.icon),
          precipitation: Math.round((item.pop || 0) * 100),
          showDayChip,
          dayChip: dayChipFromUnix(item.dt, timezoneOffset),
        };
      });

      const groupedByDay = (forecastData.list || []).reduce((groups, item) => {
        const dayKey = new Date((item.dt + timezoneOffset) * 1000).toISOString().slice(0, 10);
        if (!groups[dayKey]) groups[dayKey] = [];
        groups[dayKey].push(item);
        return groups;
      }, {});

      const daily = Object.values(groupedByDay)
        .slice(0, 7)
        .map((items, index) => {
          const temps = items.map((entry) => entry.main?.temp ?? 0);
          const representative = items[Math.floor(items.length / 2)] || items[0];
          const high = Math.max(...temps);
          const low = Math.min(...temps);

          return {
            day: index === 0 ? "Today" : dayLabelFromUnix(representative.dt, timezoneOffset),
            date: dayDateFromUnix(representative.dt, timezoneOffset),
            condition: mapCondition(representative.weather?.[0]?.main, representative.weather?.[0]?.icon),
            high,
            low,
            precipitation: Math.round(((representative.pop || 0) * 100)),
          };
        });

      setWeather(mappedWeather);
      setHourlyForecast(hourly);
      setDailyForecast(daily);

      if (typeof currentLat === "number" && typeof currentLon === "number") {
        activeLocationRef.current = { lat: currentLat, lon: currentLon };
      } else {
        activeLocationRef.current = { cityName: currentData.name };
      }

      const currentEntry = {
        name: currentData.name,
        country: currentData.sys?.country || "--",
        temp: mappedWeather.temperature,
        condition: currentCondition,
        lat: currentLat,
        lon: currentLon,
        isCurrent: true,
      };

      await updateSavedLocationsFromNearby(currentLat, currentLon, currentEntry, units);
    } catch (error) {
      console.error("Failed to fetch live weather data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!hasInitializedLocation) return;

    fetchWeatherData(activeLocationRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCelsius, hasInitializedLocation]);

  useEffect(() => {
    const fallbackToDefault = () => {
      activeLocationRef.current = DEFAULT_LOCATION_QUERY;
      setHasInitializedLocation(true);
    };

    if (!navigator.geolocation) {
      fallbackToDefault();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const preciseLocation = { lat: coords.latitude, lon: coords.longitude };
        activeLocationRef.current = preciseLocation;
        setHasInitializedLocation(true);
      },
      () => {
        fallbackToDefault();
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  }, []);

  const handleSearch = (location) => {
    activeLocationRef.current = { cityName: location };
    fetchWeatherData({ cityName: location });
  };

  const handleLocationSelect = (location) => {
    if (location?.lat && location?.lon) {
      activeLocationRef.current = { lat: location.lat, lon: location.lon };
      fetchWeatherData({ lat: location.lat, lon: location.lon });
      return;
    }

    const fallbackCity = location?.name || "";
    activeLocationRef.current = { cityName: fallbackCity };
    fetchWeatherData({ cityName: fallbackCity });
  };

  return (
    <>
      <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>

      <div className="relative min-h-screen overflow-x-hidden">
        <WeatherBackground condition={weather.condition} isDark={isDark} />
        <WeatherAnimations condition={weather.condition} isDark={isDark} />

        <div className={`pointer-events-none fixed inset-0 z-0 ${isDark ? "bg-slate-950/22" : "bg-white/14"}`} />

        <div className="relative z-10">
          <SearchBar onSearch={handleSearch} isDark={isDark} />
          <HeroSection weather={weather} currentTime={currentTime} isCelsius={isCelsius} isDark={isDark} />
          <HourlyForecast forecast={hourlyForecast} isCelsius={isCelsius} isDark={isDark} />
          <WeeklyForecast forecast={dailyForecast} isCelsius={isCelsius} isDark={isDark} />
          <DataInsights weather={weather} isDark={isDark} />
          <SavedLocations
            locations={savedLocations}
            onLocationSelect={handleLocationSelect}
            isCelsius={isCelsius}
            isDark={isDark}
          />
          <div className="h-24" />
        </div>

        <SettingsToggle
          isDark={isDark}
          onThemeToggle={() => setIsDark((prev) => !prev)}
          isCelsius={isCelsius}
          onUnitToggle={() => setIsCelsius((prev) => !prev)}
        />
      </div>
    </>
  );
}

export default WeatherApp;