import { Link, useLocation } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowUpRight, ChevronDown, Globe2, Menu, X, Phone, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./language";
import { company, services } from "@/lib/dxp-content";
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="DXP Services Inc. home">
      <span className="brand-mark">
        D<span>X</span>P<i />
      </span>
      <span className="brand-caption">SERVICES INC.</span>
    </Link>
  );
}
export function QuoteLink({ glass = false }: { glass?: boolean }) {
  const { t } = useLanguage();
  return (
    <Button variant={glass ? "glass" : "premium"} size="premium" asChild>
      <Link to="/quote">
        {t("Get a Quote", "Получить расчёт")}
        <ArrowUpRight />
      </Link>
    </Button>
  );
}
export function SiteShell({ children }: { children: ReactNode }) {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [insuranceOpen, setInsuranceOpen] = useState(false);
  const path = useLocation({ select: (l) => l.pathname });
  const nav = [
    { to: "/", en: "Home", ru: "Главная" },
    { to: "/about", en: "About Us", ru: "О нас" },
    { to: "/why-dxp", en: "Why DXP", ru: "Почему DXP" },
    { to: "/team", en: "Our Team", ru: "Команда" },
    { to: "/contact", en: "Contact", ru: "Контакты" },
  ] as const;
  return (
    <>
      <div className="topline">
        <span>
          <ShieldCheck size={13} />
          {t(
            "Licensed insurance brokerage. Serving all 50 states.",
            "Лицензированный страховой брокер. Все 50 штатов.",
          )}
        </span>
        <Link to="/contact">
          {t("Your protection. Our priority.", "Ваша защита — наш приоритет.")}
          <ArrowUpRight size={12} />
        </Link>
      </div>
      <header className="site-header">
        <div className="nav-inner">
          <Brand />
          <nav className="desktop-nav" aria-label={t("Main navigation", "Главная навигация")}>
            <Link to="/" className={path === "/" ? "active" : ""}>
              {t("Home", "Главная")}
            </Link>
            <Link to="/about" className={path === "/about" ? "active" : ""}>
              {t("About Us", "О нас")}
            </Link>
            <div
              className="insurance-nav"
              onMouseEnter={() => setInsuranceOpen(true)}
              onMouseLeave={() => setInsuranceOpen(false)}
            >
              <Link to="/insurance" className={path.startsWith("/insurance") ? "active" : ""}>
                {t("Insurance", "Страхование")}
              </Link>
              <Button
                variant="ghost"
                size="icon"
                aria-label={t("Insurance menu", "Меню страхования")}
                aria-expanded={insuranceOpen}
                onClick={() => setInsuranceOpen(!insuranceOpen)}
              >
                <ChevronDown size={12} />
              </Button>
              {insuranceOpen && (
                <div className="nav-dropdown">
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      to="/insurance/$service"
                      params={{ service: s.slug }}
                      onClick={() => setInsuranceOpen(false)}
                    >
                      {s.title[language]}
                      <ArrowUpRight size={14} />
                    </Link>
                  ))}
                </div>
              )}
            </div>
            {nav.slice(2).map((n) => (
              <Link key={n.to} to={n.to} className={path === n.to ? "active" : ""}>
                {t(n.en, n.ru)}
              </Link>
            ))}
          </nav>
          <div className="nav-actions">
            <div className="language-switch">
              <Globe2 size={15} />
              <Button
                variant="ghost"
                size="sm"
                aria-label="Switch to English"
                aria-pressed={language === "en"}
                onClick={() => setLanguage("en")}
                className={language === "en" ? "selected-language" : ""}
              >
                EN
              </Button>
              <span>/</span>
              <Button
                variant="ghost"
                size="sm"
                aria-label="Переключить на русский"
                aria-pressed={language === "ru"}
                onClick={() => setLanguage("ru")}
                className={language === "ru" ? "selected-language" : ""}
              >
                RU
              </Button>
            </div>
            <div className="desktop-quote">
              <QuoteLink />
            </div>
            <Button
              className="mobile-menu-button"
              variant="ghost"
              size="icon"
              aria-label={open ? t("Close menu", "Закрыть меню") : t("Open menu", "Открыть меню")}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {open && (
          <nav className="mobile-nav">
            {nav.slice(0, 2).map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)}>
                {t(n.en, n.ru)}
              </Link>
            ))}
            <Link to="/insurance" onClick={() => setOpen(false)}>
              {t("Insurance", "Страхование")}
            </Link>
            {nav.slice(2).map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)}>
                {t(n.en, n.ru)}
              </Link>
            ))}
            <Link to="/quote" onClick={() => setOpen(false)}>
              {t("Get a Quote", "Получить расчёт")}
              <ArrowUpRight />
            </Link>
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer>
        <div className="container footer-grid">
          <div>
            <Brand />
            <p>
              {t(
                "Building trust in an uncertain world.\nInsurance that puts you first.",
                "Создаём доверие в непредсказуемом мире.\nСтрахование с заботой о вас.",
              )}
            </p>
            <span className="footer-license">
              <ShieldCheck size={15} />
              {t("Licensed • Nationwide • Multilingual", "Лицензия • Все штаты • Шесть языков")}
            </span>
          </div>
          <div>
            <h4>{t("Explore", "Компания")}</h4>
            {nav.slice(1).map((n) => (
              <Link key={n.to} to={n.to}>
                {t(n.en, n.ru)}
              </Link>
            ))}
            <Link to="/reviews">{t("Reviews", "Отзывы")}</Link>
            <Link to="/faq">{t("FAQ", "Вопросы и ответы")}</Link>
          </div>
          <div>
            <h4>{t("Our insurance", "Страхование")}</h4>
            {services.map((s) => (
              <Link key={s.slug} to="/insurance/$service" params={{ service: s.slug }}>
                {s.title[language]}
              </Link>
            ))}
          </div>
          <div>
            <h4>{t("Let’s talk", "Свяжитесь с нами")}</h4>
            <p>
              {t(
                "A conversation today.\nConfidence for tomorrow.",
                "Обсудим сегодня.\nУверенность завтра.",
              )}
            </p>
            {company.phone && (
              <a href={`tel:${company.phone}`}>
                <Phone size={15} />
                {company.phone}
              </a>
            )}
            {company.email && <a href={`mailto:${company.email}`}>{company.email}</a>}
            <QuoteLink />
          </div>
        </div>
        <div className="container footer-bottom">
          <span>
            © {new Date().getUTCFullYear()} DXP Services Inc.{" "}
            {t("All rights reserved.", "Все права защищены.")}
          </span>
          <Link to="/privacy">{t("Privacy Policy", "Конфиденциальность")}</Link>
          <span>
            {t(
              "Coverage subject to policy terms and insurer approval.",
              "Покрытие зависит от условий полиса и одобрения страховщика.",
            )}
          </span>
        </div>
      </footer>
      <div className="mobile-contact">
        <Button variant="glass" asChild>
          {company.phone ? (
            <a href={`tel:${company.phone}`}>
              <Phone />
              {t("Call Us", "Позвонить")}
            </a>
          ) : (
            <Link to="/contact">
              <Phone />
              {t("Contact Us", "Связаться")}
            </Link>
          )}
        </Button>
        <QuoteLink />
      </div>
    </>
  );
}
