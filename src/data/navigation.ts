import {
  AppWindow,
  Bell,
  Book,
  ChartNoAxesColumn,
  Coffee,
  CreditCard,
  LayoutGrid,
  List,
  LogIn,
  type LucideIcon,
  Map,
  SearchX,
  ServerCrash,
  SlidersVertical,
  Square,
  SquareCheckBig,
  Tag,
  TextAlignStart,
  User,
  UserPlus,
} from "lucide-react";
import type { TranslationKey } from "@/i18n/messages";

export type NavItem = {
  title: TranslationKey;
  /** A route */
  href: string;
  icon: LucideIcon;
};

export type NavSection = { header: TranslationKey; items: NavItem[] };

/** The sidebar menu. An item is active when its href is the current route. */
export const navigation: NavSection[] = [
  {
    header: "sidebar.pages",
    items: [
      { title: "nav.analytics", href: "/", icon: SlidersVertical },
      { title: "profile.title", href: "/pages-profile", icon: User },
      { title: "nav.invoice", href: "/pages-invoice", icon: CreditCard },
      { title: "nav.signIn", href: "/pages-sign-in", icon: LogIn },
      { title: "nav.signUp", href: "/pages-sign-up", icon: UserPlus },
      { title: "nav.notFound", href: "/pages-404", icon: SearchX },
      { title: "nav.serverError", href: "/pages-500", icon: ServerCrash },
      { title: "nav.pricing", href: "/pages-pricing", icon: Tag },
      { title: "nav.blank", href: "/pages-blank", icon: Book },
    ],
  },
  {
    header: "sidebar.tools",
    items: [
      { title: "nav.alerts", href: "/ui-alerts", icon: Bell },
      { title: "nav.buttons", href: "/ui-buttons", icon: Square },
      { title: "nav.forms", href: "/ui-forms", icon: SquareCheckBig },
      { title: "nav.cards", href: "/ui-cards", icon: LayoutGrid },
      { title: "nav.modals", href: "/ui-modals", icon: AppWindow },
      { title: "nav.typography", href: "/ui-typography", icon: TextAlignStart },
      { title: "nav.icons", href: "/icons-lucide", icon: Coffee },
      { title: "nav.tables", href: "/tables-bootstrap", icon: List },
    ],
  },
  {
    header: "sidebar.plugins",
    items: [
      { title: "nav.charts", href: "/charts-chartjs", icon: ChartNoAxesColumn },
      { title: "nav.maps", href: "/maps-google", icon: Map },
    ],
  },
];
