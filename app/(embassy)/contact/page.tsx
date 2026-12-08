import type { Metadata } from "next";
import { ContactPage, type ContactConfig } from "@/components/embassy/ContactPage";
import { Footer } from "@/components/embassy/Footer";
import { DraftBar, Header } from "@/components/embassy/Header";
import { Motion } from "@/components/embassy/Motion";
import { COAT_OF_ARMS_SRC } from "@/components/paris/Emblems";
import { ParisLangProvider } from "@/components/paris/i18n";
import { PARIS_NAV } from "@/components/paris/nav";

export const metadata: Metadata = {
  // Replaced in the browser with the title in the visitor's language.
  title: "Contact · Embassy of the Republic of Sierra Leone in France",
  description: "Address, telephone, email and opening hours of the Embassy of Sierra Leone in Paris.",
};

const config: ContactConfig = {
  embassy: "paris",
  base: "/",
  addressLines: ["7 ter rue Léonard de Vinci", "75116 Paris, France"],
  // From the French national address base (BAN), "7T Rue Léonard de Vinci 75116 Paris".
  coords: [48.87123, 2.286474],
  // Phone and hours were found online (PagesJaunes) and are shown with a "to confirm" note until the Embassy
  // confirms them. The Embassy asked to publish info@ only (Head of Chancery address removed, Dec 2026 review).
  phone: { display: "+33 1 42 73 56 13", tel: "+33142735613" },
  phoneTbcKey: "contact.phoneTbc",
  emails: [{ address: "info@fr.slembassy.gov.sl", labelKey: "contact.general", tbcKey: "contact.emailTbc" }],
  hoursLabelKey: "contact.hours",
  hours: [
    { dayKey: "contact.days.monThu", times: ["10:00–13:00", "14:00–16:00"] },
    { dayKey: "contact.days.fri", times: ["09:30–12:00"] },
    { dayKey: "contact.days.weekend" },
  ],
  closedKey: "contact.closed",
  hoursTbcKey: "contact.hoursTbc",
  // Facebook link to come; X and Instagram accounts are being opened. LinkedIn, WhatsApp and YouTube removed.
  socials: ["facebook", "x", "instagram"],
};

export default function ParisContactPage() {
  return (
    <ParisLangProvider titleKey="nav.contact">
      <DraftBar />
      <Header base="/" sections={PARIS_NAV} current="contact" emblemSrc={COAT_OF_ARMS_SRC} />
      <main id="top">
        <ContactPage config={config} />
      </main>
      <Footer address="7 ter rue Léonard de Vinci, 75116 Paris" creditKey="footer.coaCredit" />
      <Motion />
    </ParisLangProvider>
  );
}
