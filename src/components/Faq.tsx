import { openDb } from "@/lib/db";

function ArrowDownIcon({ className }: any) {
  // Figma vuesax/linear/arrow-down (24px)
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M19.92 8.95L13.4 15.47C12.63 16.24 11.37 16.24 10.6 15.47L4.08 8.95" />
    </svg>
  );
}

export default async function Faq({ locale, open }: any) {
  const db = openDb();
  const rows: any = db
    .prepare("SELECT key, value FROM translations WHERE locale = '" + locale + "' AND key LIKE 'faq.%'")
    .all();
  db.close();

  const txt: any = {};
  for (let i = 0; i < rows.length; i++) {
    txt[rows[i].key] = rows[i].value;
  }

  return (
    <section className="faq section relative isolate" id="faq">
      {/* Figma 29:3392 (desktop) / 29:3919 (mobile) */}
      <div className="relative pb-[120px] xl:pb-[180px]">
        {/* grid background, drawn with CSS gradients: 1px lines every 35px (mobile) / 48px (desktop) */}
        <div className="pointer-events-none absolute inset-x-0 top-[-87px] bottom-[45px] -z-10 bg-[#121820] bg-[linear-gradient(#1b232b_1px,transparent_1px),linear-gradient(90deg,#1b232b_1px,transparent_1px)] bg-size-[35px_35px] xl:top-[-144px] xl:bottom-[-143px] xl:bg-size-[48px_48px]" />

        <div className="container-page flex flex-col gap-8 xl:flex-row xl:items-start xl:justify-between xl:gap-20">
          <div className="relative flex flex-col items-center gap-5 text-center xl:w-[clamp(400px,30vw,560px)] xl:shrink-0 xl:items-start xl:gap-4 xl:text-start">
            {/* dark haze behind the title */}
            <div className="pointer-events-none absolute top-1/2 left-1/2 -z-10 hidden h-[160px] w-[576px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-canvas blur-[50.4px] xl:block" />
            <p className="m-0 font-meta text-[20px] leading-normal font-normal text-primary uppercase">{txt["faq.eyebrow"] || "faq.eyebrow"}</p>
            <h2 className="type-title max-w-[360px] text-balance xl:max-w-none" id="faq-title">
              {txt["faq.title"] || "faq.title"}
            </h2>
            <p className="type-lead max-w-[360px] xl:hidden">{txt["faq.text"] || "faq.text"}</p>
          </div>

          {/* accordion: native details/summary (keyboard: Tab to a question, Enter or Space to open/close);
              the shared name keeps one answer open at a time; ?faq=N still opens item N on load.
              Open state: orange border, arrow turned up (desktop; the mobile rows have no arrow in Figma) */}
          <div className="flex w-full flex-col gap-4 xl:max-w-[855px] xl:flex-1">
            {[1, 2, 3].map((n) => (
              <details
                key={n}
                name="faq"
                open={open == n}
                className="group rounded-[12px] border border-line bg-surface backdrop-blur-card transition-colors open:border-primary/40 md:rounded-card"
              >
                <summary className="flex cursor-pointer list-none items-center justify-center gap-4 rounded-[inherit] p-4 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary focus-visible:outline-solid md:justify-between md:p-8 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-baseline gap-2 text-center font-display text-[24px] leading-[1.33] uppercase md:text-start md:text-[32px] md:leading-none">
                    <span className="text-primary tracking-[-0.01em]">0{n}</span>
                    <span className="text-white">{txt["faq." + n + ".q"] || "faq." + n + ".q"}</span>
                  </span>
                  <ArrowDownIcon className="hidden size-6 shrink-0 text-[#dcdfe3] transition-transform duration-300 group-open:rotate-180 group-open:text-primary md:block" />
                </summary>
                <div className="type-lead px-4 pb-4 max-md:text-[14px] max-md:leading-6 md:px-8 md:pb-8">{txt["faq." + n + ".a"] || "faq." + n + ".a"}</div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
