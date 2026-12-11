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
  "nav.news": "News",
  "nav.staff": "Our team",
  "nav.contact": "Contact",

  "hero.eyebrow": "Republic of Sierra Leone",
  "hero.title": "Embassy of the Republic of Sierra Leone in France",
  "hero.lead": "Serving Sierra Leoneans in France, and building trade, investment and friendship between our two nations.",
  "hero.ctaConsular": "Consular services",
  "hero.ctaInvest": "Invest in Sierra Leone",
  "hero.accredited": "Accredited to the French Republic.",
  "hero.accreditedTbc": "Add any other countries or international organisations the Ambassador is accredited to",
  "hero.motto": "Unity · Freedom · Justice",
  "hero.photoAlt": "President Julius Maada Bio of Sierra Leone shakes hands with President Emmanuel Macron of France.",
  "hero.coatOfArms": "Coat of arms of the Republic of Sierra Leone",
  "hero.flag": "Flag of Sierra Leone",
  creditFirstLady: "Photo: Office of the First Lady",
  creditStateHouse: "Photo: State House, Sierra Leone",

  "about.kicker": "About the Embassy",
  "about.title": "A new mission in Paris",
  "about.intro":
    "The Embassy of Sierra Leone in Paris opened in April 2025. On 4 September 2025, His Excellency Dr Mohamed Kanja Sesay presented his letters of credence to His Excellency Emmanuel Macron, President of the French Republic. It is Sierra Leone's first resident embassy in France in many years.",
  "about.featureCaption": "Presentation of letters of credence in Paris, 4 September 2025.",
  "about.featureCredit": "Photo: Élysée",
  "leaders.title": "Leadership",
  "leaders.president.name": "H.E. Dr Julius Maada Bio",
  "leaders.president.role": "President of the Republic of Sierra Leone",
  "leaders.vp.name": "H.E. Dr Mohamed Juldeh Jalloh",
  "leaders.vp.role": "Vice President of the Republic of Sierra Leone",
  "people.portraitTbc": "Official portrait",
  "about.diplomacy.title": "Diplomacy",
  "about.diplomacy.body": "Strengthening political and economic ties between Sierra Leone and France.",
  "about.trade.title": "Trade and investment",
  "about.trade.body": "Connecting French businesses and investors with opportunities in Sierra Leone.",
  "about.citizens.title": "Citizens and diaspora",
  "about.citizens.body": "Consular support for Sierra Leoneans living in, or travelling to, France.",

  "amb.portraitTbc": "Official portrait of His Excellency",
  "amb.kicker": "Welcome address from the Ambassador",
  "amb.p1":
    "It is my great pleasure to welcome you to the official website of the Embassy of the Republic of Sierra Leone in Paris, France. The opening of our Embassy in April 2025 marked an important milestone in the strengthening of relations between Sierra Leone and France, reflecting our shared commitment to deepening diplomatic engagement, expanding economic cooperation, and fostering closer ties between our peoples. I was deeply honoured to present my Letter of Credence to His Excellency Emmanuel Macron, President of the French Republic, on 4 September 2025, formally marking the commencement of my tenure as Ambassador of the Republic of Sierra Leone to France.",
  "amb.p2":
    "As we embark on this new chapter in our bilateral relations, the Embassy is committed to advancing Sierra Leone's national interests, promoting trade and investment opportunities, strengthening cultural and educational exchanges, and enhancing cooperation in areas of mutual priority. We also remain dedicated to providing effective consular services and support to Sierra Leonean nationals in France and within our wider area of diplomatic responsibility, while serving as a bridge between our two countries and creating opportunities for meaningful engagement with the French Government, institutions, businesses and civil society.",
  "amb.p3":
    "I invite you to explore our website to learn more about Sierra Leone, the work of the Embassy, our services and the many opportunities for partnership and collaboration. Whether you are a member of the diplomatic community, a prospective investor, a friend of Sierra Leone, or a Sierra Leonean living abroad, you are warmly welcome. Together, let us build on the longstanding friendship between Sierra Leone and France and work towards a stronger, more dynamic and mutually beneficial partnership.",
  "amb.p4": "Welcome to the Embassy of the Republic of Sierra Leone in Paris.",
  "amb.name": "H.E. Dr Mohamed Kanja Sesay",
  "amb.title": "Ambassador Extraordinary and Plenipotentiary of the Republic of Sierra Leone to the French Republic",

  "consular.kicker": "Consular services",
  "consular.title": "How we can help",
  "consular.intro":
    "Please contact the Embassy before visiting. The Embassy will give you the requirements, fees and processing time for each service.",
  "consular.visa.title": "Visas to Sierra Leone",
  "consular.visa.body":
    "Visa applications are made online through the Sierra Leone Immigration Department. You receive an application ID once your payment and application are approved.",
  "consular.visa.embassy":
    "Planning a trip from France? Contact or visit the Embassy: we will guide you through your visa application.",
  "consular.visa.tbc": "Confirm which visa steps applicants can complete at the Embassy",
  "consular.visa.link": "Apply at slid.gov.sl",
  "consular.contactLink": "Contact the Embassy",
  "consular.passports.title": "Consular cards and passports",
  "consular.passports.body":
    "Sierra Leonean passports are issued only in Freetown, by the Sierra Leone Immigration Department. In France, the Embassy can issue:",
  "consular.passports.card": "a consular card, attesting Sierra Leonean citizenship",
  "consular.passports.lieu": "a document in lieu of passport while your passport is being renewed",
  "consular.emergency.title": "Emergency travel documents",
  "consular.emergency.body": "For nationals whose passport has been lost, stolen or has expired and who need to travel home.",
  "consular.emergency.contact":
    "Available to all Sierra Leonean citizens. Please contact the Embassy directly for the requirements and fee.",
  "consular.legal.title": "Legalisation of documents",
  "consular.legal.body": "The Embassy legalises the following documents:",
  "consular.legal.civil": "birth, marriage, divorce and death certificates",
  "consular.legal.academic": "academic certificates",
  "consular.legal.adoption": "adoption documents",
  "consular.legal.affidavits": "affidavits",
  "consular.scam.title": "Beware of scams.",
  "consular.scam.body":
    "The Sierra Leone Immigration Department has warned of fraudulent visa websites. Apply only through slid.gov.sl. Embassy staff will never ask you to pay into a personal account.",

  "invest.kicker": "Trade, investment and tourism",
  "invest.title": "Discover Sierra Leone",
  "invest.intro":
    "A young nation rich in minerals, fertile land, ocean and rainforest, open for partnership with France. Strategically positioned on the Atlantic coast of West Africa, Sierra Leone combines abundant natural resources, fertile agricultural land, rich marine ecosystems, renewable energy potential and exceptional tourism assets.",
  "invest.stat1.value": "Titanium",
  "invest.stat1.label": "Sierra Leone is an important supplier of titanium ore to France",
  "invest.stat2.label":
    "of the population is under 35: important human capital, and opportunities for skills development, entrepreneurship, innovation and digital transformation",
  "invest.stat3.label":
    "Gola-Tiwai, home to pygmy hippos and chimpanzees, is a World Heritage site: a sign of outstanding biodiversity and of the potential for sustainable ecotourism",
  "invest.invest.title": "Invest",
  "invest.invest.body":
    "Mining, agriculture, energy, fisheries, tourism and digital services. The Embassy is the first stop for investors: we help create an enabling environment for bilateral economic cooperation, and serve as a point of contact, information and orientation for French businesses interested in the Sierra Leonean market.",
  "invest.visit.title": "Tourism",
  "invest.visit.body":
    "From the white-sand beaches around Freetown to tropical rainforests, wildlife reserves, river islands and a vibrant cultural heritage, Sierra Leone offers a distinctive experience for visitors seeking nature, authenticity and discovery.",
  "invest.talk.title": "Connect with the Embassy",
  "invest.talk.body":
    "Whether you are an investor, entrepreneur, business representative or tourism operator, the Embassy can help you take the first steps towards meaningful partnerships. Explore the opportunities. Meet the right partners. Build your presence in Sierra Leone.",
  "invest.talk.link": "Get in touch",

  "diaspora.kicker": "Diaspora",
  "diaspora.title": "Sierra Leoneans in France, register with us",
  "diaspora.body": "Registering helps the Embassy reach you with news and events, and support you in an emergency.",
  "diaspora.tbc":
    "Before launch: registrations to be sent to info@fr.slembassy.gov.sl; add a privacy notice in line with GDPR (data controller, purpose, who has access, how long data is kept, contact for requests).",
  "form.name": "Full name",
  "form.email": "Email",
  "form.phone": "Phone",
  "form.city": "City in France",
  "form.address": "Address in France",
  "form.slAddress": "Address in Sierra Leone",
  "form.slContact": "Contact person in Sierra Leone (name and phone)",
  "form.submit": "Register",
  "form.demoAlert": "Demo form. It will be switched on at launch.",
  "form.sent": "Thank you. Your message has been received.",
  "form.error": "Sorry, something went wrong. Please try again or email the Embassy.",

  "photos.tbc": "Captions, names, dates and photo credits for the remaining photos to be completed by the Embassy.",
  "photos.official": "Official engagements",
  "photos.community": "With our community",
  "photo.official01":
    "Official visit for the 9th World Congress against the Death Penalty: Mrs Eléonore Caroit, French Minister Delegate for Francophonie, International Partnerships and French Nationals Abroad (left), and Mrs Francess Alghali, Deputy Minister of Foreign Affairs of Sierra Leone (right).",
  "photo.official02": "Talks between Mrs Francess Alghali, Deputy Minister of Foreign Affairs of Sierra Leone, and Mrs Eléonore Caroit, French Minister Delegate.",
  "photo.official03": "An official reception in Paris.",
  "photo.official04": "Leaving an official visit in Paris.",
  "photo.official05": "Welcoming guests at the Embassy.",
  "photo.official06": "A meeting at the Embassy.",
  "photo.official07": "His Excellency Dr Mohamed Juldeh Jalloh, Vice President of Sierra Leone, with Embassy staff.",
  "photo.official08": "A meeting in Paris.",
  "photo.official09": "A reception hosted by the Embassy of Liberia in Paris.",
  "photo.official10": "With partners at the Embassy of Liberia.",
  "photo.official11": "Between meetings in Paris.",
  "photo.official12": "A Sierra Leone event in Paris.",
  "photo.community01": "A celebration with the Sierra Leonean community.",
  "photo.community02": "Arriving at a community celebration.",
  "photo.community03": "Celebrating together in France.",

  "news.kicker": "News",
  "news.title": "News and photos from the Embassy",
  "news.item1.date": "2025",
  "news.item1.title": "Sierra Leone opens its Embassy in Paris",
  "news.item1.body":
    "The Embassy opened in April 2025. Ambassador Dr Mohamed Kanja Sesay presented his letters of credence to President Emmanuel Macron on 4 September 2025.",
  "news.item2.date": "November 2026",
  "news.item2.title": "The Embassy launches its website and social media",
  "news.item2.body": "Follow the Embassy online for consular updates, events and opportunities.",
  "news.item3.dateTbc": "Date to confirm",
  "news.item3.title": "Official visit of His Excellency Dr Mohamed Juldeh Jalloh, Vice President of Sierra Leone",
  "news.item3.bodyTbc": "Summary (50–100 words) and photo to follow",

  "staff.kicker": "Our team",
  "staff.title": "The Embassy staff",
  "staff.intro": "The team serving Sierra Leoneans and our partners in France.",
  "staff.hoc.name": "Mr Samuel Alie Kargbo",
  "staff.hoc.role": "Minister Counsellor, Head of Chancery",
  "staff.tbc":
    "Add the other staff members, with names, titles and photos. Should the Deputy Head of Mission, H.E. Mamadi Gobeh-Kamara (found online), be listed?",

  "contact.kicker": "Contact",
  "contact.title": "Visit or write to us",
  "contact.address": "Address",
  "contact.maps": "Open in maps",
  "contact.email": "E-mail",
  "contact.emailTbc": "Add the consular inbox",
  "contact.general": "General enquiries",
  "contact.phone": "Telephone",
  "contact.phoneTbc": "Number found online, to be confirmed",
  "contact.hours": "Opening hours",
  "contact.days.monThu": "Monday – Thursday",
  "contact.days.fri": "Friday",
  "contact.days.weekend": "Saturday – Sunday",
  "contact.closed": "Closed",
  "contact.hoursTbc": "Hours found online: confirm office and consular hours",
  "contact.follow.title": "Follow the Embassy",
  "contact.follow.body": "Official accounts only. Links will go live as each account is verified.",

  "footer.allMissions": "All Sierra Leone missions",
  "footer.immigration": "Immigration",
  "footer.by": "Embassy of Sierra Leone, Paris. Website by Alluvium.",
  "footer.coaCredit": "Coat of arms image: Wikimedia Commons, CC BY-SA 3.0.",
};

// The shared embassy sections (header, hero, consular, invest, diaspora, footer) need all their keys here.
en satisfies EmbassyMessages;

export type MessageKey = keyof typeof en;
export type Messages = Record<MessageKey, string>;
