import { MessageSquare } from "lucide-react";
import {
  Dropdown,
  DropdownMenu,
  DropdownToggle,
} from "@/components/bootstrap/dropdown";
import { useLanguage } from "@/i18n/language-context";
import { asset } from "@/lib/site";

const messages = [
  {
    avatar: "/img/avatars/avatar-5.jpg",
    name: "Vanessa Tucker",
    text: "Nam pretium turpis et arcu. Duis arcu tortor.",
    time: "15m ago",
  },
  {
    avatar: "/img/avatars/avatar-2.jpg",
    name: "William Harris",
    text: "Curabitur ligula sapien euismod vitae.",
    time: "2h ago",
  },
  {
    avatar: "/img/avatars/avatar-4.jpg",
    name: "Christina Mason",
    text: "Pellentesque auctor neque nec urna.",
    time: "4h ago",
  },
  {
    avatar: "/img/avatars/avatar-3.jpg",
    name: "Sharon Lessman",
    text: "Aenean tellus metus, bibendum sed, posuere ac, mattis non.",
    time: "5h ago",
  },
];

export function NavbarMessages() {
  const { t } = useLanguage();
  return (
    <Dropdown
      as="li"
      className="nav-item dropdown"
      display="static"
      closeOnBlur
    >
      <DropdownToggle
        className="nav-icon dropdown-toggle"
        aria-label={t("messages.label")}
      >
        <div className="position-relative">
          <MessageSquare className="align-middle" />
        </div>
      </DropdownToggle>
      <DropdownMenu className="dropdown-menu-lg dropdown-menu-end py-0">
        <div className="dropdown-menu-header">
          <div className="position-relative">{t("messages.new")}</div>
        </div>
        <div className="list-group">
          {messages.map((message) => (
            <a href="#" className="list-group-item" key={message.name}>
              <div className="row g-0 align-items-center">
                <div className="col-2">
                  <img
                    src={asset(message.avatar)}
                    className="avatar img-fluid rounded-circle"
                    alt={message.name}
                    width={40}
                    height={40}
                  />
                </div>
                <div className="col-10 ps-2">
                  <div className="text-dark">{message.name}</div>
                  <div className="text-body-secondary small mt-1">
                    <span lang="en">{message.text}</span>
                  </div>
                  <div className="text-body-secondary small mt-1">
                    <span lang="en">{message.time}</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
        <div className="dropdown-menu-footer">
          <a href="#" className="text-body-secondary">
            {t("messages.showAll")}
          </a>
        </div>
      </DropdownMenu>
    </Dropdown>
  );
}
