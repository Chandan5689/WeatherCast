import { motion } from "framer-motion";
import { Search, MapPin } from "lucide-react";
import { useState } from "react";

void motion;

export function SearchBar({ onSearch, isDark }) {
  const [searchValue, setSearchValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const shellClasses = isDark
    ? "border-white/20 bg-slate-950/35 text-white shadow-lg shadow-slate-950/20"
    : "border-white/60 bg-white/72 text-slate-900 shadow-lg shadow-sky-200/30";
  const iconClasses = isDark ? "text-white/70" : "text-slate-500";
  const inputClasses = isDark
    ? "bg-transparent text-white placeholder:text-white/50"
    : "bg-transparent text-slate-900 placeholder:text-slate-500";
  const buttonClasses = isDark ? "text-white/70 hover:text-white" : "text-slate-500 hover:text-slate-900";

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!searchValue.trim()) return;

    onSearch(searchValue);
    setSearchValue("");
  };

  return (
    <motion.div
      className="px-4 py-5 sm:px-6 lg:px-12"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <form onSubmit={handleSubmit}>
        <motion.div
          className={`relative overflow-hidden rounded-full backdrop-blur-xl ${shellClasses}`}
          animate={{
            backgroundColor: isDark
              ? isFocused
                ? "rgba(15, 23, 42, 0.5)"
                : "rgba(15, 23, 42, 0.35)"
              : isFocused
                ? "rgba(255, 255, 255, 0.9)"
                : "rgba(255, 255, 255, 0.72)",
            borderColor: isDark
              ? isFocused
                ? "rgba(255, 255, 255, 0.38)"
                : "rgba(255, 255, 255, 0.20)"
              : isFocused
                ? "rgba(148, 163, 184, 0.55)"
                : "rgba(255, 255, 255, 0.72)",
          }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex items-center gap-3 px-5 py-3 sm:px-6 sm:py-4">
            <Search className={iconClasses} size={20} />
            <input
              type="text"
              placeholder="Search for a city..."
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className={`flex-1 outline-none ${inputClasses}`}
            />
            <motion.button
              type="button"
              className={`transition-colors ${buttonClasses}`}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
            >
              <MapPin size={20} />
            </motion.button>
          </div>
        </motion.div>
      </form>
    </motion.div>
  );
}
