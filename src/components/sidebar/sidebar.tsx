import { Link } from "react-router";
import { useEffect, useRef } from "react";
import SimpleBar from "simplebar-react";
import { Offcanvas } from "@/components/bootstrap/offcanvas";
import { useLayout } from "@/contexts/layout-context";
import { useLanguage } from "@/i18n/language-context";
import { cx } from "@/lib/cx";
import { SidebarNav } from "./sidebar-nav";

/**
 * From lg up a column of the layout that the navbar toggle hides and shows; below lg an
 * offcanvas sheet that the toggle opens (LayoutProvider).
 */
export function Sidebar() {
  const { t } = useLanguage();
  const { sheetOpen, setSheetOpen, collapsed } = useLayout();
  const ref = useRef<HTMLElement>(null);
  const previous = useRef(collapsed);

  // Charts and maps resize once the sidebar has moved; without a transition (reduced
  // motion) there is no transitionend, so they resize right away
  useEffect(() => {
    const sidebar = ref.current;
    if (!sidebar || previous.current === collapsed) {
      return;
    }
    previous.current = collapsed;
    const resize = () => window.dispatchEvent(new Event("resize"));

    if (!parseFloat(getComputedStyle(sidebar).transitionDuration)) {
      resize();
      return;
    }

    const onEnd = (event: TransitionEvent) => {
      if (event.target === sidebar && event.propertyName === "margin-left") {
        sidebar.removeEventListener("transitionend", onEnd);
        resize();
      }
    };
    sidebar.addEventListener("transitionend", onEnd);
    return () => sidebar.removeEventListener("transitionend", onEnd);
  }, [collapsed]);

  // Following a link closes the sheet
  const closeSheet = () => setSheetOpen(false);

  return (
    <Offcanvas
      as="nav"
      ref={ref}
      id="sidebar"
      responsive="lg"
      placement="start"
      show={sheetOpen}
      onHide={closeSheet}
      onHidden={() =>
        document.querySelector<HTMLElement>(".js-sidebar-toggle")?.focus()
      }
      className={cx("sidebar js-sidebar", collapsed && "collapsed")}
      aria-label={t("sidebar.label")}
    >
      <SimpleBar className="sidebar-content js-simplebar">
        <Link className="sidebar-brand" to="/" onClick={closeSheet}>
          <span className="align-middle">AdminKit</span>
        </Link>

        <SidebarNav onNavigate={closeSheet} />

        <div className="sidebar-cta">
          <div className="sidebar-cta-content">
            <strong className="d-inline-block mb-2">
              {t("sidebar.upgrade")}
            </strong>
            <div className="mb-3 text-sm">{t("sidebar.proDescription")}</div>
            <div className="d-grid">
              <Link
                to="/upgrade-to-pro"
                className="btn btn-primary"
                onClick={closeSheet}
              >
                {t("sidebar.upgrade")}
              </Link>
            </div>
          </div>
        </div>
      </SimpleBar>
    </Offcanvas>
  );
}
