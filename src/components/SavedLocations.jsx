import { motion } from "framer-motion";
import { Cloud, CloudRain, MapPin, Sun } from "lucide-react";

void motion;

export function SavedLocations({ locations, onLocationSelect, isCelsius, isDark }) {
  const unitLabel = isCelsius ? "C" : "F";
  const titleText = isDark ? "text-white/65" : "text-slate-700";
  const cardShell = isDark
    ? "border-white/18 bg-slate-950/28 shadow-lg shadow-slate-950/20"
    : "border-white/70 bg-white/78 shadow-lg shadow-sky-200/25";
  const primaryText = isDark ? "text-white/92" : "text-slate-900";
  const secondaryText = isDark ? "text-white/62" : "text-slate-600";
  const valueText = isDark ? "text-white/82" : "text-slate-800";
  

  const getWeatherIcon = (condition) => {
    const iconProps = { size: 20, strokeWidth: 1.5 };

    switch (condition) {
      case "sunny":
        return <Sun {...iconProps} className="text-yellow-300" />;
      case "partly-cloudy":
        return <Cloud {...iconProps} className="text-white/90" />;
      case "cloudy":
        return <Cloud {...iconProps} className="text-white/80" />;
      case "rainy":
        return <CloudRain {...iconProps} className="text-blue-200" />;
      default:
        return <Sun {...iconProps} className="text-yellow-300" />;
    }
  };

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-12">
      <motion.h3
        className={`mb-4 flex items-center gap-2 text-sm ${titleText}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <MapPin size={16} />
        Current & Nearby
      </motion.h3>

      <div className="-mx-4 overflow-x-auto pb-4 pl-4 pr-4 sm:mx-0 sm:px-0">
        <div className="flex min-w-max gap-3">
          {locations.map((location, index) => (
            <motion.button
              key={`${location.name}-${location.lat ?? "na"}-${location.lon ?? "na"}`}
              onClick={() => onLocationSelect(location)}
              className={`flex min-w-[140px] cursor-pointer items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left backdrop-blur-xl transition-colors ${cardShell}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="flex-1">
                <p className={`text-sm font-light ${primaryText}`}>{location.name}</p>
                <p className={`text-xs ${secondaryText}`}>{location.isCurrent ? "Current Location" : location.country}</p>
              </div>

              <div className="flex items-center gap-2">
                <p className={`text-sm ${valueText}`}>{location.temp}°{unitLabel}</p>
                {getWeatherIcon(location.condition)}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
