import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar, Instagram, MapPin, Mic2, Trophy } from "lucide-react";

const dmChecklist = [
  {
    step: "01",
    title: "MC Name & City",
    detail: "Who you are and where you’re repping from.",
  },
  {
    step: "02",
    title: "Your Track",
    detail: "Season 2 (2027), Street Edition, or both.",
  },
  {
    step: "03",
    title: "Bars & Clips",
    detail: "Links to previous clashes, freestyles, or a short clip.",
  },
  {
    step: "04",
    title: "Your Angle",
    detail: "What you’re bringing to GZone—or who you want in the ring.",
  },
];

export default function ApplyPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-zinc-950 pb-20 pt-32 text-white md:pb-28 md:pt-44">
      <div className="pointer-events-none absolute inset-0 bg-carbon opacity-10" />
      <div className="pointer-events-none absolute right-0 top-0 h-[520px] w-[520px] rounded-full bg-brand/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[420px] w-[420px] rounded-full bg-brand/5 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-4xl">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-brand" />
            <p className="text-[10px] sm:text-xs font-black uppercase tracking-[0.26em] text-brand">
              Coming in 2027 · Casting Open
            </p>
          </div>

          <h1 className="font-display text-[clamp(2.6rem,9vw,4.75rem)] uppercase leading-[0.94] tracking-tight text-white">
            Season 2 <span className="text-brand">Auditions</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
            Season 1 is officially in the books—and{" "}
            <span className="font-semibold text-white">Season 2 is coming in 2027</span>.
            Whether you’re aiming for the main arena at Peacocks Boxing or stepping out for
            GZone Street Edition, we’re scouting MCs with real bars and stage presence.
          </p>
        </header>

        <section aria-label="Audition pathways" className="mt-12 grid gap-6 md:grid-cols-2">
          <article className="relative overflow-hidden rounded-2xl border border-white/10 border-t-[3px] border-t-brand bg-[#0a0a0a] p-7 sm:p-9">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.24em] text-brand">
                <Trophy size={14} aria-hidden="true" />
                Main League
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-brand">
                <Calendar size={11} aria-hidden="true" />
                Coming in 2027
              </span>
            </div>

            <h2 className="mt-5 font-display text-3xl sm:text-4xl uppercase leading-none text-white">
              GZone <span className="text-brand">Season 2</span>
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-300">
              Three-round uncensored clashes inside the world-famous Peacocks Boxing,
              Canning Town. Live crowd verdicts, full multi-cam production, and official
              league standings.
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs sm:text-sm text-zinc-400">
              <li className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
                Live events at Peacocks Boxing, Canning Town
              </li>
              <li className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
                Official Season 2 points, records &amp; rankings
              </li>
              <li className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
                Full YouTube release &amp; permanent battle archive
              </li>
            </ul>
          </article>

          <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/40 p-7 sm:p-9">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.24em] text-zinc-300">
                  <MapPin size={14} className="text-brand" aria-hidden="true" />
                  Outside Series
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-zinc-300">
                  Open Now
                </span>
              </div>

              <h2 className="mt-5 font-display text-3xl sm:text-4xl uppercase leading-none text-white">
                GZone <span className="text-brand">Street Edition</span>
              </h2>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-300">
                Stripped-back sessions outside the arena. Prove your pen and delivery on
                GStreet Freestyles and Cyphers—the direct proving ground for hungry UK MCs.
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs sm:text-sm text-zinc-400">
                <li className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
                  GStreet Freestyles &amp; GZone Cyphers
                </li>
                <li className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
                  Open to emerging &amp; established UK MCs
                </li>
                <li className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
                  Stand out to earn a spot on the Season 2 card
                </li>
              </ul>
            </div>

            <div className="mt-6 pt-2">
              <Link
                to="/outside"
                className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-brand transition-colors hover:text-white"
              >
                Watch Outside Series <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </section>

        <section
          aria-labelledby="apply-heading"
          className="mt-8 overflow-hidden rounded-2xl border border-white/10 border-t-[3px] border-t-brand bg-[#0a0a0a]"
        >
          <div className="grid lg:grid-cols-12">
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:p-12">
              <div>
                <div className="flex items-center gap-3 text-brand">
                  <Mic2 size={18} aria-hidden="true" />
                  <p className="text-[10px] sm:text-xs font-black uppercase tracking-[0.25em]">
                    MC Applications · Season 2 (2027)
                  </p>
                </div>

                <h2
                  id="apply-heading"
                  className="mt-5 font-display text-4xl sm:text-5xl uppercase leading-[0.95] text-white"
                >
                  Ready to step up <span className="text-brand">in 2027?</span>
                </h2>

                <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-zinc-300">
                  DM us directly on Instagram and let the team know whether you’re auditioning
                  for <strong className="text-white">Season 2 (2027)</strong>,{" "}
                  <strong className="text-white">Street Edition</strong>, or{" "}
                  <strong className="text-white">both</strong>.
                </p>
              </div>

              <div className="mt-8">
                <a
                  href="https://www.instagram.com/thegzonerbl/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-brand px-7 py-4 text-xs font-black uppercase tracking-widest text-black transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  <Instagram size={18} aria-hidden="true" />
                  Message @thegzonerbl
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <p className="mt-3 text-xs text-zinc-500">
                  Opens Instagram in a new tab · Official GZone auditions inbox
                </p>
              </div>
            </div>

            <div className="border-t border-white/10 bg-zinc-900/40 p-7 sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-12">
              <p className="text-[10px] font-black uppercase tracking-[0.24em] text-brand">
                What to include in your DM
              </p>
              <ol className="mt-6 space-y-5">
                {dmChecklist.map((item) => (
                  <li key={item.step} className="flex items-start gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-brand/30 bg-brand/10 font-display text-sm text-brand">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-display text-lg uppercase leading-none text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-zinc-400">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
