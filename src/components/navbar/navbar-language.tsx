import { Check, Languages } from "lucide-react";
import { useRef } from "react";
import {
  Dropdown,
  DropdownMenu,
  DropdownToggle,
} from "@/components/bootstrap/dropdown";
import { languages, type Language, useLanguage } from "@/i18n/language-context";

export function NavbarLanguage() {
  const { language, setLanguage, t } = useLanguage();
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <Dropdown as="li" className="nav-item dropdown" closeOnBlur>
      <DropdownToggle
        as="button"
        ref={toggle}
        className="nav-icon dropdown-toggle border-0 bg-transparent"
        aria-label={t("nav.language")}
      >
        <Languages className="align-middle" aria-hidden="true" />
      </DropdownToggle>
      <DropdownMenu as="ul" className="dropdown-menu-end">
        {(Object.keys(languages) as Language[]).map((option) => (
          <li key={option}>
            <button
              type="button"
              className="dropdown-item d-flex align-items-center gap-2"
              lang={option}
              aria-pressed={language === option}
              onClick={() => {
                setLanguage(option);
                toggle.current?.focus();
              }}
            >
              <Check
                className={
                  language === option ? "lucide-sm" : "lucide-sm invisible"
                }
                aria-hidden="true"
              />
              {languages[option]}
            </button>
          </li>
        ))}
      </DropdownMenu>
    </Dropdown>
  );
}
