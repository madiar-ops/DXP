import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Truck,
  BriefcaseBusiness,
  CarFront,
  HeartHandshake,
  ShieldCheck,
  Globe2,
  UsersRound,
  HandCoins,
  Plus,
  MessageSquareQuote,
  Check,
} from "lucide-react";
import { useLanguage } from "./language";
import { QuoteLink } from "./site-shell";
import { advantages, facts, faqs, images, services } from "@/lib/dxp-content";
export const serviceIcons = {
  truck: Truck,
  business: BriefcaseBusiness,
  auto: CarFront,
  life: HeartHandshake,
};
export function Stats() {
  const { t } = useLanguage();
  return (
    <div className="stats-band">
      <div className="container stats">
        {[
          {
            n: `${facts.states}`,
            label: t("States. Nationwide coverage.", "Штатов. По всей стране."),
          },
          {
            n: `${facts.experience}+`,
            label: t("Years of dedicated service.", "Года заботы о клиентах."),
          },
          {
            n: `${facts.professionals}`,
            label: t("Professionals. One mission.", "Специалистов. Одна цель."),
          },
          {
            n: `${facts.languages.length}`,
            label: t("Languages. No barriers.", "Языков. Без барьеров."),
          },
        ].map((s) => (
          <div className="stat" key={s.n}>
            <span className="stat-number">{s.n}</span>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
export function ServiceCards({ home = false }: { home?: boolean }) {
  const { language, t } = useLanguage();
  const shown = home
    ? services.filter((s) => ["trucking", "small-business", "personal-auto"].includes(s.slug))
    : services;
  return (
    <div className="service-grid">
      {shown.map((s) => {
        const Icon = serviceIcons[s.icon];
        return (
          <Link
            to="/insurance/$service"
            params={{ service: s.slug }}
            key={s.slug}
            className="service-card"
          >
            <div className="service-photo">
              <img src={s.image} alt={s.title[language]} loading="lazy" />
              <span className="service-icon">
                <Icon />
              </span>
            </div>
            <div className="service-card-body">
              <h3>{s.title[language]}</h3>
              <p>{s.short[language]}</p>
              <div className="service-card-bottom">
                <span>{t("Explore coverage", "Посмотреть покрытие")}</span>
                <ArrowUpRight />
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
export function WhySection() {
  const { language, t } = useLanguage();
  const icons = [ShieldCheck, Globe2, UsersRound, HandCoins];
  return (
    <section className="section why-band">
      <div className="container why-grid">
        <div className="why-intro">
          <span className="eyebrow">{t("THE DXP DIFFERENCE", "ПРЕИМУЩЕСТВА DXP")}</span>
          <h2 className="display-heading">
            {t("More than a policy.", "Больше, чем полис.")}
            <br />
            {t("A partner you can trust.", "Партнёр, которому доверяют.")}
          </h2>
          <p>
            {t(
              "Behind every policy is a person, a business, a future. We never lose sight of what we’re really protecting.",
              "За каждым полисом — человек, бизнес, будущее. Мы всегда помним, что именно защищаем.",
            )}
          </p>
          <Link className="text-link" to="/why-dxp">
            {t("Discover the DXP difference", "Узнать о преимуществах DXP")}
            <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="advantages">
          {advantages.map((a, i) => {
            const Icon = icons[i] ?? ShieldCheck;
            return (
              <div className="advantage" key={a.title.en}>
                <Icon />
                <h3>{a.title[language]}</h3>
                <p>{a.description[language]}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export function TeamSection() {
  const { t } = useLanguage();
  return (
    <section className="section">
      <div className="container team-preview">
        <img
          className="team-photo"
          src={images.consultation}
          alt={t(
            "Professional insurance consultation — illustrative photograph",
            "Профессиональная консультация — иллюстративное фото",
          )}
          loading="lazy"
        />
        <div>
          <span className="eyebrow">{t("PEOPLE FIRST. ALWAYS.", "ЛЮДИ ПРЕЖДЕ ВСЕГО.")}</span>
          <h2 className="display-heading">
            {t("Different backgrounds.", "Разные культуры.")}
            <br />
            {t("One shared commitment.", "Общая приверженность.")}
          </h2>
          <p className="body-copy">
            {t(
              "Our multicultural team of 11 brings a world of understanding to your insurance. Because the best protection starts with being understood.",
              "Наша мультикультурная команда из 11 специалистов понимает ваши потребности. Ведь лучшая защита начинается с взаимопонимания.",
            )}
          </p>
          <div className="language-list">
            {[
              t("English", "Английский"),
              t("Russian", "Русский"),
              t("Uzbek", "Узбекский"),
              t("Turkish", "Турецкий"),
              t("Ukrainian", "Украинский"),
              t("Kazakh", "Казахский"),
            ].map((l) => (
              <span key={l}>{l}</span>
            ))}
          </div>
          <Link to="/team" className="text-link">
            {t("Meet your insurance partners", "Познакомиться с командой")}
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
export function QuoteBand() {
  const { t } = useLanguage();
  return (
    <section className="quote-band">
      <div className="container">
        <div>
          <span className="eyebrow">{t("THE NEXT STEP IS SIMPLE", "СЛЕДУЮЩИЙ ШАГ ПРОСТ")}</span>
          <h2 className="display-heading mt-3">
            {t("Let’s protect what matters to you.", "Защитим то, что вам дорого.")}
          </h2>
          <p>
            {t(
              "Tell us a little about your needs. We’ll take it from there.",
              "Расскажите о ваших потребностях. Мы поможем с остальным.",
            )}
          </p>
        </div>
        <QuoteLink />
      </div>
    </section>
  );
}
export function FAQSection() {
  const { language, t } = useLanguage();
  return (
    <section className="section">
      <div className="container faq-grid">
        <div>
          <span className="eyebrow">{t("A LITTLE CLARITY", "НЕМНОГО ЯСНОСТИ")}</span>
          <h2 className="display-heading">
            {t("Good questions.", "Хорошие вопросы.")}
            <br />
            {t("Straight answers.", "Прямые ответы.")}
          </h2>
          <p className="body-copy">
            {t(
              "Insurance doesn’t have to be complicated. We’re here to make it clear.",
              "Страхование не должно быть сложным. Мы поможем разобраться.",
            )}
          </p>
          <Link to="/contact" className="text-link mt-6">
            {t("Have another question?", "Остались вопросы?")}
            <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="faq-list">
          {faqs.map((f) => (
            <details key={f.q.en}>
              <summary>
                {f.q[language]}
                <Plus />
              </summary>
              <p>{f.a[language]}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function ReviewsSection() {
  const { t } = useLanguage();
  return (
    <section className="section why-band">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{t("BUILT ON TRUST", "ОСНОВАНО НА ДОВЕРИИ")}</span>
            <h2>{t("The people behind our purpose.", "Люди, ради которых мы работаем.")}</h2>
          </div>
          <Link className="text-link" to="/reviews">
            {t("Customer reviews", "Отзывы клиентов")}
            <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="review-empty">
          <MessageSquareQuote />
          <div>
            <h3>{t("Real experiences. Genuine feedback.", "Реальный опыт. Искренние отзывы.")}</h3>
            <p>
              {t(
                "Verified customer stories will appear here. We believe trust should be earned, never invented.",
                "Здесь появятся подтверждённые истории клиентов. Доверие нужно заслужить, а не придумать.",
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
export function PageIntro({
  title,
  description,
  eyebrow,
}: {
  title: string;
  description: string;
  eyebrow?: string;
}) {
  const { t } = useLanguage();
  return (
    <section className="page-intro">
      <div className="container fade-in">
        <div className="breadcrumb">
          <Link to="/">{t("Home", "Главная")}</Link>
          <span>/</span>
          <span>{title}</span>
        </div>
        <span className="eyebrow">{eyebrow ?? "DXP SERVICES INC."}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
export function HomePage() {
  const { t } = useLanguage();
  return (
    <>
      <section className="hero">
        <img
          className="hero-image"
          src={images.highway}
          alt={t(
            "Silver semi truck on an American highway through green hills",
            "Серебристый грузовик на американской трассе среди зелёных холмов",
          )}
          fetchPriority="high"
        />
        <div className="container hero-inner fade-in">
          <span className="eyebrow">
            {t("YOUR TRUSTED INSURANCE PARTNER", "ВАШ НАДЁЖНЫЙ СТРАХОВОЙ ПАРТНЁР")}
          </span>
          <h1>
            {t("BUILDING TRUST", "СОЗДАЁМ ДОВЕРИЕ")}
            <br />
            {t("IN AN", "В")}{" "}
            <span>
              {t("UNCERTAIN", "НЕПРЕДСКАЗУЕМОМ")}
              <br />
              {t("WORLD.", "МИРЕ.")}
            </span>
          </h1>
          <p className="hero-copy">
            {t(
              "The road ahead is unpredictable. Your protection shouldn’t be. Tailored insurance for your business, your family, and everything you’re building.",
              "Путь впереди непредсказуем. Ваша защита должна быть надёжной. Индивидуальное страхование для бизнеса, семьи и всего, что вы создаёте.",
            )}
          </p>
          <div className="hero-buttons">
            <QuoteLink />
            <ButtonServices />
          </div>
          <div className="hero-assurance">
            <span>
              <ShieldCheck />
              {t("Licensed & trusted", "Лицензия и доверие")}
            </span>
            <span>
              <Globe2 />
              {t("All 50 states", "Все 50 штатов")}
            </span>
            <span>
              <Check />
              {t("Personalized coverage", "Индивидуальное покрытие")}
            </span>
          </div>
        </div>
        <div className="hero-caption">
          DXP SERVICES INC. • {t("DRIVE FORWARD WITH CONFIDENCE", "ВПЕРЁД С УВЕРЕННОСТЬЮ")}
        </div>
      </section>
      <Stats />
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                {t("PROTECTION THAT FITS YOUR LIFE", "ЗАЩИТА ПОД ВАШ ОБРАЗ ЖИЗНИ")}
              </span>
              <h2>{t("Your world. Our expertise.", "Ваш мир. Наш опыт.")}</h2>
            </div>
            <p>
              {t(
                "From the open road to the place you call home, we help protect what matters most.",
                "От открытой дороги до родного дома — помогаем защитить самое важное.",
              )}
            </p>
          </div>
          <ServiceCards home />
          <div className="all-services">
            <Link to="/insurance" className="text-link">
              {t("View all insurance solutions", "Все страховые решения")}
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
      <WhySection />
      <TeamSection />
      <ReviewsSection />
      <FAQSection />
      <QuoteBand />
    </>
  );
}
import { Button } from "@/components/ui/button";
function ButtonServices() {
  const { t } = useLanguage();
  return (
    <Button variant="glass" size="premium" asChild>
      <Link to="/insurance">
        {t("Explore Our Services", "Наши услуги")}
        <ArrowUpRight />
      </Link>
    </Button>
  );
}
