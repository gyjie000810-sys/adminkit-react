import { Moon, Sun, SunMoon } from "lucide-react";
import {
  Dropdown,
  DropdownMenu,
  DropdownToggle,
} from "@/components/bootstrap/dropdown";
import { useLanguage } from "@/i18n/language-context";
import { useColorMode } from "@/hooks/use-color-mode";
import type { ColorMode } from "@/lib/config";

const colorModes = [
  { mode: "light", label: "theme.light", icon: Sun },
  { mode: "dark", label: "theme.dark", icon: Moon },
  { mode: "auto", label: "theme.auto", icon: SunMoon },
] as const satisfies readonly {
  mode: ColorMode;
  label: string;
  icon: typeof Sun;
}[];

/** Light, dark or auto; the toggle shows the current mode's icon */
export function NavbarColorMode() {
  const { t } = useLanguage();
  const [colorMode, setColorMode] = useColorMode();
  const current =
    colorModes.find(({ mode }) => mode === colorMode) ?? colorModes[2];
  const CurrentMode = current.icon;

  return (
    <Dropdown
      as="li"
      className="nav-item dropdown"
      display="static"
      closeOnBlur
    >
      <DropdownToggle
        className="nav-icon dropdown-toggle"
        aria-label={`${t("theme.label")} (${t(current.label)})`}
      >
        <CurrentMode className="align-middle" />
      </DropdownToggle>
      <DropdownMenu as="ul" className="dropdown-menu-end">
        {colorModes.map(({ mode, label, icon: Icon }) => (
          <li key={mode}>
            <button
              type="button"
              className={`dropdown-item${colorMode === mode ? " active" : ""}`}
              aria-pressed={colorMode === mode}
              onClick={() => setColorMode(mode)}
            >
              <Icon className="align-middle me-1" /> {t(label)}
            </button>
          </li>
        ))}
      </DropdownMenu>
    </Dropdown>
  );
}
