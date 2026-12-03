import type { EmbassyMessages } from "@/components/embassy/i18n";

/**
 * English text for the Paris embassy page. This is the source of truth: every other language file must
 * provide exactly these keys (TypeScript checks this via the `Messages` type).
 * "TBC" keys are review markers shown highlighted in yellow until the Embassy confirms the content.
 */
export const en = {
  "meta.title": "Embassy of the Republic of Sierra Leone in France",
  lang: "Language",
  /** Banner shown on machine/draft translations; empty for reviewed languages. */
  tr: "",
  draft: "DRAFT FOR REVIEW. Items highlighted in yellow must be confirmed by the Embassy before this site goes live.",

  brand: "Embassy of Sierra Leone in France",
  "brand.city": "Paris",
  "nav.label": "Main",
  "nav.about": "About",
  "nav.consular": "Consular",
  "nav.invest": "Trade and investment",
  "nav.diaspora": "Diaspora",
  "nav.photos": "Photos",
  "nav.news": "News",
  "nav.contact": "Contact",

  "hero.eyebrow": "Republic of Sierra Leone",
  "hero.title": "Embassy of the Republic of Sierra Leone in France",
  "hero.lead": "Serving Sierra Leoneans in France, and building trade, investment and friendship between our two nations.",
  "hero.ctaConsular": "Consular services",
  "hero.ctaInvest": "Invest in Sierra Leone",
  "hero.motto": "Unity · Freedom · Justice",
  creditFirstLady: "Photo: Office of the First Lady",

  "about.kicker": "About the Embassy",
  "about.title": "A new mission in Paris",
  "about.intro":
    "The Embassy of Sierra Leone in Paris began operations in 2025, after His Excellency Dr Mohamed Kanja Sesay presented copies of his letters of credence to the French Ministry of Foreign Affairs. It is Sierra Leone's first resident embassy in France in many years.",
  "about.featureCaption": "Presentation of letters of credence in Paris.",
  "about.featureTbc": "Confirm caption and credit",
  "about.diplomacy.title": "Diplomacy",
  "about.diplomacy.body": "Strengthening political and economic ties between Sierra Leone and France.",
  "about.trade.title": "Trade and investment",
  "about.trade.body": "Connecting French businesses and investors with opportunities in Sierra Leone.",
  "about.citizens.title": "Citizens and diaspora",
  "about.citizens.body": "Consular support for Sierra Leoneans living in, or travelling to, France.",

  "amb.portraitTbc": "Official portrait of His Excellency",
  "amb.kicker": "Welcome from the Ambassador",
  "amb.draftTbc": "Draft for His Excellency's approval:",
  "amb.quote":
    "Welcome to the Embassy of the Republic of Sierra Leone in France. Our doors are open to Sierra Leoneans who call France home, to French friends who wish to visit our country, and to businesses ready to invest in a young, ambitious nation. We look forward to serving you.",
  "amb.name": "H.E. Dr Mohamed Kanja Sesay",
  "amb.title": "Ambassador of the Republic of Sierra Leone to France",
  "amb.titleTbc": "(confirm full title and other accreditations)",

  "consular.kicker": "Consular services",
  "consular.title": "How we can help",
  "consular.intro":
    "Please contact the Embassy before visiting. Fees, documents and processing times below are being confirmed and will be published shortly.",
  "consular.visa.title": "Visas to Sierra Leone",
  "consular.visa.body":
    "Visa applications are made online through the Sierra Leone Immigration Department. You receive an application ID once your payment and application are approved.",
  "consular.visa.link": "Apply at slid.gov.sl",
  "consular.passports.title": "Passports",
  "consular.passports.body": "New passports, renewals and replacements for Sierra Leonean nationals living in France.",
  "consular.passports.requirements": "How to apply: online at slid.gov.sl, with a biometrics appointment. Confirm the documents and process for France",
  "consular.passports.fees": "US$100 for a new passport or renewal (Immigration Department rate). Confirm the fee in euros and how to pay",
  "consular.passports.time": "About 10 working days (Immigration Department). Confirm the time for applications from France",
  "consular.emergency.title": "Emergency travel documents",
  "consular.emergency.body": "For nationals whose passport has been lost, stolen or has expired and who need to travel home.",
  "consular.emergency.tbc": "Sierra Leone issues an Emergency Travel Certificate in 3 working days. Confirm whether the Embassy issues it, and the requirements and fee",
  "consular.legal.title": "Legalisation and certificates",
  "consular.legal.body": "Legalisation of documents, and letters and certificates for nationals.",
  "consular.legal.tbc": "Confirm which documents the Embassy handles",
  "consular.scam.title": "Beware of scams.",
  "consular.scam.body":
    "The Sierra Leone Immigration Department has warned of fraudulent visa websites. Apply only through slid.gov.sl. Embassy staff will never ask you to pay into a personal account.",

  "invest.kicker": "Trade, investment and tourism",
  "invest.title": "Discover Sierra Leone",
  "invest.intro": "A young nation rich in minerals, fertile land, ocean and rainforest, open for partnership with France.",
  "invest.stat1.value": "No. 1",
  "invest.stat1.label": "Sierra Leone is France's top supplier of titanium ore",
  "invest.stat2.label": "of the population is under 35",
  "invest.stat3.label": "Gola-Tiwai, home to pygmy hippos and chimpanzees, is a World Heritage site",
  "invest.invest.title": "Invest",
  "invest.invest.body":
    "Mining, agriculture, energy, fisheries, tourism and digital services. The Sierra Leone Investment and Export Promotion Agency is the official first stop for investors.",
  "invest.visit.title": "Visit",
  "invest.visit.body": "White sand beaches near Freetown, rainforest parks, river islands and a warm Salone welcome.",
  "invest.talk.title": "Talk to the Embassy",
  "invest.talk.body": "French companies exploring Sierra Leone can contact the Embassy for introductions and guidance.",
  "invest.talk.link": "Get in touch",

  "diaspora.kicker": "Diaspora",
  "diaspora.title": "Sierra Leoneans in France, register with us",
  "diaspora.body": "Registering helps the Embassy reach you with news and events, and support you in an emergency.",
  "diaspora.tbc":
    "Before launch: connect this form to the Embassy's inbox or a secure form service, and add a privacy notice in line with GDPR.",
  "form.name": "Full name",
  "form.email": "Email",
  "form.phone": "Phone",
  "form.city": "City in France",
  "form.submit": "Register",
  "form.demoAlert": "Demo form. It will be switched on at launch.",
  "form.sent": "Thank you. Your message has been received.",
  "form.error": "Sorry, something went wrong. Please try again or email the Embassy.",

  "photos.kicker": "Photos",
  "photos.title": "The Embassy at work",
  "photos.tbc": "Captions, names and photo credits to be confirmed by the Embassy before launch.",
  "photos.official": "Official engagements",
  "photos.community": "With our community",
  "photo.official01": "An official visit in Paris.",
  "photo.official02": "Talks with French partners.",
  "photo.official03": "An official reception in Paris.",
  "photo.official04": "Leaving an official visit in Paris.",
  "photo.official05": "Welcoming guests at the Embassy.",
  "photo.official06": "A meeting at the Embassy.",
  "photo.official07": "A delegation at the Embassy.",
  "photo.official08": "A meeting in Paris.",
  "photo.official09": "A reception hosted by the Embassy of Liberia in Paris.",
  "photo.official10": "With partners at the Embassy of Liberia.",
  "photo.official11": "Between meetings in Paris.",
  "photo.official12": "A Sierra Leone event in Paris.",
  "photo.community01": "A celebration with the Sierra Leonean community.",
  "photo.community02": "Arriving at a community celebration.",
  "photo.community03": "Celebrating together in France.",

  "news.kicker": "News",
  "news.title": "From the Embassy",
  "news.item1.title": "Sierra Leone opens its Embassy in Paris",
  "news.item1.body":
    "Ambassador Dr Mohamed Kanja Sesay presented copies of his letters of credence to the French Ministry of Foreign Affairs, and the Embassy began operations.",
  "news.item2.date": "November 2026",
  "news.item2.title": "The Embassy launches its website and social media",
  "news.item2.body": "Follow the Embassy online for consular updates, events and opportunities.",
  "news.item3.dateTbc": "Date",
  "news.item3.titleTbc": "Next news item",
  "news.item3.body": "Add a recent visit, event or announcement approved by the Embassy.",

  "contact.kicker": "Contact",
  "contact.title": "Visit or write to us",
  "contact.address": "Address",
  "contact.maps": "Open in maps",
  "contact.email": "E-mail",
  "contact.emailTbc": "Confirm which addresses to publish, and add a consular inbox",
  "contact.general": "General enquiries",
  "contact.phone": "Telephone",
  "contact.phoneTbc": "Number found online, to be confirmed",
  "contact.hours": "Opening hours",
  "contact.days.monThu": "Monday – Thursday",
  "contact.days.fri": "Friday",
  "contact.days.weekend": "Saturday – Sunday",
  "contact.closed": "Closed",
  "contact.hoursTbc": "Hours found online: confirm office and consular hours",
  "contact.head": "Head of Chancery",
  "contact.headName": "Mr Samuel Alie Kargbo",
  "contact.headRole": "Minister Counsellor",
  "contact.follow.title": "Follow the Embassy",
  "contact.follow.body": "Official accounts only. Links will go live as each account is verified.",

  "footer.allMissions": "All Sierra Leone missions",
  "footer.immigration": "Immigration",
  "footer.by": "Embassy of Sierra Leone, Paris. Website by Alluvium.",
};

// The shared embassy sections (header, hero, consular, invest, diaspora, footer) need all their keys here.
en satisfies EmbassyMessages;

export type MessageKey = keyof typeof en;
export type Messages = Record<MessageKey, string>;
