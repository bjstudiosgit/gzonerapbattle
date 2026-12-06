import type { ReactNode } from "react";

const rounds = [
  [
    "Round 1",
    "K.I.M.E.",
    "Great white versus Nemo",
    "K.I.M.E. casts himself as the great white and Deeno as Nemo. The names launch a rhyme chain that runs through heatstroke, free smoke, Deeno's ego and Heathrow. The kitchen setup makes the heatstroke punch feel like part of the same attack, while the Heathrow line gives the rhyme run a fresh image. He then questions how much of Deeno's reputation comes from GZone and whether his street persona holds up."
  ],
  [
    "Round 1",
    "Deeno",
    "The champion's reply",
    "Deeno introduces himself as the GZone champion and says his next Manchester matchup should be P1 Caps. After the shots at K.I.M.E.'s speech and age, he turns Red Bull giving you wings into a right-hook punchline. The Darren Till reference keeps the combat-sport imagery going before his TymeLess comparison. He admits his own loss and argues that K.I.M.E. lost to TymeLess when he was at his worst."
  ],
  [
    "Round 2",
    "K.I.M.E.",
    "The Viking becomes an ogre",
    "K.I.M.E. opens with chicken and chips, then turns Deeno into a dumpling he can cook and fry. Later, he asks whether Deeno is the standard the league measures itself against before saying it would be easy to lift the bar. The Viking-to-ogre flip is his most direct answer to Deeno's image. Naming Shrek and Fiona extends the comparison to a recognisable pair."
  ],
  [
    "Round 2",
    "Deeno",
    "From shootout to basketball court",
    "Deeno opens with a shootout premise and moves it onto a basketball court. He calls back to K.I.M.E.'s earlier basketball scheme, builds through shooting, backboards and dunks, and lands a name flip that evokes Shaquille O'Neal. Buzzer sounds and a layup reference keep the theme running before he returns to his GZone title claim."
  ],
  [
    "Round 3",
    "K.I.M.E.",
    "Knock-down ginger",
    "K.I.M.E. puts Deeno down for the count in the boxing setup, then lands on knock-down ginger, the name of the door-knocking prank. He uses the same kind of switch with skipping, where the exercise setup ends on unpaid rent. His deep-breath line runs into the deep end, carrying the repeated word from taking up air in the room to drowning."
  ],
  [
    "Round 3",
    "Deeno",
    "Rip the flyer",
    "Deeno builds the opening around repeated 'I don't think' lines and returns to P1 Caps for a name flip on lying. He introduces a baby picture, then brings out a copy of their shared event flyer for the 'rip K.I.M.E. apart' payoff. The hosts ask the room to cheer for each MC and announce Deeno as the winner."
  ]
];

const connections = [
  [
    "TymeLess as a form guide",
    "Deeno acknowledges that both MCs lost to TymeLess and makes the distinction about when they faced him. The comparison lets him acknowledge his own loss while disputing what the two results say about the matchup."
  ],
  [
    "The basketball callback",
    "Deeno explicitly points to a scheme K.I.M.E. used in an earlier clash. He uses the same sport as the framework for his reply, bringing the shooting language onto the court and building to the name flip."
  ],
  [
    "P1 Caps comes back",
    "Deeno names P1 Caps as the Manchester opponent he would rather face in round one. In the third, he uses Caps as the payoff to a line about lying in bars."
  ],
  [
    "Two ways to flip an image",
    "K.I.M.E. takes a nickname already attached to Deeno and swaps the Viking for Shrek. Deeno takes their shared flyer and gives the phrase 'rip K.I.M.E. apart' a literal payoff. Both moves start with something the audience already recognises, which gives each punch a short route from setup to payoff."
  ]
];

const notableBars: [string, [string, string][]][] = [
  [
    "Deeno",
    [
      [
        "The GZone's champion",
        "Deeno makes his standing in the league the premise of his opener, then uses his battle record to back it up."
      ],
      [
        "It better be P1 Caps",
        "Deeno raises a different Manchester matchup to question K.I.M.E.'s standing, then returns to Caps in the third."
      ],
      [
        "You got three of them",
        "The short count sets up the next observation about why K.I.M.E. looks tired."
      ],
      [
        "Either way he's not getting a win",
        "Deeno briefly gives K.I.M.E. credit for doing his thing before snapping back to the result he predicts."
      ],
      [
        "This right hook will give a man wings",
        "The boxing punch turns the Red Bull slogan into the payoff."
      ],
      [
        "You think Red Bull gives you wings?",
        "The repeated question keeps the same slogan alive for the follow-up."
      ],
      [
        "Just like I'm Darren Till",
        "The fighter reference extends the combat-sport imagery after the right-hook sequence."
      ],
      [
        "When I lost to TymeLess, he was at his best",
        "Deeno sets the first half of a comparison about the form TymeLess was in."
      ],
      [
        "When you lost to TymeLess, he was at his worst",
        "The parallel wording flips their shared loss into a claim about different levels of opposition."
      ],
      [
        "A proper shootout",
        "The recurring phrase sets up a switch from literal shooting imagery to shooting a basketball."
      ],
      [
        "I always dunk",
        "The short line introduces the payoff in a sequence about shots and backboards."
      ],
      [
        "If he wants to see a layup",
        "The layup reference keeps the basketball vocabulary running after the dunk and buzzer sounds."
      ],
      [
        "Let's run my trophy",
        "Deeno returns to the title claim after the basketball passage."
      ],
      [
        "They literally call him P1 Caps",
        "Deeno links the name to the idea of capping and calls back to the first round."
      ],
      [
        "When I saw we were sharing a flyer, I knew I had to rip K.I.M.E. apart",
        "The shared billing becomes the setup for a physical payoff with the flyer."
      ]
    ]
  ],
  [
    "K.I.M.E.",
    [
      [
        "What's a great white shark to a Nemo?",
        "The size and species mismatch establishes how K.I.M.E. wants the room to see the contest."
      ],
      [
        "That's like putting me against Deeno",
        "The follow-up assigns the two MCs their roles in the opening comparison."
      ],
      [
        "When the oven's open, you get heatstroke",
        "The kitchen image turns up the pressure and starts a run of linked end sounds."
      ],
      [
        "You only made your name on GZone",
        "K.I.M.E. questions how far Deeno's reputation reaches outside the league he claims to lead."
      ],
      [
        "Make your wig fly like Heathrow",
        "An airport reference turns 'fly' into the finish to the long vowel rhyme run."
      ],
      [
        "For a portion of chicken and chips",
        "The takeaway reference introduces the second round's food comparisons."
      ],
      [
        "I cook and fry this big dumpling",
        "The cooking actions carry the food angle into a visual caricature."
      ],
      [
        "When's the last time your belly could tuck in?",
        "A question briefly pauses the flow before K.I.M.E. answers himself and continues the sequence."
      ],
      [
        "Have you ever heard of Deeno running around?",
        "The question introduces the follow-up about shutting down, with 'around' and 'down' carrying the rhyme."
      ],
      [
        "Then it ain't hard to lift the bar up",
        "The line recasts Deeno's performance as the standard K.I.M.E. says he can clear."
      ],
      [
        "You ain't no Viking, more like an ogre",
        "K.I.M.E. swaps Deeno's battle nickname for the comparison the next line completes."
      ],
      [
        "Shrek and Fiona",
        "The two characters make the ogre comparison immediately recognisable."
      ],
      [
        "You'll be down for the count",
        "The boxing phrase sets up the wordplay in the next line."
      ],
      [
        "That's what we call knock-down ginger",
        "The name of the door-knocking prank doubles as the payoff for the boxing setup."
      ],
      [
        "The only skipping that you do is skip rent",
        "K.I.M.E. changes skipping from exercise into missing a payment to land the punch."
      ]
    ]
  ]
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/30 p-8 md:p-10">
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-brand" />
      <h2 className="mb-8 flex items-center gap-4 font-display text-3xl uppercase text-white">
        <span aria-hidden="true" className="h-1 w-8 bg-brand" />
        {title}
      </h2>
      {children}
    </section>
  );
}

export function DeenoVsKimeSummary() {
  return (
    <>
      <Section title="Clash Summary">
        <div className="space-y-6 font-light leading-relaxed text-zinc-300">
          <p>K.I.M.E. goes first in all three rounds of the 14 November main event at Peacocks Boxing. He opens by casting himself as a great white and Deeno as Nemo, then uses the long vowel sound to carry a run of punches from heatstroke to Heathrow. Deeno answers as the GZone champion and brings their league records into it, using their shared losses to TymeLess to argue that he faced the tougher version of him.</p>
          <p>Round two gives both MCs their clearest schemes. K.I.M.E. turns the Viking into Shrek. Deeno brings up K.I.M.E.'s previous basketball material and uses the same sport for a run through shots, dunks and buzzer sounds.</p>
          <p>The hosts get pulled into K.I.M.E.'s ginger jokes in the third. Deeno closes with a baby picture and a copy of the flyer they shared. Darren calls for noise for each MC and Deeno takes the official win.</p>
        </div>
      </Section>

      <Section title="Round Structure">
        <div className="grid gap-6 md:grid-cols-2">
          {rounds.map(([round, name, title, detail]) => (
            <article key={title} className="rounded-2xl border border-white/10 bg-zinc-950/70 p-6">
              <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-brand">{round} - {name}</p>
              <h3 className="mb-4 font-display text-xl uppercase text-white">{title}</h3>
              <p className="font-light leading-relaxed text-zinc-400">{detail}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Callbacks & Rebuttals">
        <div className="grid gap-6 md:grid-cols-2">
          {connections.map(([title, detail]) => (
            <article key={title} className="rounded-2xl border border-white/10 bg-zinc-950/70 p-6">
              <h3 className="mb-3 font-display text-xl uppercase text-brand">{title}</h3>
              <p className="font-light leading-relaxed text-zinc-400">{detail}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Performance Analysis">
        <div className="space-y-8 font-light leading-relaxed text-zinc-400">
          <article>
            <h3 className="mb-3 font-display text-2xl uppercase text-brand">Deeno</h3>
            <p>Deeno gives each round a distinct anchor. The champion refrain makes league standing the argument of his first round. The basketball scheme gives the second a run of connected images, and the repeated 'I don't think' lines in the third make way for the props. His round-two high point is the shift from a shootout to a court, where the language of taking a shot fits both ideas. His strongest closing punch is the flyer because the crowd can see the payoff as he delivers it.</p>
          </article>
          <article>
            <h3 className="mb-3 font-display text-2xl uppercase text-brand">K.I.M.E.</h3>
            <p>K.I.M.E. works best with short, recognisable images. He moves through a long rhyme sequence in the opening, then sharpens the caricature in round two by answering the Viking nickname with Shrek and Fiona. The boxing setup in the final round gives the knock-down ginger line two meanings. His longer personal passages accumulate insults. The strongest sequences give the listener a specific image to hold on to or change the meaning of a word on the last beat, as he does with skipping rent.</p>
          </article>
        </div>
      </Section>

      <Section title="Evidence: Props Used">
        <div className="grid gap-6 font-light leading-relaxed text-zinc-400 md:grid-cols-2">
          <article>
            <h3 className="font-display text-xl uppercase text-white">Baby photo of K.I.M.E.</h3>
            <p className="mb-3 mt-1 text-sm text-brand">Used by Deeno - Round 3</p>
            <p>Deeno introduces the photo as K.I.M.E. as a baby. It gives the room a visual reference for the run of age and appearance jokes.</p>
          </article>
          <article>
            <h3 className="font-display text-xl uppercase text-white">GZone K.I.M.E. vs Deeno Flyer</h3>
            <p className="mb-3 mt-1 text-sm text-brand">Used by Deeno - Round 3</p>
            <p>Deeno says he knew he had to rip K.I.M.E. apart as soon as he saw them sharing a flyer. Bringing out the flyer turns that setup into a visual punch.</p>
          </article>
        </div>
      </Section>

      <Section title="Notable Bars">
        <div className="grid items-start gap-6 xl:grid-cols-2">
          {notableBars.map(([name, bars]) => (
            <article key={name} className="rounded-2xl border border-white/10 bg-zinc-950/70 p-6">
              <h3 className="mb-6 font-display text-2xl uppercase text-brand">{name}</h3>
              <ul className="list-none space-y-6">
                {bars.map(([bar, detail]) => (
                  <li key={bar} className="border-t border-white/10 pt-5">
                    <blockquote className="mb-3 font-semibold leading-relaxed text-white">&ldquo;{bar}&rdquo;</blockquote>
                    <p className="font-light leading-relaxed text-zinc-400">{detail}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
