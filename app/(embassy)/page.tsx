import type { Metadata } from "next";
import { ContactCta } from "@/components/embassy/ContactCta";
import { Diaspora } from "@/components/embassy/Diaspora";
import { Footer } from "@/components/embassy/Footer";
import { DraftBar, Header } from "@/components/embassy/Header";
import { Invest } from "@/components/embassy/Invest";
import { Motion } from "@/components/embassy/Motion";
import { About } from "@/components/paris/About";
import { Ambassador } from "@/components/paris/Ambassador";
import { Consular } from "@/components/paris/Consular";
import { COAT_OF_ARMS_SRC } from "@/components/paris/Emblems";
import { Hero } from "@/components/paris/Hero";
import { ParisLangProvider } from "@/components/paris/i18n";
import { PARIS_NAV } from "@/components/paris/nav";
import { News } from "@/components/paris/News";
import { Staff } from "@/components/paris/Staff";

export const metadata: Metadata = {
  // Replaced in the browser with the title in the visitor's language.
  title: "Embassy of the Republic of Sierra Leone in France",
  description:
    "Official website of the Embassy of the Republic of Sierra Leone in Paris. Consular services, news, trade, investment and diaspora information.",
};

export default function ParisPage() {
  return (
    <ParisLangProvider>
      <DraftBar />
      <Header base="/" sections={PARIS_NAV} emblemSrc={COAT_OF_ARMS_SRC} />
      <main id="top">
        <Hero />
        <About />
        <Ambassador />
        <Consular />
        <Invest contactHref="/contact" showSliepa={false} />
        <Diaspora embassy="paris" extended />
        <News />
        <Staff />
        <ContactCta href="/contact" />
      </main>
      <Footer address="7 ter rue Léonard de Vinci, 75116 Paris" creditKey="footer.coaCredit" />
      <Motion />
    </ParisLangProvider>
  );
}
