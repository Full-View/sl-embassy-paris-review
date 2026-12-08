import type { EmbassyMessages, SharedConsularMessages } from "@/components/embassy/i18n";

/**
 * English text for the Brussels embassy page. This is the source of truth: every other language file must
 * provide exactly these keys (TypeScript checks this via the `Messages` type).
 * "TBC" keys are review markers shown highlighted in yellow until the Embassy confirms the content.
 */
export const en = {
  "meta.title": "Embassy of the Republic of Sierra Leone in Brussels",
  lang: "Language",
  /** Banner shown on machine/draft translations; empty for reviewed languages. */
  tr: "",
  draft: "DRAFT REDESIGN FOR REVIEW. Items highlighted in yellow must be confirmed by the Embassy before this site goes live.",

  brand: "Embassy of Sierra Leone in Brussels",
  "brand.city": "Brussels · EU",
  "nav.label": "Main",
  "nav.about": "About",
  "nav.consular": "Consular",
  "nav.invest": "Trade and investment",
  "nav.diaspora": "Diaspora",
  "nav.news": "News",
  "nav.contact": "Contact",

  "hero.eyebrow": "Republic of Sierra Leone",
  "hero.title": "Embassy of the Republic of Sierra Leone in Brussels",
  "hero.lead":
    "Representing Sierra Leone to Belgium, the European Union, the Netherlands, Luxembourg, Greece and the Holy See.",
  "hero.ctaConsular": "Consular services",
  "hero.ctaInvest": "Invest in Sierra Leone",
  "hero.motto": "Unity · Freedom · Justice",

  "about.kicker": "About the Embassy",
  "about.title": "One mission, six accreditations",
  "about.intro":
    "From Brussels, the Embassy represents Sierra Leone across Western Europe and to the European Union. His Excellency the Ambassador has presented his credentials in all six.",
  "acc.count": "accreditations, one embassy",
  "acc.host": "Host country",
  "acc.be.flag": "Flag of Belgium",
  "acc.be.name": "Kingdom of Belgium",
  "acc.be.date": "18 June 2025",
  "acc.be.cred": "Credentials presented to King Philippe",
  "acc.eu.flag": "Flag of the European Union",
  "acc.eu.name": "European Union",
  "acc.eu.date": "6 May 2026",
  "acc.eu.cred": "Credentials presented to the Presidents of the European Commission and the European Council",
  "acc.nl.flag": "Flag of the Netherlands",
  "acc.nl.name": "Kingdom of the Netherlands",
  "acc.nl.date": "21 January 2026",
  "acc.nl.cred": "Credentials presented to King Willem-Alexander",
  "acc.nl.extra": "Also Permanent Representative to the OPCW in The Hague",
  "acc.lu.flag": "Flag of Luxembourg",
  "acc.lu.name": "Grand Duchy of Luxembourg",
  "acc.lu.date": "November 2025",
  "acc.lu.cred": "Credentials presented to the Grand Duke of Luxembourg",
  "acc.gr.flag": "Flag of Greece",
  "acc.gr.name": "Hellenic Republic",
  "acc.gr.date": "18 November 2025",
  "acc.gr.cred": "Credentials presented to the President of the Hellenic Republic in Athens",
  "acc.va.flag": "Flag of the Holy See",
  "acc.va.name": "The Holy See",
  "acc.va.date": "21 May 2026",
  "acc.va.cred": "Credentials presented to His Holiness Pope Leo XIV",

  "amb.portraitTbc": "Official portrait of His Excellency",
  "amb.kicker": "Welcome from the Ambassador",
  "amb.draftTbc": "Draft for His Excellency's approval:",
  "amb.quote":
    "Welcome to the Embassy of the Republic of Sierra Leone in Brussels. We serve Sierra Leoneans across Belgium, the Netherlands, Luxembourg and Greece, and we work with the European Union and our partners to bring investment, skills and opportunity home. Our door is open.",
  "amb.name": "H.E. Philip Bob Jusu",
  "amb.title":
    "Ambassador to the Kingdom of Belgium and the European Union, the Netherlands, Luxembourg, Greece and the Holy See",
  "amb.staff":
    "Deputy Ambassador: Mrs Asmaa James · Head of Chancery: Mr Jonathan Las-Lamin · Information Attaché: Ms Betty Milton",

  "consular.kicker": "Consular services",
  "consular.title": "How we can help",
  "consular.intro":
    "Please contact the Embassy before visiting. Fees, documents and processing times below are being confirmed and will be published shortly.",
  "consular.visa.title": "Visas to Sierra Leone",
  "consular.visa.body":
    "Visa applications are made online through the Sierra Leone Immigration Department. You receive an application ID once your payment and application are approved.",
  "consular.visa.link": "Apply at slid.gov.sl",
  "consular.passports.title": "Passports",
  "consular.passports.body": "New passports, renewals and replacements for Sierra Leonean nationals living in the region.",
  "consular.passports.requirements": "Requirements",
  "consular.passports.fees": "Fees and payment method",
  "consular.passports.time": "Processing time",
  "consular.emergency.title": "Emergency travel documents",
  "consular.emergency.body": "For nationals whose passport has been lost, stolen or has expired and who need to travel home.",
  "consular.emergency.tbc": "Confirm service, requirements and fee",
  "consular.legal.title": "Legalisation and certificates",
  "consular.legal.body": "Legalisation of documents, and letters and certificates for nationals.",
  "consular.legal.tbc": "Confirm which documents the Embassy handles",
  "consular.notice.title": "The chancery is being renovated.",
  "consular.notice.body":
    "Consular services run Monday to Friday, 10:00 to 13:00, on designated days. Completed forms can be left in the letterbox at the chancery between 10:00 and 15:00. Please call before you visit.",
  "consular.scam.title": "Beware of scams.",
  "consular.scam.body":
    "The Sierra Leone Immigration Department has warned of fraudulent visa websites. Apply only through slid.gov.sl. Embassy staff will never ask you to pay into a personal account.",

  "invest.kicker": "Trade, investment and tourism",
  "invest.title": "Discover Sierra Leone",
  "invest.intro": "A young nation rich in minerals, fertile land, ocean and rainforest, open for partnership with Europe.",
  "invest.stat1.value": "6",
  "invest.stat1.label": "countries and institutions served from Brussels, including the European Union",
  "invest.stat2.label": "of the population is under 35",
  "invest.stat3.label": "Gola-Tiwai, home to pygmy hippos and chimpanzees, is a World Heritage site",
  "invest.invest.title": "Invest",
  "invest.invest.body":
    "Mining, agriculture, energy, fisheries, tourism and digital services. The Sierra Leone Investment and Export Promotion Agency is the official first stop for investors.",
  "invest.visit.title": "Visit",
  "invest.visit.body": "White sand beaches near Freetown, rainforest parks, river islands and a warm Salone welcome.",
  "invest.talk.title": "Talk to the Embassy",
  "invest.talk.body":
    "Companies in Belgium, the Netherlands, Luxembourg and Greece can contact the Embassy for introductions and guidance.",
  "invest.talk.link": "Get in touch",

  "diaspora.kicker": "Diaspora",
  "diaspora.title": "Sierra Leoneans in Benelux and Greece, register with us",
  "diaspora.body": "Registering helps the Embassy reach you with news and events, and support you in an emergency.",
  "diaspora.tbc":
    "Before launch: connect this form to the Embassy's inbox or a secure form service, and add a privacy notice in line with GDPR.",
  "form.name": "Full name",
  "form.email": "Email",
  "form.phone": "Phone",
  "form.city": "City and country",
  "form.submit": "Register",
  "form.demoAlert": "Demo form. It will be switched on at launch.",
  "form.sent": "Thank you. Your message has been received.",
  "form.error": "Sorry, something went wrong. Please try again or email the Embassy.",

  "news.kicker": "News",
  "news.title": "From the Embassy",
  "news.item1.date": "21 May 2026",
  "news.item1.title": "Credentials presented to His Holiness Pope Leo XIV",
  "news.item1.body": "Ambassador Jusu formally presented his Letters of Credence in Vatican City.",
  "news.item2.date": "May 2026",
  "news.item2.title": "Credentials presented to the leaders of the European Union",
  "news.item2.body": "Received by the Presidents of the European Commission and the European Council.",
  "news.item3.date": "21 January 2026",
  "news.item3.title": "Credentials presented to King Willem-Alexander",
  "news.item3.body": "The Ambassador began his mission to the Kingdom of the Netherlands.",

  "contact.kicker": "Contact",
  "contact.title": "Visit or write to us",
  "contact.address": "Address",
  "contact.maps": "Open in maps",
  "contact.phone": "Telephone",
  "contact.email": "E-mail",
  "contact.emailTbc": "Confirm the main inbox: the current site also lists a Gmail address",
  "contact.ambOffice": "Ambassador's office",
  "contact.hours": "Consular hours",
  "contact.hoursValue": "Monday to Friday, 10:00 to 13:00, on designated days during renovation",
  "contact.follow.title": "Follow the Embassy",
  "contact.follow.body": "Official accounts only. Links go live as each account is confirmed.",
  "contact.honorary": "Honorary consuls also serve Sierra Leoneans in the region.",
  "contact.honoraryTbc": "Add list",

  "footer.allMissions": "All Sierra Leone missions",
  "footer.immigration": "Immigration",
  "footer.by": "Embassy of Sierra Leone, Brussels. Website by Alluvium.",
};

// The shared embassy sections (header, hero, consular, invest, diaspora, footer) need all their keys here.
en satisfies EmbassyMessages & SharedConsularMessages;

export type MessageKey = keyof typeof en;
export type Messages = Record<MessageKey, string>;
