import { Link } from "@tanstack/react-router";
import {
  Check,
  ShieldCheck,
  MessageSquareQuote,
  Globe2,
  UsersRound,
  HandCoins,
} from "lucide-react";
import { useLanguage } from "./language";
import {
  PageIntro,
  Stats,
  ServiceCards,
  WhySection,
  TeamSection,
  QuoteBand,
  FAQSection,
} from "./sections";
import { QuoteLink } from "./site-shell";
import { advantages, coverage, coverageDescriptions, images, services } from "@/lib/dxp-content";
export function AboutPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageIntro
        title={t("Protection with a personal purpose.", "Защита с заботой о вас.")}
        description={t(
          "We are DXP Services Inc. A licensed American insurance brokerage built on understanding, expertise, and a commitment to the people we serve.",
          "Мы DXP Services Inc. Лицензированный американский страховой брокер, основанный на взаимопонимании, опыте и заботе о клиентах.",
        )}
        eyebrow={t("ABOUT DXP", "О DXP")}
      />
      <section className="section">
        <div className="container detail-intro">
          <div>
            <h2 className="display-heading">{t("DXP Services Inc.", "DXP Services Inc.")}</h2>
            <p className="body-copy">
              {t(
                "We help truck owner-operators, fleets, businesses, and individuals secure reliable coverage tailored to their needs. Our team welcomes new ventures and clients with hard-to-place risks.",
                "Мы помогаем владельцам-операторам грузовиков, автопаркам, компаниям и частным лицам подобрать надёжное покрытие. Работаем с новыми предприятиями и клиентами со сложными рисками.",
              )}
            </p>
            <p className="body-copy mt-5">
              {t(
                "With 2+ years of experience, 11 professionals, and six supported languages, we bring personal attention to insurance across all 50 states. Our trucking services include Primary Liability, Motor Truck Cargo, Physical Damage, Trailer Interchange, and Fleet Captive Insurance for operations with 15+ units.",
                "Более 2 лет опыта, 11 специалистов и шесть языков — мы предлагаем индивидуальный подход к страхованию во всех 50 штатах. Для перевозчиков доступны страхование основной ответственности, груза, ущерба транспорту, чужих прицепов и Fleet Captive Insurance для автопарков от 15 единиц.",
              )}
            </p>
            <QuoteLink />
          </div>
          <img
            src={images.consultation}
            alt={t(
              "Insurance consultation — illustrative photograph",
              "Страховая консультация — иллюстративное фото",
            )}
          />
        </div>
      </section>
      <Stats />
      <WhySection />
      <TeamSection />
      <QuoteBand />
    </>
  );
}
export function InsurancePage() {
  const { t } = useLanguage();
  return (
    <>
      <PageIntro
        title={t("Insurance for every chapter.", "Страхование на каждом этапе.")}
        description={t(
          "One trusted partner for the road, your business, and your life. Explore coverage options tailored to what matters to you.",
          "Один надёжный партнёр для дороги, бизнеса и жизни. Подберите покрытие для того, что вам важно.",
        )}
        eyebrow={t("OUR INSURANCE SOLUTIONS", "НАШИ СТРАХОВЫЕ РЕШЕНИЯ")}
      />
      <section className="section">
        <div className="container">
          <ServiceCards />
        </div>
      </section>
      <QuoteBand />
    </>
  );
}
export function ServicePage({ slug }: { slug: string }) {
  const { language, t } = useLanguage();
  const service = services.find((s) => s.slug === slug);
  if (!service)
    return (
      <PageIntro
        title={t("Service not found", "Услуга не найдена")}
        description={t(
          "Please explore our available insurance services.",
          "Посмотрите доступные страховые услуги.",
        )}
      />
    );
  return (
    <>
      <PageIntro
        title={service.title[language]}
        description={service.short[language]}
        eyebrow={t("COVERAGE BUILT AROUND YOU", "ПОКРЫТИЕ С УЧЁТОМ ВАШИХ ПОТРЕБНОСТЕЙ")}
      />
      <section className="section">
        <div className="container detail-intro">
          <div>
            <h2 className="display-heading">
              {t("Move forward with confidence.", "Двигайтесь вперёд с уверенностью.")}
            </h2>
            <p className="body-copy">{service.description[language]}</p>
            <div className="mt-7">
              <QuoteLinkForService slug={service.slug} />
            </div>
          </div>
          <img src={service.image} alt={service.title[language]} />
        </div>
      </section>
      <section className="section why-band">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">{t("YOUR COVERAGE OPTIONS", "ВАРИАНТЫ ПОКРЫТИЯ")}</span>
              <h2>{t("The right protection starts here.", "Надёжная защита начинается здесь.")}</h2>
            </div>
          </div>
          <div className="coverage-grid">
            {service.coverages.map((c) => (
              <div className="coverage-item" key={c}>
                <ShieldCheck />
                <h3>{coverage[c][language]}</h3>
                <p>{coverageDescriptions[c][language]}</p>
              </div>
            ))}
          </div>
          <p className="disclaimer">
            {t(
              "Descriptions are general information, not a guarantee of coverage. Availability, limits, deductibles, exclusions, and pricing depend on your insurer, state, and policy.",
              "Описания носят общий характер и не гарантируют покрытие. Доступность, лимиты, франшизы, исключения и стоимость зависят от страховщика, штата и полиса.",
            )}
          </p>
        </div>
      </section>
      <FAQSection />
      <QuoteBand />
    </>
  );
}
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
function QuoteLinkForService({ slug }: { slug: string }) {
  const { t } = useLanguage();
  return (
    <Button variant="premium" size="premium" asChild>
      <Link to="/quote" search={{ type: slug }}>
        {t("Get a Quote", "Получить расчёт")}
        <ArrowUpRight />
      </Link>
    </Button>
  );
}
export function WhyPage() {
  const { language, t } = useLanguage();
  const icons = [ShieldCheck, Globe2, UsersRound, HandCoins];
  return (
    <>
      <PageIntro
        title={t("Your trust is our responsibility.", "Ваше доверие — наша ответственность.")}
        description={t(
          "Insurance should bring confidence, not confusion. Here’s what makes DXP your partner in protection.",
          "Страхование должно приносить уверенность, а не путаницу. Вот почему DXP — ваш партнёр в защите.",
        )}
        eyebrow={t("WHY CHOOSE DXP", "ПОЧЕМУ DXP")}
      />
      <Stats />
      <section className="section">
        <div className="container advantages">
          {advantages.map((a, i) => {
            const Icon = icons[i] ?? Check;
            return (
              <div className="advantage" key={a.title.en}>
                <Icon />
                <h3>{a.title[language]}</h3>
                <p>{a.description[language]}</p>
              </div>
            );
          })}
        </div>
      </section>
      <section className="section why-band">
        <div className="container">
          <span className="eyebrow">
            {t("SUPPORT BEYOND THE POLICY", "ПОДДЕРЖКА ЗА РАМКАМИ ПОЛИСА")}
          </span>
          <h2 className="display-heading mt-4">
            {t(
              "From MC to Safety. From today to tomorrow.",
              "От MC до Safety. От сегодня к завтра.",
            )}
          </h2>
          <p className="body-copy mt-5">
            {t(
              "Our trucking support helps you navigate the needs of your operation. With solutions for personal and business insurance, we help you see the bigger picture of your protection. Ask us about applicable service fees and available assistance.",
              "Наша поддержка перевозчиков помогает разобраться с потребностями вашей деятельности. Решения для личного и коммерческого страхования позволяют увидеть полную картину защиты. Уточните применимые сервисные сборы и доступную помощь.",
            )}
          </p>
        </div>
      </section>
      <QuoteBand />
    </>
  );
}
export function TeamPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageIntro
        title={t("A world of understanding.", "Мир взаимопонимания.")}
        description={t(
          "11 professionals. Six languages. One commitment: to make insurance more personal, accessible, and clear.",
          "11 специалистов. Шесть языков. Одна цель: сделать страхование индивидуальным, доступным и понятным.",
        )}
        eyebrow={t("OUR MULTICULTURAL TEAM", "НАША МУЛЬТИКУЛЬТУРНАЯ КОМАНДА")}
      />
      <TeamSection />
      <section className="section why-band">
        <div className="container">
          <h2 className="display-heading">
            {t("Speak your language. Feel understood.", "Говорите на своём языке. Будьте поняты.")}
          </h2>
          <p className="body-copy mt-5">
            {t(
              "English, Russian, Uzbek, Turkish, Ukrainian, and Kazakh. Our team’s multicultural identity means we can listen carefully and communicate clearly, helping you make informed decisions about your coverage.",
              "Английский, русский, узбекский, турецкий, украинский и казахский. Наша мультикультурная команда внимательно выслушает и понятно объяснит, помогая принять взвешенное решение о покрытии.",
            )}
          </p>
          <p className="disclaimer">
            {t(
              "Individual team profiles and portraits will be added when supplied by DXP. Photography shown is illustrative.",
              "Индивидуальные профили и фотографии команды будут добавлены после предоставления DXP. Представленные фото иллюстративные.",
            )}
          </p>
        </div>
      </section>
      <QuoteBand />
    </>
  );
}
export function ReviewsPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageIntro
        title={t("Trust, in their own words.", "Доверие словами клиентов.")}
        description={t(
          "A dedicated space for genuine feedback from the people and businesses we serve.",
          "Место для искренних отзывов людей и компаний, которым мы помогаем.",
        )}
        eyebrow={t("CUSTOMER REVIEWS", "ОТЗЫВЫ КЛИЕНТОВ")}
      />
      <section className="section">
        <div className="container service-grid">
          {[1, 2, 3].map((i) => (
            <div className="review-placeholder" key={i}>
              <MessageSquareQuote />
              <h3 className="mt-4 text-sm">
                {t("Customer story coming soon", "Скоро — история клиента")}
              </h3>
              <p>
                {t(
                  "This space is reserved for a verified customer review. No sample testimonial or rating is presented as genuine.",
                  "Это место для подтверждённого отзыва клиента. Пример отзыва или рейтинга не выдаётся за настоящий.",
                )}
              </p>
              <span className="eyebrow">
                {t("AWAITING VERIFIED FEEDBACK", "ОЖИДАЕМ ПОДТВЕРЖДЁННЫЙ ОТЗЫВ")}
              </span>
            </div>
          ))}
        </div>
      </section>
      <QuoteBand />
    </>
  );
}
export function FAQPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageIntro
        title={t("Clarity comes first.", "Ясность прежде всего.")}
        description={t(
          "Answers to common questions about coverage, quote requests, and working with DXP.",
          "Ответы на частые вопросы о покрытии, заявках и работе с DXP.",
        )}
        eyebrow={t("FREQUENTLY ASKED QUESTIONS", "ЧАСТЫЕ ВОПРОСЫ")}
      />
      <FAQSection />
      <QuoteBand />
    </>
  );
}
export function PrivacyPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageIntro
        title={t("Privacy & your information", "Конфиденциальность и ваши данные")}
        description={t(
          "How information submitted through this website is used.",
          "Как используются данные, отправленные через этот сайт.",
        )}
      />
      <section className="section">
        <div className="container prose">
          <h2>{t("Information you share", "Данные, которыми вы делитесь")}</h2>
          <p>
            {t(
              "Quote and contact forms collect your name, email, telephone number, preferred language, and the information you provide about your insurance needs. Do not include payment details, Social Security numbers, or sensitive medical records.",
              "Формы заявок и связи собирают имя, электронную почту, телефон, предпочтительный язык и информацию о страховых потребностях. Не указывайте платёжные данные, номер социального страхования или конфиденциальные медицинские сведения.",
            )}
          </p>
          <h2>{t("Purpose and storage", "Цель и хранение")}</h2>
          <p>
            {t(
              "Your request is securely stored to allow DXP to review and respond to your inquiry. Submitting a request does not enroll you in marketing SMS, purchase a policy, or activate insurance coverage.",
              "Ваша заявка хранится защищённо, чтобы DXP могла рассмотреть её и ответить. Отправка не подписывает вас на рекламные SMS, не приобретает полис и не активирует покрытие.",
            )}
          </p>
          <h2>{t("Language preference", "Предпочтительный язык")}</h2>
          <p>
            {t(
              "Your selected website language is saved on your device so it stays consistent when you return.",
              "Выбранный язык сайта сохраняется на вашем устройстве, чтобы при следующем посещении он остался прежним.",
            )}
          </p>
          <h2>{t("Questions and requests", "Вопросы и обращения")}</h2>
          <p>
            {t(
              "To ask about your information or request correction or deletion, contact DXP through the contact form. This website privacy notice should be reviewed and finalized by DXP before public launch.",
              "Для вопросов о данных, исправления или удаления обратитесь в DXP через форму связи. DXP должна проверить и утвердить это уведомление до публичного запуска.",
            )}
          </p>
          <Link to="/contact" className="text-link mt-5">
            {t("Contact DXP", "Связаться с DXP")}
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </>
  );
}
