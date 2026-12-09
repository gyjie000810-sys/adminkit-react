import { useLayout } from "@/contexts/layout-context";
import { NavbarColorMode } from "./navbar-color-mode";
import { useLanguage } from "@/i18n/language-context";
import { NavbarLanguage } from "./navbar-language";
import { NavbarMessages } from "./navbar-messages";
import { NavbarNotifications } from "./navbar-notifications";
import { NavbarUser } from "./navbar-user";

/** The top bar: sidebar toggle and the menus on the right */
export function Navbar() {
  const { t } = useLanguage();
  const { toggleSidebar, expanded } = useLayout();

  return (
    <nav
      className="navbar navbar-expand navbar-light navbar-bg"
      aria-label={t("nav.topBar")}
    >
      <button
        type="button"
        className="sidebar-toggle js-sidebar-toggle"
        aria-controls="sidebar"
        aria-expanded={expanded}
        aria-label={t(expanded ? "nav.collapseSidebar" : "nav.expandSidebar")}
        onClick={toggleSidebar}
      >
        <i className="hamburger align-self-center" />
      </button>

      <div className="navbar-collapse collapse">
        <ul className="navbar-nav navbar-align">
          <NavbarNotifications />
          <NavbarMessages />
          <NavbarColorMode />
          <NavbarLanguage />
          <NavbarUser />
        </ul>
      </div>
    </nav>
  );
}
