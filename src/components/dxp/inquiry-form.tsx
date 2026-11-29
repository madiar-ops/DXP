import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Globe2,
  Handshake,
  Phone,
  Mail,
  MapPin,
  Instagram,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./language";
import { PageIntro, serviceIcons } from "./sections";
import { company, services, coverage } from "@/lib/dxp-content";
import { submitInquiry } from "@/lib/inquiries.functions";
import { inquirySchema, insuranceTypes, type InquiryInput } from "@/lib/inquiry-schema";
const states = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
];
const languages = [
  ["English", "Английский"],
  ["Russian", "Русский"],
  ["Uzbek", "Узбекский"],
  ["Turkish", "Турецкий"],
  ["Ukrainian", "Украинский"],
  ["Kazakh", "Казахский"],
] as const;
export function InquiryPage({
  kind,
  initialType,
}: {
  kind: "quote" | "contact";
  initialType?: string;
}) {
  const { language, t } = useLanguage();
  const submit = useServerFn(submitInquiry);
  const [step, setStep] = useState(initialType ? 1 : 0);
  const [selected, setSelected] = useState(initialType ?? "");
  const [details, setDetails] = useState<Record<string, string | string[]>>({});
  const [contact, setContact] = useState({ name: "", email: "", phone: "" });
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [reference, setReference] = useState("");
  const service = services.find((s) => s.slug === selected);
  const isQuote = kind === "quote";
  const truck = selected === "trucking" || selected === "owner-operators";
  const business = selected === "business" || selected === "small-business";
  function change(key: string, value: string | string[]) {
    setDetails((old) => ({ ...old, [key]: value }));
  }
  const label = (en: string, ru: string) => t(en, ru);
  function field(
    key: string,
    en: string,
    ru: string,
    type = "text",
    required = false,
    full = false,
  ) {
    const value = details[key];
    return (
      <label className={`field ${full ? "full" : ""}`}>
        {label(en, ru)}
        {required ? " *" : ""}
        <input
          name={key}
          type={type}
          required={required}
          maxLength={200}
          min={type === "number" ? 1 : undefined}
          value={typeof value === "string" ? value : ""}
          onChange={(e) => change(key, e.target.value)}
        />
      </label>
    );
  }
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (isQuote && step === 0) {
      if (!selected) {
        setError(t("Please select an insurance type.", "Выберите вид страхования."));
        return;
      }
      setStep(1);
      return;
    }
    if (isQuote && step === 1) {
      setStep(2);
      return;
    }
    const insuranceType = insuranceTypes.find((v) => v === selected);
    const input: InquiryInput = {
      kind,
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      language,
      consent: true,
      details,
      website: "",
      ...(insuranceType ? { insuranceType } : {}),
    };
    if (!consent || !inquirySchema.safeParse(input).success) {
      setError(
        t(
          "Please check the required fields, email, telephone number, and consent.",
          "Проверьте обязательные поля, почту, телефон и согласие.",
        ),
      );
      return;
    }
    setBusy(true);
    try {
      const response = await submit({ data: input });
      setReference(response.reference);
    } catch {
      setError(
        t(
          "We couldn’t submit your request. Please try again later. Your information is still here.",
          "Не удалось отправить заявку. Попробуйте позже. Ваши данные сохранены в форме.",
        ),
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <PageIntro
        title={
          isQuote
            ? t("Your protection starts here.", "Ваша защита начинается здесь.")
            : t("Let’s start a conversation.", "Давайте начнём разговор.")
        }
        description={
          isQuote
            ? t(
                "A few details. A more personal approach to insurance. Tell us what you need to protect.",
                "Несколько деталей — и индивидуальный подход к страхованию. Расскажите, что нужно защитить.",
              )
            : t(
                "Questions about coverage? Our team is here to help you take the next step with confidence.",
                "Есть вопросы о покрытии? Наша команда поможет сделать следующий шаг с уверенностью.",
              )
        }
        eyebrow={
          isQuote ? t("GET A QUOTE", "ПОЛУЧИТЬ РАСЧЁТ") : t("CONTACT DXP", "СВЯЗАТЬСЯ С DXP")
        }
      />
      <section className="section">
        <div className="container form-layout">
          <aside className="form-sidebar">
            <span className="eyebrow">DXP SERVICES INC.</span>
            <h2>
              {t("Real people.\nPersonal protection.", "Настоящие люди.\nИндивидуальная защита.")}
            </h2>
            <p>
              {t(
                "Our multilingual team will review your needs and help you explore the right insurance options.",
                "Наша многоязычная команда рассмотрит ваши потребности и поможет подобрать страхование.",
              )}
            </p>
            <ul>
              <li>
                <ShieldCheck />
                {t("Licensed insurance brokerage", "Лицензированный страховой брокер")}
              </li>
              <li>
                <Globe2 />
                {t("Serving all 50 US states", "Обслуживаем все 50 штатов")}
              </li>
              <li>
                <Handshake />
                {t("Six languages. Personal guidance.", "Шесть языков. Личная помощь.")}
              </li>
            </ul>
            {!isQuote && (
              <div className="contact-details">
                {[
                  {
                    Icon: Phone,
                    title: t("Phone", "Телефон"),
                    value: company.phone,
                    href: company.phone ? `tel:${company.phone}` : "",
                  },
                  {
                    Icon: Mail,
                    title: t("Email", "Электронная почта"),
                    value: company.email,
                    href: company.email ? `mailto:${company.email}` : "",
                  },
                  {
                    Icon: MapPin,
                    title: t("Business address", "Адрес компании"),
                    value: company.address,
                    href: "",
                  },
                  {
                    Icon: Instagram,
                    title: t("Social media", "Социальные сети"),
                    value: company.instagram,
                    href: company.instagram,
                  },
                ].map((c) => (
                  <div className="contact-detail" key={c.title}>
                    <c.Icon />
                    <div>
                      <h3>{c.title}</h3>
                      {c.value ? (
                        c.href ? (
                          <a href={c.href}>{c.value}</a>
                        ) : (
                          <p>{c.value}</p>
                        )
                      ) : (
                        <p>{t("Details awaiting confirmation", "Данные ожидают подтверждения")}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </aside>
          <div className="form-panel">
            {reference ? (
              <div className="confirmation">
                <CheckCircle2 />
                <h2>{t("Your request has been received.", "Ваша заявка получена.")}</h2>
                <p>
                  {t(
                    "Thank you. Your information has been securely saved for the DXP team to review.",
                    "Спасибо. Ваши данные защищённо сохранены для рассмотрения командой DXP.",
                  )}
                </p>
                <div className="receipt">
                  <p>
                    {t("Request reference", "Номер заявки")}: <strong>{reference}</strong>
                  </p>
                  <p>{service?.title[language] ?? t("Contact request", "Обращение")}</p>
                  <p>
                    {contact.name} · {contact.email}
                  </p>
                </div>
                <p>
                  {t(
                    "Submitting a request does not activate insurance coverage.",
                    "Отправка заявки не активирует страховое покрытие.",
                  )}
                </p>
                <Button variant="premium" size="premium" asChild>
                  <Link to="/">
                    {t("Back to Home", "На главную")}
                    <ArrowRight />
                  </Link>
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                {isQuote && (
                  <div className="progress-steps" aria-label={t("Quote progress", "Этапы заявки")}>
                    {[
                      t("01  Insurance type", "01  Вид страхования"),
                      t("02  Your needs", "02  Ваши потребности"),
                      t("03  Contact details", "03  Контакты"),
                    ].map((s, i) => (
                      <span className={`progress-step ${i <= step ? "current" : ""}`} key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                )}
                {isQuote && step === 0 ? (
                  <>
                    <h2>{t("What would you like to protect?", "Что вы хотите защитить?")}</h2>
                    <p className="form-subtitle">
                      {t(
                        "Choose the insurance that fits your needs.",
                        "Выберите подходящий вид страхования.",
                      )}
                    </p>
                    <div className="type-grid">
                      {services.map((s) => {
                        const Icon = serviceIcons[s.icon];
                        return (
                          <Button
                            type="button"
                            variant="ghost"
                            className={`type-option ${selected === s.slug ? "chosen" : ""}`}
                            key={s.slug}
                            aria-pressed={selected === s.slug}
                            onClick={() => {
                              setSelected(s.slug);
                              setDetails({});
                            }}
                          >
                            <Icon />
                            {s.title[language]}
                          </Button>
                        );
                      })}
                    </div>
                  </>
                ) : isQuote && step === 1 ? (
                  <>
                    <h2>{service?.title[language]}</h2>
                    <p className="form-subtitle">
                      {t(
                        "Help us understand your coverage needs.",
                        "Помогите нам понять ваши потребности.",
                      )}
                    </p>
                    <div className="field-grid">
                      <label className="field">
                        {t("State *", "Штат *")}
                        <select
                          required
                          name="state"
                          value={typeof details["state"] === "string" ? details["state"] : ""}
                          onChange={(e) => change("state", e.target.value)}
                        >
                          <option value="">{t("Select your state", "Выберите штат")}</option>
                          {states.map((s) => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                      </label>
                      {field("startDate", "Desired start date", "Желаемая дата начала", "date")}
                      {truck && (
                        <>
                          {field("company", "Business name", "Название компании", "text", true)}
                          {field(
                            "dot",
                            "USDOT / MC number (if available)",
                            "Номер USDOT / MC (если есть)",
                          )}
                          {field(
                            "vehicles",
                            "Number of trucks",
                            "Количество грузовиков",
                            "number",
                            true,
                          )}
                          {field("cargo", "Cargo type", "Вид груза", "text", true)}
                        </>
                      )}
                      {business && (
                        <>
                          {field("company", "Business name", "Название компании", "text", true)}
                          {field(
                            "industry",
                            "Industry / business activity",
                            "Отрасль / вид деятельности",
                            "text",
                            true,
                          )}
                          {field(
                            "employees",
                            "Number of employees",
                            "Количество сотрудников",
                            "number",
                          )}
                          {field(
                            "property",
                            "Property or equipment to insure",
                            "Имущество или оборудование",
                          )}
                        </>
                      )}
                      {selected === "personal-auto" && (
                        <>
                          {field(
                            "vehicle",
                            "Vehicle year, make, and model",
                            "Год, марка и модель автомобиля",
                            "text",
                            true,
                          )}
                          {field(
                            "drivers",
                            "Number of drivers",
                            "Количество водителей",
                            "number",
                            true,
                          )}
                        </>
                      )}
                      {selected === "life" && (
                        <>
                          {field("age", "Age", "Возраст", "number", true)}
                          {field("goal", "Protection goals", "Цели страхования", "text", true)}
                        </>
                      )}
                      {selected === "personal" &&
                        field(
                          "items",
                          "What would you like to insure?",
                          "Что вы хотите застраховать?",
                          "text",
                          true,
                          true,
                        )}
                      <div className="field full">
                        <span>{t("Interested in coverage for", "Интересующее покрытие")}</span>
                        <div className="coverage-options">
                          {service?.coverages.map((c) => (
                            <label key={c}>
                              <input
                                type="checkbox"
                                checked={
                                  Array.isArray(details["coverages"]) &&
                                  details["coverages"].includes(c)
                                }
                                onChange={(e) => {
                                  const old = Array.isArray(details["coverages"])
                                    ? details["coverages"]
                                    : [];
                                  change(
                                    "coverages",
                                    e.target.checked ? [...old, c] : old.filter((v) => v !== c),
                                  );
                                }}
                              />
                              {coverage[c][language]}
                            </label>
                          ))}
                        </div>
                      </div>
                      <label className="field full">
                        {t("Additional information", "Дополнительная информация")}
                        <textarea
                          maxLength={3000}
                          value={typeof details["notes"] === "string" ? details["notes"] : ""}
                          onChange={(e) => change("notes", e.target.value)}
                        />
                      </label>
                    </div>
                  </>
                ) : (
                  <>
                    <h2>
                      {isQuote
                        ? t("How can we reach you?", "Как с вами связаться?")
                        : t("Send us a message", "Отправьте сообщение")}
                    </h2>
                    <p className="form-subtitle">
                      {t(
                        "Your details stay private. No obligation to purchase.",
                        "Ваши данные конфиденциальны. Покупка не обязательна.",
                      )}
                    </p>
                    <div className="field-grid">
                      <label className="field full">
                        {t("Full name *", "Полное имя *")}
                        <input
                          autoComplete="name"
                          name="name"
                          required
                          minLength={2}
                          maxLength={120}
                          value={contact.name}
                          onChange={(e) => setContact({ ...contact, name: e.target.value })}
                        />
                      </label>
                      <label className="field">
                        {t("Email *", "Электронная почта *")}
                        <input
                          autoComplete="email"
                          name="email"
                          type="email"
                          required
                          maxLength={254}
                          value={contact.email}
                          onChange={(e) => setContact({ ...contact, email: e.target.value })}
                        />
                      </label>
                      <label className="field">
                        {t("Phone *", "Телефон *")}
                        <input
                          autoComplete="tel"
                          name="phone"
                          type="tel"
                          required
                          minLength={7}
                          maxLength={30}
                          value={contact.phone}
                          onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                        />
                      </label>
                      <label className="field full">
                        {t("Preferred language", "Предпочтительный язык")}
                        <select
                          value={
                            typeof details["preferredLanguage"] === "string"
                              ? details["preferredLanguage"]
                              : ""
                          }
                          onChange={(e) => change("preferredLanguage", e.target.value)}
                        >
                          <option value="">{t("Select a language", "Выберите язык")}</option>
                          {languages.map(([en, ru]) => (
                            <option value={en} key={en}>
                              {t(en, ru)}
                            </option>
                          ))}
                        </select>
                      </label>
                      {!isQuote && (
                        <label className="field full">
                          {t("Your message *", "Ваше сообщение *")}
                          <textarea
                            required
                            maxLength={3000}
                            value={typeof details["message"] === "string" ? details["message"] : ""}
                            onChange={(e) => change("message", e.target.value)}
                          />
                        </label>
                      )}
                    </div>
                    <label className="consent">
                      <input
                        type="checkbox"
                        required
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                      />
                      <span>
                        {t(
                          "I agree to be contacted about this request and to the",
                          "Согласен на связь по этой заявке и принимаю",
                        )}{" "}
                        <Link to="/privacy" className="text-primary">
                          {t("Privacy Policy", "Политику конфиденциальности")}
                        </Link>
                        .{" "}
                        {t(
                          "This does not consent to marketing SMS.",
                          "Это не согласие на рекламные SMS.",
                        )}
                      </span>
                    </label>
                  </>
                )}
                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}
                <div className="form-buttons">
                  {isQuote && step > 0 ? (
                    <Button
                      type="button"
                      variant="glass"
                      size="premium"
                      onClick={() => {
                        setStep(step - 1);
                        setError("");
                      }}
                      disabled={busy}
                    >
                      <ArrowLeft />
                      {t("Back", "Назад")}
                    </Button>
                  ) : (
                    <span />
                  )}
                  <Button type="submit" variant="premium" size="premium" disabled={busy}>
                    {busy
                      ? t("Submitting…", "Отправляем…")
                      : isQuote && step < 2
                        ? t("Continue", "Продолжить")
                        : t("Submit Request", "Отправить заявку")}
                    <ArrowRight />
                  </Button>
                </div>
                <p className="disclaimer">
                  {t(
                    "A request is not a policy. Do not include sensitive medical or payment information.",
                    "Заявка не является полисом. Не указывайте медицинские или платёжные данные.",
                  )}
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
