import { Fragment } from "react";
import { useLanguage } from "@/i18n/language-context";
import { site } from "@/lib/site";

const footerLinks = [
  "footer.support",
  "common.helpCenter",
  "footer.privacy",
  "footer.terms",
] as const;

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer reveal">
      <div className="container-fluid">
        <div className="row text-body-secondary">
          <div className="col-6 text-start">
            <p className="mb-0">
              <a
                className="text-body-secondary"
                href="https://adminkit.io/"
                target="_blank"
              >
                <strong>AdminKit</strong>
              </a>{" "}
              -{" "}
              <a
                className="text-body-secondary"
                href="https://adminkit.io/"
                target="_blank"
              >
                <strong>{t("footer.template")}</strong>
              </a>{" "}
              &copy; {site.year}
            </p>
          </div>
          <div className="col-6 text-end">
            <ul className="list-inline">
              {footerLinks.map((link) => (
                <Fragment key={link}>
                  <li className="list-inline-item">
                    <a
                      className="text-body-secondary"
                      href="https://adminkit.io/"
                      target="_blank"
                    >
                      {t(link)}
                    </a>
                  </li>{" "}
                </Fragment>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
