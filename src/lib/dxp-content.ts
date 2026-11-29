import highway from "@/assets/dxp-natural-highway.jpg";
import fleet from "@/assets/dxp-natural-fleet.jpg";
import operator from "@/assets/dxp-natural-operator.jpg";
import small from "@/assets/dxp-natural-small.jpg";
import auto from "@/assets/dxp-natural-auto.jpg";
import business from "@/assets/dxp-natural-business.jpg";
import life from "@/assets/dxp-natural-life.jpg";
import personal from "@/assets/dxp-natural-personal.jpg";
import consultation from "@/assets/dxp-natural-consultation.jpg";
export const images = {
  highway: highway,
  fleet: fleet,
  operator: operator,
  small: small,
  auto: auto,
  business: business,
  life: life,
  personal: personal,
  consultation: consultation,
};
export const company = {
  name: "DXP Services Inc.",
  phone: "",
  email: "",
  address: "",
  instagram: "",
};
export const facts = {
  states: 50,
  experience: 2,
  professionals: 11,
  languages: ["English", "Russian", "Uzbek", "Turkish", "Ukrainian", "Kazakh"],
};
export type Bilingual = { en: string; ru: string };
const b = (en: string, ru: string): Bilingual => ({ en, ru });
export const coverage = {
  commercial: b("Commercial Auto", "Коммерческое авто"),
  cargo: b("Motor Truck Cargo", "Страхование груза"),
  physical: b("Physical Damage", "Ущерб транспортному средству"),
  liability: b("General Liability", "Общая ответственность"),
  trailer: b("Trailer Interchange", "Страхование чужих прицепов"),
  nontrucking: b("Non-Trucking Liability", "Ответственность вне коммерческих перевозок"),
  workers: b("Workers’ Compensation", "Страхование работников"),
  bop: b("Business Owners Policy (BOP)", "Комплексный полис для бизнеса (BOP)"),
  property: b("Commercial Property", "Коммерческое имущество"),
  professional: b("Professional Liability", "Профессиональная ответственность"),
  personalauto: b("Personal Auto", "Личное авто"),
  motorcycle: b("Motorcycle", "Мотоцикл"),
  renters: b("Renters", "Имущество арендаторов"),
  yachts: b("Yachts", "Яхты"),
  valuables: b("High-Value Personal Property", "Ценное личное имущество"),
  life: b("Life Insurance", "Страхование жизни"),
};
export type CoverageKey = keyof typeof coverage;
export const coverageDescriptions: Record<CoverageKey, Bilingual> = {
  commercial: b(
    "Protection for commercial vehicles against accidents and third-party claims. Coverage can help meet applicable transportation requirements.",
    "Защита коммерческого транспорта при авариях и претензиях третьих лиц. Покрытие может помочь выполнить требования к перевозчикам.",
  ),
  cargo: b(
    "Protect your customers’ goods in transit against covered damage, theft, and unexpected events.",
    "Защитите груз клиентов в пути от предусмотренных полисом повреждений, кражи и непредвиденных событий.",
  ),
  physical: b(
    "Coverage for damage to your vehicle from covered collisions, weather events, theft, and other risks.",
    "Покрытие ущерба транспорту при предусмотренных полисом столкновениях, погодных явлениях, краже и других рисках.",
  ),
  liability: b(
    "Protection against covered third-party bodily injury and property damage claims arising from your operations.",
    "Защита при предусмотренных полисом претензиях третьих лиц за вред здоровью и ущерб имуществу в связи с вашей деятельностью.",
  ),
  trailer: b(
    "Coverage for physical damage to non-owned trailers used under a trailer interchange agreement.",
    "Покрытие физического ущерба чужим прицепам, используемым по соглашению об обмене прицепами.",
  ),
  nontrucking: b(
    "Liability protection for eligible non-business use of a truck outside dispatch. Eligibility and exclusions depend on the policy.",
    "Защита ответственности при допустимом некоммерческом использовании грузовика вне задания диспетчера. Условия и исключения зависят от полиса.",
  ),
  workers: b(
    "Coverage for eligible work-related injuries and illnesses, subject to state requirements and policy terms.",
    "Покрытие травм и заболеваний, связанных с работой, согласно требованиям штата и условиям полиса.",
  ),
  bop: b(
    "Combine eligible business property and liability protections in a coordinated business owners policy.",
    "Объедините страхование имущества и ответственности в комплексном полисе для владельцев бизнеса.",
  ),
  property: b(
    "Protection for covered damage to your business premises, equipment, and property.",
    "Защита помещений, оборудования и имущества бизнеса от предусмотренных полисом рисков.",
  ),
  professional: b(
    "Protection against eligible claims involving errors, omissions, or negligence in professional services.",
    "Защита при допустимых претензиях, связанных с ошибками, упущениями или небрежностью в профессиональных услугах.",
  ),
  personalauto: b(
    "Explore liability, collision, and comprehensive options tailored to your vehicle and driving needs.",
    "Выберите страхование ответственности, столкновений и других рисков с учётом вашего автомобиля и потребностей.",
  ),
  motorcycle: b(
    "Explore protection for your motorcycle, your liability, and eligible riding risks.",
    "Подберите защиту мотоцикла, ответственности и допустимых рисков во время поездок.",
  ),
  renters: b(
    "Coverage options for your personal belongings and eligible liability risks as a renter.",
    "Варианты страхования личного имущества и допустимых рисков ответственности арендатора.",
  ),
  yachts: b(
    "Explore specialized coverage for your vessel and eligible boating liability risks.",
    "Подберите специализированное покрытие для судна и допустимых рисков ответственности на воде.",
  ),
  valuables: b(
    "Discuss tailored protection for valuable belongings, subject to appraisal and policy requirements.",
    "Обсудите индивидуальную защиту ценных вещей с учётом оценки и требований полиса.",
  ),
  life: b(
    "Explore life insurance options that support your loved ones’ financial future. Eligibility and benefits depend on the selected policy.",
    "Рассмотрите страхование жизни для финансовой защиты близких. Условия и выплаты зависят от выбранного полиса.",
  ),
};
export const services: {
  slug: string;
  title: Bilingual;
  short: Bilingual;
  description: Bilingual;
  image: string;
  icon: "truck" | "business" | "auto" | "life";
  coverages: CoverageKey[];
}[] = [
  {
    slug: "trucking",
    title: b("Trucking Insurance", "Страхование грузоперевозок"),
    short: b(
      "Keep your business moving. We’ve got the road ahead covered.",
      "Ваш бизнес в движении. Мы поможем защитить путь впереди.",
    ),
    description: b(
      "From a single truck to an established fleet, we help you find coverage that fits your operation. We welcome new ventures and hard-to-place risks, with support from MC to Safety.",
      "От одного грузовика до крупного автопарка — мы поможем подобрать покрытие под вашу деятельность. Работаем с новыми компаниями и сложными рисками, предоставляя поддержку от MC до Safety.",
    ),
    image: fleet,
    icon: "truck",
    coverages: ["commercial", "cargo", "physical", "liability", "trailer", "nontrucking"],
  },
  {
    slug: "owner-operators",
    title: b("Owner Operator Insurance", "Страхование владельцев-операторов"),
    short: b(
      "Independent on the road. Never alone when it matters.",
      "Самостоятельность на дороге. Поддержка в нужный момент.",
    ),
    description: b(
      "Your truck is your livelihood. We help independent owner-operators explore reliable coverage suited to their vehicle, cargo, and business requirements.",
      "Ваш грузовик — основа вашего дохода. Мы помогаем независимым владельцам-операторам подобрать защиту транспорта, груза и бизнеса.",
    ),
    image: operator,
    icon: "truck",
    coverages: ["commercial", "cargo", "physical", "liability", "nontrucking"],
  },
  {
    slug: "small-business",
    title: b("Small Business Insurance", "Страхование малого бизнеса"),
    short: b(
      "Big protection for the business you’re building.",
      "Надёжная защита бизнеса, который вы создаёте.",
    ),
    description: b(
      "Protect the work you’ve put into your business. Explore coordinated coverage for your property, people, and professional responsibilities.",
      "Защитите то, что вы вложили в свой бизнес. Подберите комплексное покрытие для имущества, сотрудников и профессиональной ответственности.",
    ),
    image: small,
    icon: "business",
    coverages: ["liability", "workers", "bop", "property", "professional"],
  },
  {
    slug: "personal-auto",
    title: b("Personal Auto Insurance", "Страхование личного авто"),
    short: b(
      "Everyday journeys. Extraordinary peace of mind.",
      "Повседневные поездки. Уверенность на каждом пути.",
    ),
    description: b(
      "Whether it’s your daily commute or the next road trip, explore auto coverage built around your driving needs and budget.",
      "Для ежедневных поездок и дальних путешествий — подберите автострахование с учётом ваших потребностей и бюджета.",
    ),
    image: auto,
    icon: "auto",
    coverages: ["personalauto", "physical", "liability"],
  },
  {
    slug: "business",
    title: b("Business Insurance", "Страхование бизнеса"),
    short: b(
      "Protect your people, your property, and your next chapter.",
      "Защитите сотрудников, имущество и будущее бизнеса.",
    ),
    description: b(
      "Businesses face different risks at every stage. We help you evaluate coverage for operations, employees, property, and professional services.",
      "На каждом этапе бизнес сталкивается с разными рисками. Мы поможем оценить покрытие для деятельности, сотрудников, имущества и профессиональных услуг.",
    ),
    image: business,
    icon: "business",
    coverages: ["liability", "workers", "bop", "property", "professional"],
  },
  {
    slug: "life",
    title: b("Life Insurance", "Страхование жизни"),
    short: b("For the people who mean everything to you.", "Для тех, кто значит для вас всё."),
    description: b(
      "Plan for the people you care about. We help you explore life insurance options and choose protection suited to your family’s financial needs.",
      "Позаботьтесь о тех, кто вам дорог. Мы поможем рассмотреть страхование жизни и подобрать защиту с учётом финансовых потребностей семьи.",
    ),
    image: life,
    icon: "life",
    coverages: ["life"],
  },
  {
    slug: "personal",
    title: b("Personal Insurance", "Личное страхование"),
    short: b(
      "Life is personal. Your protection should be, too.",
      "Жизнь индивидуальна. Её защита тоже должна быть такой.",
    ),
    description: b(
      "From your vehicle to your valuable possessions, explore protection that reflects the way you live and what matters most to you.",
      "От автомобиля до ценных вещей — выберите защиту, которая соответствует вашему образу жизни и тому, что для вас важнее всего.",
    ),
    image: personal,
    icon: "life",
    coverages: ["personalauto", "motorcycle", "renters", "yachts", "valuables", "life"],
  },
];
export const advantages = [
  {
    title: b("Licensed. Reliable. On your side.", "Лицензия. Надёжность. На вашей стороне."),
    description: b(
      "A licensed insurance brokerage focused on finding coverage for your needs.",
      "Лицензированный страховой брокер, ориентированный на ваши потребности.",
    ),
  },
  {
    title: b("All 50 states. One trusted partner.", "50 штатов. Один надёжный партнёр."),
    description: b(
      "Nationwide service wherever the road, your business, or life takes you.",
      "Обслуживание по всей стране, куда бы ни привели дорога, бизнес или жизнь.",
    ),
  },
  {
    title: b("Your language. Your peace of mind.", "Ваш язык. Ваше спокойствие."),
    description: b(
      "11 professionals. Six languages. A team that understands your world.",
      "11 специалистов. Шесть языков. Команда, которая вас понимает.",
    ),
  },
  {
    title: b("More support. Minimal service fee.", "Больше поддержки. Минимальный сервисный сбор."),
    description: b(
      "Personal guidance, business solutions, and trucking support from MC to Safety.",
      "Индивидуальная помощь, решения для бизнеса и поддержка перевозчиков от MC до Safety.",
    ),
  },
];
export const faqs = [
  {
    q: b("Do you provide insurance in my state?", "Вы предоставляете страхование в моём штате?"),
    a: b(
      "Yes. DXP Services Inc. serves clients across all 50 US states. Coverage availability and terms vary by insurer, state, and individual circumstances.",
      "Да. DXP Services Inc. обслуживает клиентов во всех 50 штатах США. Доступность и условия покрытия зависят от страховщика, штата и обстоятельств.",
    ),
  },
  {
    q: b("Can you help new trucking companies?", "Вы помогаете новым транспортным компаниям?"),
    a: b(
      "Yes. We welcome new ventures, owner-operators, and clients with hard-to-place risks. Tell us about your operation so we can explore suitable options.",
      "Да. Мы работаем с новыми компаниями, владельцами-операторами и сложными рисками. Расскажите о вашей деятельности, и мы рассмотрим подходящие варианты.",
    ),
  },
  {
    q: b("What information do I need for a quote?", "Какие данные нужны для расчёта?"),
    a: b(
      "Start with your contact details, state, and insurance needs. For trucking, include your USDOT or MC number if available, number of vehicles, and cargo type. We may request additional information to assess coverage.",
      "Укажите контакты, штат и потребности. Для грузоперевозок добавьте USDOT или MC, если есть, количество машин и вид груза. Для оценки покрытия могут понадобиться дополнительные данные.",
    ),
  },
  {
    q: b("Which languages does your team speak?", "На каких языках говорит ваша команда?"),
    a: b(
      "Our team supports English, Russian, Uzbek, Turkish, Ukrainian, and Kazakh. Select your preferred language in your request.",
      "Наша команда говорит на английском, русском, узбекском, турецком, украинском и казахском. Укажите предпочтительный язык в заявке.",
    ),
  },
  {
    q: b(
      "Does submitting a quote request start my coverage?",
      "Начинается ли покрытие после отправки заявки?",
    ),
    a: b(
      "No. A quote request is not an insurance policy and does not bind coverage. Coverage begins only when confirmed by the insurer under the agreed policy terms.",
      "Нет. Заявка не является страховым полисом и не активирует покрытие. Покрытие начинается только после подтверждения страховщиком согласно условиям полиса.",
    ),
  },
];
export function pageHead(title: string, description: string, image?: string) {
  return {
    meta: [
      { title: `${title} | DXP Services Inc.` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | DXP Services Inc.` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image?.startsWith("https://")
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
  };
}
