import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  Moon,
  Sun,
} from "lucide-react";
import { useMemo, useRef } from "react";

void motion;

export function HourlyForecast({ forecast, isCelsius, isDark }) {
  const scrollRef = useRef(null);
  const unitLabel = isCelsius ? "C" : "F";
  const titleText = isDark ? "text-white/90" : "text-slate-900";
  const cardShell = isDark
    ? "border-white/18 bg-slate-950/28 text-white shadow-lg shadow-slate-950/20"
    : "border-white/65 bg-white/76 text-slate-900 shadow-lg shadow-sky-200/25";
  const timeText = isDark ? "text-white/72" : "text-slate-600";

  const displayForecast = useMemo(() => {
    const start = new Date();
    start.setMinutes(0, 0, 0);

    return forecast.map((hour, index) => {
      const slotDate = new Date(start.getTime() + index * 60 * 60 * 1000);
      const prevSlotDate = index > 0 ? new Date(start.getTime() + (index - 1) * 60 * 60 * 1000) : null;

      const hours = slotDate.getHours();
      const suffix = hours >= 12 ? "PM" : "AM";
      const twelveHour = hours % 12 || 12;

      const showDayChip = Boolean(prevSlotDate) && slotDate.getDate() !== prevSlotDate.getDate();
      const dayChip = slotDate.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });

      return {
        ...hour,
        displayTime: index === 0 ? "Now" : `${twelveHour} ${suffix}`,
        showDayChip,
        dayChip,
      };
    });
  }, [forecast]);

  const getWeatherIcon = (condition) => {
    const iconProps = { size: 28, strokeWidth: 1.5 };

    switch (condition) {
      case "sunny":
        return <Sun {...iconProps} className={isDark ? "text-yellow-400" : "text-yellow-600"} />;
      case "partly-cloudy":
        return <Cloud {...iconProps} className={isDark ? "text-white/90" : "text-slate-500"} />;
      case "cloudy":
        return <Cloud {...iconProps} className={isDark ? "text-white/80" : "text-slate-700"}/>;
      case "rainy":
        return <CloudRain {...iconProps} className={isDark ? "text-blue-600" : "text-blue-500"} />;
      case "stormy":
        return <CloudLightning {...iconProps} className={isDark ? "text-purple-300" : "text-purple-200"} />;
      case "snowy":
        return <CloudSnow {...iconProps} className={isDark ? "text-blue-100" : "text-blue-200"} />;
      case "foggy":
        return <CloudFog {...iconProps} className={isDark ? "text-white/50" : "text-gray-300"} />;
      case "clear-night":
        return <Moon {...iconProps} className={isDark ? "text-white-100" : "text-gray-300"} />;
      default:
        return <Sun {...iconProps} className={isDark ? "text-yellow-400" : "text-yellow-600"} />;
    }
  };

  const scrollByStep = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: direction * 280, behavior: "smooth" });
  };

  const handleWheelScroll = (event) => {
    if (!scrollRef.current) return;
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

    event.preventDefault();
    scrollRef.current.scrollBy({ left: event.deltaY, behavior: "auto" });
  };

  return (
    <div className="px-4 py-8 sm:px-6 lg:px-12">
      <motion.h2
        className={`mb-6 text-lg font-light md:text-xl ${titleText}`}
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        Hourly Forecast
      </motion.h2>

      <div className="relative">
        <button
          type="button"
          onClick={() => scrollByStep(-1)}
          aria-label="Scroll hourly forecast left"
          className={`absolute left-0 top-1/2 z-20 -translate-y-1/2 rounded-full border p-2 backdrop-blur-xl transition-colors ${isDark ? "border-white/20 bg-slate-950/55 text-white/90 hover:bg-slate-900/75" : "border-slate-300/70 bg-white/85 text-slate-700 hover:bg-white"}`}
        >
          <ChevronLeft size={18} />
        </button>

        <div
          ref={scrollRef}
          onWheel={handleWheelScroll}
          className="scrollbar-hidden -mx-4 overflow-x-auto pb-4 pl-4 pr-4 sm:mx-0 sm:px-0"
        >
          <div className="flex min-w-max gap-3 sm:gap-4">
          {displayForecast.map((hour, index) => (
            <motion.div
              key={hour.id ?? `${hour.time}-${index}`}
              className={`group relative flex min-w-[96px] cursor-pointer flex-col items-center gap-3 rounded-3xl p-4 backdrop-blur-xl sm:min-w-[104px] sm:p-5 ${cardShell}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
            >
              {hour.showDayChip && (
                <span
                  className={`relative z-10 rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wide ${isDark ? "border-white/25 bg-white/10 text-white/85" : "border-slate-300/80 bg-white/85 text-slate-700"}`}
                >
                  {hour.dayChip}
                </span>
              )}
              <p className={`relative z-10 text-sm font-light ${timeText}`}>{hour.displayTime}</p>
              <div className="relative z-10 my-1">{getWeatherIcon(hour.condition)}</div>
              <p className={`relative z-10 text-xl font-light ${isDark ? "text-white" : "text-slate-900"}`}>{Math.round(hour.temperature)}°{unitLabel}</p>

              {hour.precipitation > 0 && (
                <p className={`relative z-10 text-xs ${isDark ? "text-blue-200/70" : "text-sky-700"}`}>{hour.precipitation}%</p>
              )}
            </motion.div>
          ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => scrollByStep(1)}
          aria-label="Scroll hourly forecast right"
          className={`absolute right-0 top-1/2 z-20 -translate-y-1/2 rounded-full border p-2 backdrop-blur-xl transition-colors ${isDark ? "border-white/20 bg-slate-950/55 text-white/90 hover:bg-slate-900/75" : "border-slate-300/70 bg-white/85 text-slate-700 hover:bg-white"}`}
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
