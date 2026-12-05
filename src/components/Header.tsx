import { openDb } from "@/lib/db";
import Logo from "./Logo";
import HeaderBar from "./HeaderBar";
import MobileMenu from "./MobileMenu";
import HomeLink from "./HomeLink";

// languages of the site, each shown in its own language
const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "de", name: "Deutsch" },
  { code: "ar", name: "العربية" },
];

// nav items in the order of the design.
// items without a section on the page have no href and are shown as plain labels
const NAV = [
  { key: "nav.lifecycle", href: "#lifecycle" },
  { key: "nav.services", href: "#services" },
  { key: "nav.clubs" },
  { key: "nav.why" },
  { key: "nav.events", href: "#events" },
  { key: "nav.plans" },
  { key: "nav.faq", href: "#faq" },
];

function GlobeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-open:rotate-180">
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// menu icon (Figma "menu", was /images/figma/icon-menu.svg)
function MenuIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.25" strokeLinecap="round" aria-hidden="true">
      <path d="M3 6H21M3 12H21M3 18H21" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.25" strokeLinecap="round">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export default async function Header({ locale, menu }: any) {
  const db = openDb();
  const rows: any = db.prepare("SELECT key, value FROM translations WHERE key LIKE 'nav.%' AND locale = ?").all(locale);
  db.close();

  const text: any = {};
  for (const row of rows) {
    text[row.key] = row.value;
  }
  const label = (key: string) => text[key] || key;

  const isOpen = menu == "open";
  const current = LANGUAGES.find((l) => l.code == locale) || LANGUAGES[0];

  return (
    <HeaderBar>
      <div className="container-page flex h-[var(--header-height)] items-center justify-between gap-6">
        <div className="flex items-center gap-10 2xl:gap-[74px]">
          <HomeLink href={"/" + locale} className="shrink-0">
            {/* 130 × 24 below xl, 217 × 40 from xl (Figma 29:3527 / 29:383) */}
            <Logo label="Prowem" className="block h-6 w-[130px] text-primary xl:h-10 xl:w-[217px]" />
          </HomeLink>

          {/* desktop navigation */}
          <nav className="hidden xl:block">
            <ul className="m-0 hidden list-none items-center gap-6 p-0 xl:flex 2xl:gap-[33px]">
              {NAV.map((item) => (
                <li key={item.key} className="flex">
                  {item.href ? (
                    <a href={item.href} className="type-nav whitespace-nowrap">
                      {label(item.key)}
                    </a>
                  ) : (
                    <span className="type-nav cursor-default whitespace-nowrap hover:text-ink-muted">{label(item.key)}</span>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {/* language switcher */}
          <details className="group relative hidden xl:block">
            <summary className="flex h-10 cursor-pointer list-none items-center gap-1.5 rounded-pill border border-line px-3 font-nav text-sm font-semibold text-ink-muted transition-colors hover:border-primary hover:text-ink group-open:border-primary [&::-webkit-details-marker]:hidden">
              <GlobeIcon />
              <span>{current.code.toUpperCase()}</span>
              <ChevronIcon />
            </summary>
            <ul className="absolute end-0 top-[calc(100%+0.5rem)] m-0 min-w-44 list-none rounded-md border border-line bg-canvas/90 p-1.5 shadow-tile backdrop-blur-[5px]">
              {LANGUAGES.map((lang) => (
                <li key={lang.code}>
                  <a
                    href={"/" + lang.code}
                    lang={lang.code}
                    className={
                      "flex items-center justify-between gap-4 rounded-sm px-3 py-2.5 font-body text-sm transition-colors hover:bg-surface " +
                      (lang.code == current.code ? "text-primary" : "text-ink-muted hover:text-ink")
                    }
                  >
                    <span>{lang.name}</span>
                    <span className="rounded-sm border border-line px-1.5 py-0.5 font-nav text-xs font-semibold tracking-wide">
                      {lang.code.toUpperCase()}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </details>

          <a href="#" className="btn btn-primary btn-md hidden w-[156px] xl:inline-flex">
            {label("nav.cta")}
          </a>

          {/* mobile menu: toggle button and the panel below the bar (opened in the browser) */}
          <MobileMenu
            defaultOpen={isOpen}
            openLabel={label("nav.menu")}
            closeLabel={label("nav.close")}
            openIcon={<MenuIcon />}
            closeIcon={<CloseIcon />}
          >
            <div className="container-page flex flex-col gap-6 pt-2 pb-8">
              <nav>
                <ul className="m-0 flex list-none flex-col p-0">
                  {NAV.map((item) => (
                    <li key={item.key} className="flex flex-col">
                      {item.href ? (
                        <a href={item.href} className="type-nav border-b border-line py-4 text-base">
                          {label(item.key)}
                        </a>
                      ) : (
                        <span className="type-nav border-b border-line py-4 text-base hover:text-ink-muted">{label(item.key)}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex gap-2">
                {LANGUAGES.map((lang) => (
                  <a
                    key={lang.code}
                    href={"/" + lang.code}
                    lang={lang.code}
                    className={
                      "flex flex-1 flex-col items-center gap-0.5 rounded-md border py-2.5 font-body text-sm transition-colors " +
                      (lang.code == current.code ? "border-primary text-primary" : "border-line text-ink-muted")
                    }
                  >
                    <span className="font-nav text-xs font-semibold">{lang.code.toUpperCase()}</span>
                    <span>{lang.name}</span>
                  </a>
                ))}
              </div>

              <a href="#" className="btn btn-primary w-full">
                {label("nav.cta")}
              </a>
            </div>
          </MobileMenu>
        </div>
      </div>
    </HeaderBar>
  );
}
