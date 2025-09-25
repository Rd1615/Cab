import { THEMES } from "../../constants";
import { useThemeStore } from "../../store/useThemeStore";
import { Send } from "lucide-react";

const PREVIEW_MESSAGES = [
  { id: 1, content: "Hey! How's it going?", isSent: false },
  { id: 2, content: "I'm doing great! Just working on some new features.", isSent: true },
];

const SettingsPage = () => {
  const { theme, setTheme } = useThemeStore();

  return (
    <div className="h-screen container mx-auto px-4 pt-20 max-w-5xl">
      <div className="space-y-10">
        {/* Title Section */}
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-bold">Theme Settings</h2>
          <p className="text-sm text-base-content/70">
            Personalize your chat experience with different color themes.
          </p>
        </div>

        {/* Theme Grid */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Available Themes</h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
            {THEMES.map((t) => (
              <button
                key={t}
                className={`
                  group flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-200 border
                  ${theme === t 
                    ? "bg-base-200 border-primary shadow-md scale-105" 
                    : "hover:bg-base-200/50 border-base-300"}
                `}
                onClick={() => setTheme(t)}
              >
                <div
                  className="relative h-10 w-full rounded-md overflow-hidden ring-1 ring-base-300"
                  data-theme={t}
                >
                  <div className="absolute inset-0 grid grid-cols-4 gap-px p-1">
                    <div className="rounded bg-primary"></div>
                    <div className="rounded bg-secondary"></div>
                    <div className="rounded bg-accent"></div>
                    <div className="rounded bg-neutral"></div>
                  </div>
                </div>
                <span className="text-xs font-medium truncate w-full text-center">
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default SettingsPage;
