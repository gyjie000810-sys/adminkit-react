import { useEffect } from "react";
import { matchPath, useLocation } from "react-router";
import { useLanguage } from "@/i18n/language-context";
import { profilePath } from "@/i18n/messages";
import { getPage, site } from "@/lib/site";

/** The document title and description of the current page, from src/data/pages.json */
export function PageMeta() {
  const { t } = useLanguage();
  const { pathname } = useLocation();

  useEffect(() => {
    const profile = matchPath(profilePath, pathname);
    const page = getPage(profile ? profilePath : pathname);
    document.title =
      page && pathname !== "/"
        ? `${profile ? t("profile.title") : page.title} | ${site.title}`
        : `${site.title} - ${site.slogan}`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        profile
          ? t("profile.metaDescription")
          : (page?.description ?? site.description)
      );
  }, [pathname, t]);

  return null;
}
