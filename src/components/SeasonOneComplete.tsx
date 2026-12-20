import { Link } from "react-router-dom";
import { ArrowUpRight, Trophy } from "lucide-react";
import { seasonOneBattles } from "../data/battles";
import { guestMcs, mcs } from "../data/mcs";
import { calculateRankings } from "../lib/ranking";
import { portraitImage } from "../lib/images";

export default function SeasonOneComplete() {
  const totalBattles = seasonOneBattles.length;
  const liveBattles = seasonOneBattles.filter(
    (battle) => !battle.isUnreleased && !battle.isPlaceholder && Boolean(battle.videoUrl),
  ).length;
  const inProductionBattles = seasonOneBattles.filter(
    (battle) =>
      battle.isUnreleased &&
      !battle.isPlaceholder &&
      !battle.videoUrl &&
      Boolean(battle.isInProduction || battle.winner || battle.resultLabel),
  ).length;

  const rankings = calculateRankings(seasonOneBattles, mcs);
  const topScore = rankings[0]?.totalScore ?? 0;
  const topThree = rankings.slice(0, 3).map((entry) => {
    const mc = mcs.find((item) => item.id === entry.id) ?? guestMcs.find((item) => item.id === entry.id);
    return {
      id: entry.id,
      slug: mc?.slug ?? entry.id,
      name: mc?.name ?? entry.id,
      nickname: mc?.nickname,
      image: mc?.image,
      rank: entry.rank,
      wins: entry.wins,
      losses: entry.losses,
      points: entry.totalScore,
      isLeader: entry.totalScore === topScore,
    };
  });

  return (
    <section
      aria-labelledby="season-one-complete-heading"
      className="relative px-4 sm:px-6 lg:px-10 py-6 md:py-12"
    >
      <div className="relative max-w-[1432px] mx-auto overflow-hidden rounded-xl border border-white/10 border-t-[3px] border-t-brand bg-[#0a0a0a]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-brand/10 blur-[110px]"
        />

        <div className="relative grid lg:grid-cols-12">
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-14 flex flex-col justify-between">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-brand" />
                <p className="text-[10px] sm:text-xs font-black uppercase tracking-[0.24em] text-brand">
                  Season 1 &ldquo;Most Wanted&rdquo; · 2025 – 2026
                </p>
                <span aria-hidden="true" className="text-xs tracking-[0.14em] text-yellow-400">
                  ★★★★★
                </span>
              </div>

              <h2
                id="season-one-complete-heading"
                className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.95] tracking-tight text-white"
              >
                Season 1 <span className="text-brand">Complete</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-zinc-300">
                {inProductionBattles > 0
                  ? `All ${totalBattles} Season 1 clashes at Peacocks Boxing are in the books. ${liveBattles} battles are live on YouTube now, with the final ${inProductionBattles} in production. Season 2 arrives in 2027—auditions are open now.`
                  : `All ${totalBattles} Season 1 clashes at Peacocks Boxing are in the books and live on YouTube. Season 2 arrives in 2027—auditions are open now.`}
              </p>

              <div className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-y border-white/10 py-5">
                <div>
                  <div className="font-display text-3xl sm:text-4xl leading-none text-white">
                    {totalBattles}
                  </div>
                  <div className="mt-1.5 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.18em] text-zinc-400">
                    Clashes
                  </div>
                </div>
                <div className="border-l border-white/10 pl-4">
                  <div className="font-display text-3xl sm:text-4xl leading-none text-emerald-400">
                    {liveBattles}
                  </div>
                  <div className="mt-1.5 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.18em] text-zinc-400">
                    Live Now
                  </div>
                </div>
                <div className="border-l border-white/10 pl-4">
                  <div className="font-display text-3xl sm:text-4xl leading-none text-brand">
                    {inProductionBattles > 0 ? inProductionBattles : rankings.length}
                  </div>
                  <div className="mt-1.5 text-[9px] sm:text-[10px] font-black uppercase tracking-[0.18em] text-zinc-400">
                    {inProductionBattles > 0 ? "In Production" : "MCs Ranked"}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/league"
                className="inline-flex items-center justify-center gap-3 rounded bg-brand px-6 py-3.5 text-xs font-black uppercase tracking-widest text-black transition-colors hover:bg-white"
              >
                Final Standings <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link
                to="/apply"
                className="inline-flex items-center justify-center gap-2 rounded border border-white/15 bg-white/5 px-6 py-3.5 text-xs font-black uppercase tracking-widest text-white transition-colors hover:border-brand hover:text-brand"
              >
                Apply for Season 2
              </Link>
              <Link
                to="/battles"
                className="px-2 py-2 text-xs font-black uppercase tracking-[0.2em] text-zinc-400 transition-colors hover:text-brand"
              >
                All Battles
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-white/10 bg-gradient-to-b from-zinc-900/50 to-black/70 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
            <div className="mb-5 flex items-center justify-between gap-4">
              <p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.24em] text-brand">
                <Trophy size={14} aria-hidden="true" />
                Final Standings Top 3
              </p>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">
                Season 1
              </span>
            </div>

            <ol className="space-y-3">
              {topThree.map((mc) => (
                <li key={mc.id}>
                  <Link
                    to={`/${mc.slug}`}
                    className={`group flex items-center gap-4 rounded-lg border p-3.5 transition-colors ${
                      mc.isLeader
                        ? "border-yellow-500/35 bg-yellow-500/[0.06] hover:border-yellow-400/70"
                        : "border-white/10 bg-white/[0.02] hover:border-brand/50"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md font-display text-lg leading-none ${
                        mc.isLeader
                          ? "bg-yellow-500 text-black"
                          : mc.rank === 2
                            ? "bg-zinc-400 text-black"
                            : "bg-amber-700 text-black"
                      }`}
                    >
                      0{mc.rank}
                    </span>

                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-zinc-900">
                      {mc.image ? (
                        <img
                          src={portraitImage(mc.image, "avatar")}
                          alt={mc.name}
                          width={48}
                          height={48}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center font-display text-xl text-zinc-500">
                          {mc.name[0]}
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-xl sm:text-2xl uppercase leading-none text-white transition-colors group-hover:text-brand">
                          {mc.name}
                        </span>
                        {mc.isLeader && (
                          <span className="rounded bg-yellow-500/15 px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.16em] text-yellow-400 border border-yellow-500/30">
                            #1 Most Wanted
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-400">
                        {mc.wins}W – {mc.losses}L
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <div
                        className={`font-display text-2xl sm:text-3xl leading-none ${
                          mc.isLeader ? "text-yellow-400" : "text-white"
                        }`}
                      >
                        {mc.points}
                      </div>
                      <div className="mt-0.5 text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500">
                        PTS
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
