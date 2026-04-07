import { motion } from "framer-motion";
import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  Moon,
  Sun,
} from "lucide-react";

void motion;

export function HeroSection({ weather, currentTime, isCelsius, isDark }) {
  const unitLabel = isCelsius ? "C" : "F";
  const mainText = isDark ? "text-white" : "text-slate-900";
  const mutedText = isDark ? "text-white/65" : "text-slate-600";
  const secondaryText = isDark ? "text-white/82" : "text-slate-700";
  const labelText = isDark ? "text-white/55" : "text-slate-500";

  const getWeatherIcon = () => {
    const iconProps = { size: 120, strokeWidth: 1.5 };

    switch (weather.condition) {
      case "sunny":
        return <Sun {...iconProps} className="text-yellow-300" />;
      case "partly-cloudy":
        return <Cloud {...iconProps} className="text-white/90" />;
      case "cloudy":
        return <Cloud {...iconProps} className="text-white/80" />;
      case "rainy":
        return <CloudRain {...iconProps} className="text-blue-200" />;
      case "stormy":
        return <CloudLightning {...iconProps} className="text-purple-300" />;
      case "snowy":
        return <CloudSnow {...iconProps} className="text-blue-100" />;
      case "foggy":
        return <CloudFog {...iconProps} className="text-gray-300" />;
      case "clear-night":
        return <Moon {...iconProps} className="text-yellow-100" />;
      default:
        return <Sun {...iconProps} className="text-yellow-300" />;
    }
  };

  return (
    <motion.div
      className="relative px-4 pb-10 pt-5 sm:px-6 md:pb-12 lg:px-12"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="mb-8 text-center">
        <motion.h1
          className={`mb-2 text-3xl font-light md:text-4xl ${mainText}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {weather.location}
        </motion.h1>
        <motion.p
          className={`text-sm ${mutedText}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {currentTime} · {weather.country}
        </motion.p>
      </div>

      <div className="mb-8 flex flex-col items-center justify-center">
        <motion.div
          className="mb-6"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {getWeatherIcon()}
        </motion.div>

        <motion.div
          className="mb-4 text-center"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
        >
          <div className="flex items-start justify-center">
            <span className={`text-8xl font-extralight md:text-9xl ${mainText}`}>
              {Math.round(weather.temperature)}
            </span>
            <span className={`mt-4 text-4xl font-light md:text-5xl ${secondaryText}`}>°{unitLabel}</span>
          </div>
        </motion.div>

        <motion.p
          className={`mb-2 text-xl font-light md:text-2xl ${secondaryText}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {weather.description}
        </motion.p>

        <motion.p
          className={`text-sm ${mutedText}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Feels like {Math.round(weather.feelsLike)}°{unitLabel}
        </motion.p>
      </div>

      <motion.div
        className={`grid grid-cols-3 gap-4 sm:mx-auto sm:max-w-md ${isDark ? "" : "rounded-3xl bg-white/35 p-4 shadow-lg shadow-sky-200/25 backdrop-blur-md"}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <div className="text-center">
          <p className={`mb-1 text-xs md:text-sm ${labelText}`}>Humidity</p>
          <p className={`text-lg font-light md:text-xl ${mainText}`}>{weather.humidity}%</p>
        </div>
        <div className="text-center">
          <p className={`mb-1 text-xs md:text-sm ${labelText}`}>Wind</p>
          <p className={`text-lg font-light md:text-xl ${mainText}`}>{weather.windSpeed} mph</p>
        </div>
        <div className="text-center">
          <p className={`mb-1 text-xs md:text-sm ${labelText}`}>UV Index</p>
          <p className={`text-lg font-light md:text-xl ${mainText}`}>{weather.uvIndex}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
