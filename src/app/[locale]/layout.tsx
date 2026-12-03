// locales that are written right-to-left
const RTL_LOCALES = ["ar"];

export default async function LocaleLayout(props: any) {
  const params = await props.params;
  const locale = params.locale;
  const dir = RTL_LOCALES.includes(locale) ? "rtl" : "ltr";

  return (
    <div lang={locale} dir={dir} className="locale-root">
      {props.children}
    </div>
  );
}
