const notableBars: [string, [string, string][]][] = [
  [
    "Yekim",
    [
      [
        "Steal man's flow just to fill out your clips.",
        "Questions Btizz's originality early in round one, echoing an accusation that has followed Btizz across Season 1.",
      ],
      [
        "Never trying to copy your designer brands — I've come with GZone to design a brand. Cold with a metal like I'm Iron Man.",
        "Builds his clearest first-round rhyme run around originality and metal imagery, drawing a reload back through the section.",
      ],
      [
        "When you was outside, you gassed on my bars — now you're calling me charity.",
        "Turns a pre-battle interaction outside the venue into a hypocrisy angle in round two.",
      ],
      [
        "Stopped battle rap for a bit, but I'm back on. MC mode, so I put my snap back on.",
        "Pivots from his repeated 'back off' cadence into a rapid 'back on / back up / back down' wordplay chain.",
      ],
      [
        "Put him in a hearse, hit him with a whip, then I put it in reverse. This guy's backwards like putting on his shirt.",
        "Follows his third-round hook with a punchy four-bar sequence that draws multiple reloads from the room.",
      ],
      [
        "Wanna be friends on the net, you wanna surf — so I'm calling match point, now the racket's gonna burn.",
        "Connects online clout, net, match point and racket into a compact tennis scheme before sliding into a Deeno reference.",
      ],
      [
        "Always up and down like a seesaw — send him driving up the seashells by the seashore.",
        "Uses tongue-twister cadence and internal sibilance to keep his third-round pace rolling.",
      ],
      [
        "I know this bar sounds crazy, but if you watch Bleach, you'll get it straight — send him to Hueco Mundo.",
        "Acknowledges the risk of an anime punchline out loud before tying Bleach's spirit realm into a crowd-pleasing setup.",
      ],
      [
        "I ain't 7WXVE — call me out just to hesitate. This melon gets split when I demonstrate.",
        "Closes round three by separating himself from other challengers and calling back to Btizz's own melon imagery.",
      ],
    ],
  ],
  [
    "Btizz",
    [
      [
        "Leave red in his top like Arsenal — you get burnt like charcoal.",
        "Opens round one with rapid combat imagery and a callback to his earlier fire-and-heat language.",
      ],
      [
        "He said he's the UK Shady — is that creature built like Marshall?",
        "Targets Yekim's build and image by testing his Eminem comparison against the person standing in the ring.",
      ],
      [
        "With hair that long, he looks like Avril Lavigne to a rasta.",
        "Closes round one with a blunt visual comparison aimed at Yekim's appearance.",
      ],
      [
        "The last time that I stepped on stage, I went viral for dropping the mic.",
        "Uses his viral clip to establish stage pedigree before telling Yekim he will not take a debut win.",
      ],
      [
        "Yekim — when I flip it around it says Mikey. Is he beating me? That's unlikely.",
        "Breaks his opponent's stage name backwards into a clean, memorable round-two rebuttal.",
      ],
      [
        "You said that you do Muay Thai — you're in your yard doing up Tai Chi.",
        "Downgrades Yekim's fighting claim into a quick martial-arts joke.",
      ],
      [
        "You're gonna say Deeno's my dad? Let me break it down so it's easier — you're jealous 'cause mine didn't beat me up.",
        "Anticipates the Deeno fatherhood angle inherited from Episode 22 and flips it straight back into a sharp personal counter.",
      ],
      [
        "Y is for you, E is for everyone, K is for kill, M is for murder.",
        "Spells out Yekim's name in round three to anchor an aggressive 'murder' cadence.",
      ],
      [
        "You don't like Jackson 5 — you only like MJ when the guy turned white.",
        "Pairs a Smooth Criminal setup with a closing Michael Jackson punchline to finish his third.",
      ],
    ],
  ],
];

const rounds = [
  {
    title: "Round 1 · First impressions & the Iron Man reload",
    yekim:
      "Yekim opens his GZone debut without hesitation, roasting Btizz's outfit as a 'Barbie doll' and telling a backstage clown-wig story from his first visit to the venue. He questions Btizz's authenticity and originality before locking into a tighter pocket—'won't be a split decision' into 'design a brand' and Iron Man metal imagery—earning an early reload.",
    btizz:
      "Btizz answers with heavy aggression, attacking Yekim's appearance through Arsenal, UK Shady, emo and Avril Lavigne comparisons and running a repeated 'because of you, Yekim' hook. He pushes for a 3-0 tone, though cupping the mic and vocal-level issues interrupt his momentum at time.",
  },
  {
    title: "Round 2 · Outside talk & reversed names",
    yekim:
      "Yekim brings up meeting Btizz outside the venue, accusing him of gassing up his bars in person before acting differently in the group chat. He then builds the round's clearest rhythmic stretch around 'back off', 'back on', 'snapback' and 'back up', ending with 'Tizzie getting fizzy' and Smash Mouth wordplay.",
    btizz:
      "After stopping early to get the beat turned up, Btizz leans on his viral mic-drop moment and tells the debutant he is out of his depth. He lands a clean backwards name flip ('Yekim' to 'Mikey'), mocks Yekim's Muay Thai claim as Tai Chi, and pre-empts the Deeno 'dad' angle before pushing into much darker personal battle material.",
  },
  {
    title: "Round 3 · Reloads, anime schemes & a heated exit",
    yekim:
      "Yekim opens with a spoken sample and a taunting hook ('Why do you act like that? You wanna be a gangster so damn bad') that sparks multiple reloads and takes control of the room. From there he chains a hearse-and-reverse punch, a tennis scheme, a Deeno nod, seesaw/seashore wordplay, a Bleach/Hueco Mundo reference and a 7WXVE/melon closer.",
    btizz:
      "Btizz enters with Lord of the Rings and Xbox references before spelling out Y-E-K-I-M into a repeated 'murder' refrain. He calls Yekim a traitor over PenGame Academy mentions, flips battery/charged with battery, and finishes on Hugo Boss and Michael Jackson lines—before venting at the crowd and engineer and walking off as time is called.",
  },
];

export default function BtizzVsYekimSummary() {
  return (
    <section
      aria-labelledby="btizz-yekim-summary"
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/30 p-8 md:p-10"
    >
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-brand" />

      <h2 id="btizz-yekim-summary" className="mb-6 font-display text-3xl uppercase text-white">
        Clash Summary
      </h2>
      <p className="leading-relaxed text-zinc-300">
        Episode 35 paired established Season 1 contender Btizz against 18-year-old debutant Yekim on the 14 November card at Peacocks Boxing, Canning Town. Yekim went first in all three rounds and immediately met the veteran with composure, blending backstage stories, rapid cadence switches and repeatable crowd hooks.
      </p>
      <p className="mt-4 leading-relaxed text-zinc-300">
        Btizz answered with aggressive visual roasts, a sharp backwards name flip and direct counters to the Deeno narrative, but ongoing frustration over sound levels and cupping the mic broke up parts of his delivery. Yekim&apos;s third-round hook drew multiple reloads and sealed control of the room before Btizz walked off at time, with the crowd and hosts awarding Yekim a standout debut victory.
      </p>

      <div className="mt-8 space-y-6">
        {rounds.map(({ title, yekim, btizz }) => (
          <article key={title} className="rounded-2xl border border-white/10 bg-zinc-950/70 p-6">
            <h3 className="mb-4 font-display text-xl uppercase text-white">{title}</h3>
            <div className="grid gap-5 leading-relaxed text-zinc-300 md:grid-cols-2">
              <div>
                <h4 className="mb-2 font-display uppercase text-brand">Yekim</h4>
                <p>{yekim}</p>
              </div>
              <div>
                <h4 className="mb-2 font-display uppercase text-brand">Btizz</h4>
                <p>{btizz}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <h2 className="mt-10 mb-5 font-display text-3xl uppercase text-white">
        Callbacks &amp; Rebuttals
      </h2>
      <div className="grid gap-6 md:grid-cols-2">
        {[
          [
            "Pre-battle talk outside the venue",
            "Yekim turns meeting Btizz outside Peacocks Boxing into a second-round credibility angle, contrasting the praise he received off-camera with Btizz's attitude in the group chat.",
          ],
          [
            "Deeno's 'dad' angle returns",
            "Btizz anticipates the fatherhood angle left over from his Episode 22 clash with Deeno in round two; Yekim still works Deeno into round three, saying he does not need Btizz's friend to finish him.",
          ],
          [
            "Melon & wider Season 1 continuity",
            "Yekim brings back melon imagery—a callback to Btizz's own Episode 30 prop—and separates himself from 7WXVE to argue that Btizz hesitates when pressed.",
          ],
          [
            "Sound friction vs. room control",
            "Mic cupping and beat-level resets keep pulling Btizz out of pocket across all three rounds, while Yekim uses restarts and reloads to amplify his third-round chorus.",
          ],
        ].map(([title, detail]) => (
          <article key={title} className="rounded-2xl border border-white/10 bg-zinc-950/70 p-6">
            <h3 className="mb-3 font-display text-xl uppercase text-brand">{title}</h3>
            <p className="leading-relaxed text-zinc-400">{detail}</p>
          </article>
        ))}
      </div>

      <h2 className="mt-10 mb-5 font-display text-3xl uppercase text-white">
        Performance Analysis
      </h2>
      <div className="grid gap-6 leading-relaxed text-zinc-300 md:grid-cols-2">
        <article className="rounded-2xl border border-white/10 bg-zinc-950/70 p-6">
          <h3 className="mb-2 font-display text-xl uppercase text-brand">Yekim</h3>
          <p>
            For an 18-year-old making his GZone debut, Yekim showed sharp structure and crowd awareness. Each round had a clear anchor—the Iron Man / design-a-brand run in round one, the &ldquo;back off / back on&rdquo; pocket in round two, and the reloaded hook plus tennis, seashore and Bleach schemes in round three—keeping the audience locked in from start to finish.
          </p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-zinc-950/70 p-6">
          <h3 className="mb-2 font-display text-xl uppercase text-brand">Btizz</h3>
          <p>
            Btizz still landed memorable punches, particularly the Mikey name reversal, the Muay Thai flip, the Y-E-K-I-M spelling scheme and the Michael Jackson closer. However, mic-level frustration, restarts and an abrasive closing reaction to the crowd and engineer cost him composure at the moments that mattered most.
          </p>
        </article>
      </div>

      <h2 className="mt-10 mb-6 font-display text-3xl uppercase text-white">Notable Bars</h2>
      <div className="grid items-start gap-6 xl:grid-cols-2">
        {notableBars.map(([name, bars]) => (
          <article key={name} className="rounded-2xl border border-white/10 bg-zinc-950/70 p-6">
            <h3 className="mb-6 font-display text-2xl uppercase text-brand">{name}</h3>
            <ul className="space-y-6">
              {bars.map(([bar, detail]) => (
                <li key={bar} className="border-t border-white/10 pt-5">
                  <blockquote className="mb-3 font-semibold leading-relaxed text-white">
                    &ldquo;{bar}&rdquo;
                  </blockquote>
                  <p className="leading-relaxed text-zinc-400">{detail}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-brand/30 bg-zinc-950 p-6">
        <h2 className="mb-3 font-display text-2xl uppercase text-brand">Official Verdict</h2>
        <p className="leading-relaxed text-zinc-300">
          Yekim wins Episode 35 on debut. His cleaner round architecture, crowd-commanding third-round hook and multiple reloads earned loud backing from the Peacocks Boxing room, with the hosts crediting the 18-year-old for an assured first outing after Btizz left the ring at time.
        </p>
      </div>
    </section>
  );
}
