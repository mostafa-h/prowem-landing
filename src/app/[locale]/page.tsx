import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Partners from "@/components/Partners";
import Services from "@/components/Services";
import Paperwork from "@/components/Paperwork";
import Events from "@/components/Events";
import Organized from "@/components/Organized";
import Stats from "@/components/Stats";
import Cta from "@/components/Cta";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default async function Page(props: any) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const locale = params.locale;

  return (
    <>
      {/* every section is full width and sets its own content width */}
      <Header locale={locale} menu={searchParams.menu} />
      <main>
        <Hero locale={locale} />
        <Partners locale={locale} />
        <Services locale={locale} />
        <Paperwork locale={locale} />
        <Events locale={locale} status={searchParams.status} />
        <Organized locale={locale} />
        <Stats locale={locale} />
        <Cta locale={locale} />
        <Faq locale={locale} open={searchParams.faq} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
