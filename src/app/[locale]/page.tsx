import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Partners from "@/components/Partners";
import Services from "@/components/Services";
import Paperwork from "@/components/Paperwork";
import { Suspense } from "react";
import Events, { EventsLoading } from "@/components/Events";
import Organized from "@/components/Organized";
import Stats from "@/components/Stats";
import Cta from "@/components/Cta";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import { ContentProvider } from "@/lib/api";
import { getTexts } from "@/lib/texts";
import { isLocale } from "@/lib/locales";
import { notFound } from "next/navigation";

export default async function Page(props: any) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const locale = params.locale;
  // the layout already turns unknown locales into a 404; checked here too because the page can
  // start rendering alongside the layout, and it must not query the database for them
  if (!isLocale(locale)) {
    notFound();
  }
  // the texts of the page (and English, the Footer's fallback), read here on the server so every
  // section is rendered with its texts in the HTML
  const texts = getTexts(locale == "en" ? ["en"] : [locale, "en"]);

  return (
    <ContentProvider texts={texts}>
      {/* every section is full width and sets its own content width */}
      <Header locale={locale} menu={searchParams.menu} />
      <main>
        <Hero locale={locale} />
        <Partners locale={locale} />
        <Services locale={locale} />
        <Paperwork locale={locale} />
        {/* the events wait for their own request: the rest of the page doesn't wait for them,
            a placeholder of the same size stands in until they arrive */}
        <Suspense fallback={<EventsLoading locale={locale} />}>
          <Events locale={locale} status={searchParams.status} />
        </Suspense>
        <Organized locale={locale} />
        <Stats locale={locale} />
        <Cta locale={locale} />
        <Faq locale={locale} open={searchParams.faq} />
      </main>
      <Footer locale={locale} />
    </ContentProvider>
  );
}
