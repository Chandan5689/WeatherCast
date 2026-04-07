import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Cloud, CloudLightning, CloudRain, CloudSnow, Sun } from "lucide-react";
import { useState } from "react";

void motion;

export function WeeklyForecast({ forecast, isCelsius, isDark }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const unitLabel = isCelsius ? "C" : "F";
  const titleText = isDark ? "text-white/90" : "text-slate-900";
  const panelShell = isDark
    ? "border-white/18 bg-slate-950/28 shadow-lg shadow-slate-950/20"
    : "border-white/65 bg-white/76 shadow-lg shadow-sky-200/25";
  const rowText = isDark ? "text-white/92" : "text-slate-900";
  const mutedText = isDark ? "text-white/55" : "text-slate-500";
  const controlText = isDark ? "text-white/72 hover:text-white" : "text-slate-600 hover:text-slate-900";

  const getWeatherIcon = (condition, size = 24) => {
    const iconProps = { size, strokeWidth: 1.5 };

    switch (condition) {
      case "sunny":
        return <Sun {...iconProps} className={isDark ? "text-yellow-400" : "text-yellow-600"} />;
      case "partly-cloudy":
        return <Cloud {...iconProps} className={isDark ? "text-white/90" : "text-slate-500"} />;
      case "cloudy":
        return <Cloud {...iconProps} className={isDark ? "text-white/80" : "text-slate-700"} />;
      case "rainy":
        return <CloudRain {...iconProps} className={isDark ? "text-blue-600" : "text-blue-500"} />;
      case "stormy":
        return <CloudLightning {...iconProps} className={isDark ? "text-purple-300" : "text-purple-200"} />;
      case "snowy":
        return <CloudSnow {...iconProps} className={isDark ? "text-blue-100" : "text-blue-200"} />;
      default:
        return <Sun {...iconProps} className={isDark ? "text-yellow-400" : "text-yellow-600"} />;
    }
  };

  const displayedForecast = isExpanded ? forecast : forecast.slice(0, 3);

  return (
    <div className="px-4 py-8 sm:px-6 lg:px-12">
      <div className={`rounded-3xl p-5 backdrop-blur-xl md:p-8 ${panelShell}`}>
        <div className="mb-6 flex items-center justify-between">
          <motion.h2
            className={`text-lg font-light md:text-xl ${titleText}`}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            7-Day Forecast
          </motion.h2>

          <motion.button
            onClick={() => setIsExpanded((prev) => !prev)}
            className={`flex items-center gap-2 text-sm transition-colors ${controlText}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>{isExpanded ? "Show Less" : "Show All"}</span>
            <motion.span animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.3 }}>
              <ChevronDown size={16} />
            </motion.span>
          </motion.button>
        </div>

        <AnimatePresence>
          <div className="space-y-3">
            {displayedForecast.map((day, index) => (
              <motion.div
                key={day.date}
                className="group flex items-center justify-between rounded-2xl px-3 py-3 transition-colors hover:bg-white/5 sm:px-4"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ x: 4 }}
              >
                <div className="min-w-[72px] flex-1">
                  <p className={`font-light ${rowText}`}>{day.day}</p>
                  <p className={`text-xs ${mutedText}`}>{day.date}</p>
                </div>

                <div className="flex flex-1 justify-center">{getWeatherIcon(day.condition)}</div>

                <div className="hidden flex-1 justify-center sm:flex">
                  {day.precipitation > 0 ? (
                    <span className={`text-sm ${isDark ? "text-blue-200/75" : "text-sky-700"}`}>{day.precipitation}%</span>
                  ) : (
                    <span className={`text-sm ${isDark ? "text-white/25" : "text-slate-400"}`}>-</span>
                  )}
                </div>

                <div className="flex flex-1 items-center justify-end gap-3">
                  <span className={`font-light ${rowText}`}>{Math.round(day.high)}°{unitLabel}</span>
                  <span className={`font-light ${isDark ? "text-white/45" : "text-slate-500"}`}>{Math.round(day.low)}°{unitLabel}</span>
                </div>

                <div className="ml-4 hidden flex-1 md:block">
                  <div className={`h-1.5 overflow-hidden rounded-full ${isDark ? "bg-white/10" : "bg-slate-200"}`}>
                    <motion.div
                      className={`h-full rounded-full bg-gradient-to-r ${isDark ? "from-blue-400 to-orange-400" : "from-sky-500 to-amber-500"}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.min(100, ((day.high - day.low) / 30) * 100)}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.8 }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      </div>
    </div>
  );
}
