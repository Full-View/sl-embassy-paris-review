import type { Metadata } from "next";
import { Consular } from "@/components/embassy/Consular";
import { ContactCta } from "@/components/embassy/ContactCta";
import { Diaspora } from "@/components/embassy/Diaspora";
import { Footer } from "@/components/embassy/Footer";
import { DraftBar, Header } from "@/components/embassy/Header";
import { PARIS_NAV } from "@/components/paris/nav";
import { Hero } from "@/components/embassy/Hero";
import { Invest } from "@/components/embassy/Invest";
import { Motion } from "@/components/embassy/Motion";
import { About } from "@/components/paris/About";
import { Ambassador } from "@/components/paris/Ambassador";
import { ParisLangProvider } from "@/components/paris/i18n";
import { News } from "@/components/paris/News";
import { Photos } from "@/components/paris/Photos";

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
      <Header base="/paris" sections={PARIS_NAV} />
      <main id="top">
        <Hero variant="paris" creditKey="creditFirstLady" />
        <About />
        <Ambassador />
        <Consular />
        <Invest contactHref="/paris/contact" />
        <Diaspora />
        <Photos />
        <News />
        <ContactCta href="/paris/contact" />
      </main>
      <Footer address="7 ter rue Léonard de Vinci, 75116 Paris" />
      <Motion />
    </ParisLangProvider>
  );
}
