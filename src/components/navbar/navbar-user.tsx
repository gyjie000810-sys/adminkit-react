import { Link } from "react-router";
import { ChartPie, CircleQuestionMark, Settings, User } from "lucide-react";
import {
  Dropdown,
  DropdownMenu,
  DropdownToggle,
} from "@/components/bootstrap/dropdown";
import { useLanguage } from "@/i18n/language-context";
import { asset } from "@/lib/site";

/** The account menu: a settings icon on small screens, the avatar and name from sm up */
export function NavbarUser() {
  const { t } = useLanguage();
  return (
    <Dropdown
      as="li"
      className="nav-item dropdown"
      display="static"
      closeOnBlur
    >
      <DropdownToggle
        className="nav-icon dropdown-toggle d-inline-block d-sm-none"
        aria-label={t("account.label")}
      >
        <Settings className="align-middle" />
      </DropdownToggle>{" "}
      <DropdownToggle className="nav-link dropdown-toggle d-none d-sm-inline-block">
        <img
          src={asset("/img/avatars/avatar.jpg")}
          className="avatar img-fluid rounded me-1"
          alt="Charles Hall"
          width={40}
          height={40}
        />{" "}
        <span className="text-dark">Charles Hall</span>{" "}
      </DropdownToggle>
      <DropdownMenu className="dropdown-menu-end">
        <Link className="dropdown-item" to="/pages-profile">
          <User className="align-middle me-1" /> {t("profile.title")}
        </Link>
        <a className="dropdown-item" href="#">
          <ChartPie className="align-middle me-1" /> {t("nav.analytics")}
        </a>
        <div className="dropdown-divider" />
        <Link className="dropdown-item" to="/">
          <Settings className="align-middle me-1" />{" "}
          {t("account.settingsPrivacy")}
        </Link>
        <a className="dropdown-item" href="#">
          <CircleQuestionMark className="align-middle me-1" />{" "}
          {t("common.helpCenter")}
        </a>
        <div className="dropdown-divider" />
        <a className="dropdown-item" href="#">
          {t("account.logOut")}
        </a>
      </DropdownMenu>
    </Dropdown>
  );
}
