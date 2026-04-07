import { motion } from "framer-motion";
import { Moon, Settings, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";

void motion;

export function SettingsToggle({ isDark, onThemeToggle, isCelsius, onUnitToggle }) {
  const [showSettings, setShowSettings] = useState(false);
  const containerRef = useRef(null);
  const panelShell = isDark
    ? "border-white/18 bg-slate-950/30 shadow-lg shadow-slate-950/20"
    : "border-white/70 bg-white/82 shadow-lg shadow-sky-200/25";
  const titleText = isDark ? "text-white/90" : "text-slate-800";
  const buttonShell = isDark ? "bg-white/10 text-white" : "bg-slate-100 text-slate-800";
  const fabShell = isDark
    ? "border-white/20 bg-white/10"
    : "border-slate-300/80 bg-white/88 shadow-lg shadow-sky-300/30";
  const fabIcon = isDark ? "text-white" : "text-slate-700";

  useEffect(() => {
    if (!showSettings) return;

    const handlePointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) {
        setShowSettings(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowSettings(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [showSettings]);

  return (
    <div ref={containerRef} className="fixed bottom-6 right-6 z-50">
      {showSettings && (
        <motion.div
          className={`absolute bottom-16 right-0 mb-2 max-h-[400px] min-w-[220px] overflow-y-auto rounded-3xl p-4 backdrop-blur-xl ${panelShell}`}
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.9 }}
        >
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
            <span className={`text-sm ${titleText}`}>Theme</span>
            <motion.button
              onClick={onThemeToggle}
              className={`flex items-center gap-2 rounded-full p-2 backdrop-blur-md ${buttonShell}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isDark ? <Moon className="text-blue-300" size={16} /> : <Sun className="text-yellow-400" size={16} />}
            </motion.button>
          </div>

          <div className="flex items-center justify-between">
            <span className={`text-sm ${titleText}`}>Units</span>
            <motion.button
              onClick={onUnitToggle}
              className={`rounded-full px-3 py-1.5 text-xs backdrop-blur-md ${buttonShell}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isCelsius ? "°C" : "°F"}
            </motion.button>
          </div>

        </motion.div>
      )}

      <motion.button
        onClick={() => setShowSettings((prev) => !prev)}
        className={`rounded-full p-4 shadow-2xl backdrop-blur-xl ${fabShell}`}
        whileHover={{ scale: 1.1, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
        whileTap={{ scale: 0.9 }}
        animate={{ rotate: showSettings ? 90 : 0 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <Settings className={fabIcon} size={24} />
      </motion.button>
    </div>
  );
}
