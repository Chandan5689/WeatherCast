import { motion } from "framer-motion";
import { Activity, Droplets, Eye, Gauge, Sun as SunIcon, Wind } from "lucide-react";

void motion;

export function DataInsights({ weather, isDark }) {
  const titleText = isDark ? "text-white/90" : "text-slate-900";
  const panelShell = isDark
    ? "border-white/18 bg-slate-950/28 shadow-lg shadow-slate-950/20"
    : "border-white/70 bg-white/78 shadow-lg shadow-sky-200/25";
  const labelText = isDark ? "text-white/60" : "text-slate-500";
  const valueText = isDark ? "text-white" : "text-slate-900";
  const mutedValueText = isDark ? "text-white/60" : "text-slate-600";
  const getAirQualityColor = (aqi) => {
    if (aqi <= 50) return "from-green-400 to-green-500";
    if (aqi <= 100) return "from-yellow-400 to-yellow-500";
    if (aqi <= 150) return "from-orange-400 to-orange-500";
    return "from-red-400 to-red-500";
  };

  const getAirQualityLabel = (aqi) => {
    if (aqi <= 50) return "Good";
    if (aqi <= 100) return "Moderate";
    if (aqi <= 150) return "Unhealthy for Sensitive";
    return "Unhealthy";
  };

  return (
    <div className="space-y-6 px-4 py-8 sm:px-6 lg:px-12">
      <motion.h2
        className={`text-lg font-light md:text-xl ${titleText}`}
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        Weather Details
      </motion.h2>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        <motion.div
          className={`rounded-3xl p-5 backdrop-blur-xl ${panelShell}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          whileHover={{ scale: 1.02 }}
        >
          <Droplets className="mb-3 text-blue-300" size={24} />
          <p className={`mb-1 text-sm ${labelText}`}>Humidity</p>
          <p className={`text-3xl font-light ${valueText}`}>{weather.humidity}%</p>
        </motion.div>

        <motion.div
          className={`rounded-3xl p-5 backdrop-blur-xl ${panelShell}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          whileHover={{ scale: 1.02 }}
        >
          <Wind className="mb-3 text-cyan-300" size={24} />
          <p className={`mb-1 text-sm ${labelText}`}>Wind Speed</p>
          <p className={`text-3xl font-light ${valueText}`}>{weather.windSpeed}</p>
          <p className={`mt-1 text-xs ${mutedValueText}`}>mph {weather.windDirection}</p>
        </motion.div>

        <motion.div
          className={`rounded-3xl p-5 backdrop-blur-xl ${panelShell}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          whileHover={{ scale: 1.02 }}
        >
          <Gauge className="mb-3 text-purple-300" size={24} />
          <p className={`mb-1 text-sm ${labelText}`}>Pressure</p>
          <p className={`text-3xl font-light ${valueText}`}>{weather.pressure}</p>
          <p className={`mt-1 text-xs ${mutedValueText}`}>hPa</p>
        </motion.div>

        <motion.div
          className={`rounded-3xl p-5 backdrop-blur-xl ${panelShell}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.02 }}
        >
          <Eye className="mb-3 text-indigo-300" size={24} />
          <p className={`mb-1 text-sm ${labelText}`}>Visibility</p>
          <p className={`text-3xl font-light ${valueText}`}>{weather.visibility}</p>
          <p className={`mt-1 text-xs ${mutedValueText}`}>miles</p>
        </motion.div>

        <motion.div
          className={`rounded-3xl p-5 backdrop-blur-xl ${panelShell}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          whileHover={{ scale: 1.02 }}
        >
          <SunIcon className="mb-3 text-yellow-300" size={24} />
          <p className={`mb-1 text-sm ${labelText}`}>UV Index</p>
          <p className={`text-3xl font-light ${valueText}`}>{weather.uvIndex}</p>
          <p className={`mt-1 text-xs ${mutedValueText}`}>Moderate</p>
        </motion.div>

        <motion.div
          className={`col-span-2 rounded-3xl p-5 backdrop-blur-xl md:col-span-1 ${panelShell}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.02 }}
        >
          <Activity className="mb-3 text-green-300" size={24} />
          <p className={`mb-1 text-sm ${labelText}`}>Air Quality</p>
          <p className={`text-3xl font-light ${valueText}`}>{weather.airQuality}</p>
          <div className="mt-3">
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className={`h-full rounded-full bg-gradient-to-r ${getAirQualityColor(weather.airQuality)}`}
                initial={{ width: 0 }}
                whileInView={{ width: `${Math.min(100, (weather.airQuality / 200) * 100)}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.35 }}
              />
            </div>
            <p className={`mt-2 text-xs ${labelText}`}>{getAirQualityLabel(weather.airQuality)}</p>
          </div>
        </motion.div>
      </div>

      <motion.div
        className={`rounded-3xl p-5 backdrop-blur-xl md:p-6 ${panelShell}`}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.35 }}
      >
        <div className="flex items-center justify-around">
          <div className="text-center">
            <SunIcon className="mx-auto mb-2 text-orange-300" size={32} />
            <p className={`mb-1 text-sm ${labelText}`}>Sunrise</p>
            <p className={`text-xl font-light ${valueText}`}>{weather.sunrise}</p>
          </div>
          <div className="h-16 w-px bg-white/20" />
          <div className="text-center">
            <SunIcon className="mx-auto mb-2 text-orange-400" size={32} />
            <p className={`mb-1 text-sm ${labelText}`}>Sunset</p>
            <p className={`text-xl font-light ${valueText}`}>{weather.sunset}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
