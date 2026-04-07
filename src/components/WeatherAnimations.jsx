import { motion } from "framer-motion";

void motion;

export function WeatherAnimations({ condition, isDark }) {
  const layerClass = "pointer-events-none fixed inset-0 z-[1] overflow-hidden";

  if (condition === "rainy" || condition === "stormy") {
    return (
      <div className={layerClass}>
        {Array.from({ length: 50 }).map((_, index) => (
          <motion.div
            key={index}
            className={isDark ? "absolute h-8 w-0.5 rounded-full bg-gradient-to-b from-blue-200/28 to-blue-300/8" : "absolute h-8 w-0.5 rounded-full bg-gradient-to-b from-blue-500/55 to-blue-400/18"}
            style={{ left: `${Math.random() * 100}%`, top: "-10%" }}
            animate={{ y: ["0vh", "110vh"], opacity: [0, 1, 0] }}
            transition={{
              duration: 0.5 + Math.random() * 0.5,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "linear",
            }}
          />
        ))}
      </div>
    );
  }

  if (condition === "snowy") {
    return (
      <div className={layerClass}>
        {Array.from({ length: 50 }).map((_, index) => (
          <motion.div
            key={index}
            className={isDark ? "absolute h-2 w-2 rounded-full bg-white/80" : "absolute h-2 w-2 rounded-full bg-white/78"}
            style={{ left: `${Math.random() * 100}%`, top: "-5%" }}
            animate={{ y: ["0vh", "110vh"], x: [0, Math.random() * 100 - 50], opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
            transition={{
              duration: 3 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear",
            }}
          />
        ))}
      </div>
    );
  }

  if (condition === "cloudy" || condition === "partly-cloudy") {
    return (
      <div className={layerClass}>
        {Array.from({ length: 5 }).map((_, index) => (
          <motion.div
            key={index}
            className="absolute"
            style={{ left: `${index * 25 - 10}%`, top: `${10 + index * 15}%` }}
            animate={{ x: ["-20%", "120%"] }}
            transition={{ duration: 30 + index * 10, repeat: Infinity, ease: "linear" }}
          >
            <svg width="200" height="80" viewBox="0 0 200 80" className={isDark ? "opacity-10" : "opacity-30"}>
              <ellipse cx="60" cy="40" rx="40" ry="25" fill="white" />
              <ellipse cx="100" cy="35" rx="50" ry="30" fill="white" />
              <ellipse cx="140" cy="40" rx="40" ry="25" fill="white" />
            </svg>
          </motion.div>
        ))}
      </div>
    );
  }

  if (condition === "foggy") {
    return (
      <div className={layerClass}>
        {Array.from({ length: 3 }).map((_, index) => (
          <motion.div
            key={index}
            className={isDark ? "absolute inset-0 bg-gradient-to-r from-transparent via-white/6 to-transparent" : "absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"}
            style={{ top: `${index * 33}%` }}
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 15 + index * 5, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </div>
    );
  }

  return null;
}
