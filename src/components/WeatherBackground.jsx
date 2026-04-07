import { motion } from "framer-motion";

void motion;

export function WeatherBackground({ condition, isDark }) {
  const getGradient = () => {
    if (isDark) {
      switch (condition) {
        case "sunny":
        case "clear-night":
          return "from-slate-900 via-purple-900 to-slate-900";
        case "partly-cloudy":
          return "from-slate-900 via-blue-900 to-slate-800";
        case "cloudy":
          return "from-gray-900 via-slate-800 to-gray-900";
        case "rainy":
          return "from-slate-900 via-blue-950 to-slate-900";
        case "stormy":
          return "from-slate-950 via-purple-950 to-slate-950";
        case "snowy":
          return "from-slate-800 via-blue-900 to-slate-800";
        case "foggy":
          return "from-gray-800 via-slate-700 to-gray-800";
        default:
          return "from-slate-900 via-blue-900 to-slate-900";
      }
    }

    switch (condition) {
      case "sunny":
        return "from-sky-300 via-sky-200 to-cyan-100";
      case "partly-cloudy":
        return "from-sky-300 via-blue-200 to-slate-100";
      case "cloudy":
        return "from-slate-200 via-sky-100 to-slate-50";
      case "rainy":
        return "from-sky-300 via-blue-200 to-slate-100";
      case "stormy":
        return "from-sky-300 via-indigo-200 to-slate-100";
      case "snowy":
        return "from-blue-100 via-slate-50 to-cyan-100";
      case "foggy":
        return "from-slate-200 via-slate-100 to-slate-50";
      case "clear-night":
        return "from-sky-300 via-indigo-200 to-slate-100";
      default:
        return "from-sky-300 via-blue-200 to-slate-100";
    }
  };

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        className={`absolute inset-0 bg-gradient-to-br ${getGradient()}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      />

      <motion.div
        className={isDark ? "absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-white/6 blur-3xl" : "absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-white/30 blur-3xl"}
        animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className={isDark ? "absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-white/6 blur-3xl" : "absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-white/30 blur-3xl"}
        animate={{ scale: [1.2, 1, 1.2], x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {(condition === "sunny" || condition === "partly-cloudy") && (
        <motion.div
          className="absolute right-1/4 top-20 h-64 w-64"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {Array.from({ length: 12 }).map((_, index) => (
            <div
              key={index}
              className={isDark ? "absolute left-1/2 top-1/2 h-32 w-2 origin-bottom bg-gradient-to-t from-yellow-300/40 to-transparent" : "absolute left-1/2 top-1/2 h-32 w-2 origin-bottom bg-gradient-to-t from-yellow-200/75 to-transparent"}
              style={{ transform: `rotate(${index * 30}deg) translateY(-50%)` }}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
}
