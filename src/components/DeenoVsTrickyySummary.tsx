import { Link } from "react-router-dom";

const notableBars: { name: string; slug: string; bars: [string, string][] }[] = [
  {
    name: "Deeno",
    slug: "deeno",
    bars: [
      [
        "You should not have dropped the mic, Trickyy.",
        "Immediate opener calling straight back to Trickyy's viral mic drop against 7WXVE.",
      ],
      [
        "I think that Trickyy should meditate — otherwise might not make it to Heaven's gate. The way you're acting is no good for the family — your kids will turn out like 7WXVE.",
        "Ties Trickyy's stage behaviour to his previous opponent 7WXVE as a crowd-friendly warning.",
      ],
      [
        "You got a midget chest with a pigeon neck and you pissed the bed — got the same face as a stick insect, because you spent all your life sniffing ket.",
        "Rapid internal rhyme chain in round one that stopped Peacocks Boxing and triggered an instant reload.",
      ],
      [
        "When Jay told us to prepare our lines, that doesn't mean it's a sniffing session.",
        "Clean double meaning turning Ginga Jay's battle prep into a direct jab.",
      ],
      [
        "You made a diss track about Roman — no one in GZone rates your songs.",
        "Dismisses Trickyy's music while planting the Roman storyline ahead of round three.",
      ],
      [
        "Your girlfriend looks like a Benidorm skit. I want you to know that your girl is butters — that's why she's got spreadable legs.",
        "Classic UK slang wordplay turning 'butters' straight into a sharp punchline that drew another reload.",
      ],
      [
        "Know you're the David to her Victoria — but broski, I would've kept her a secret.",
        "Flips the Beckham couple reference into a cheeky late round-one dig.",
      ],
      [
        "Afro looks like a foster kid — Tracy Beaker, has somebody lost a kid?",
        "Targets Afrodon directly after his round-two tag-in, drawing a loud reload and setting up Afrodon's round-three rebuttal.",
      ],
      [
        "If Trickyy was on the Titanic, then I would have been an iceberg to rock the ship.",
        "Simple, punchy disaster imagery during his solo 2v1 round.",
      ],
      [
        "I ain't gonna lie, I think Trickyy is an odd one — and his girlfriend's built like an oblong.",
        "Tight shape rhyme keeping comedic momentum moving through round two.",
      ],
      [
        "You need a scrap with your barber... What do we need teams for? I am number one.",
        "Turns the 2v1 disadvantage against Trickyy and Afrodon into a direct statement of league dominance.",
      ],
      [
        "Why are you dropping the mic so much, bro?",
        "Live mid-round heckle twisting Trickyy's signature gimmick back against him.",
      ],
      [
        "They wanna talk stats — I've been number one for a year, none of you men can do that.",
        "Points straight to his unbroken Season 1 top-of-the-table run to shut down the challengers.",
      ],
      [
        "No one cares that you made 2K — I've got ten times that in my trading account.",
        "Shifts from battle stats into a financial flex aimed across the ring.",
      ],
      [
        "Someone tell Trickyy that he looks like a neek, and it smells like he hasn't showered in weeks.",
        "Takes the first round-three handoff from Roman with blunt, high-energy cadence.",
      ],
      [
        "M.J looks like he can't sleep unless in his bed he's counting sheep... Silly little daft twat, looks like he goes Butlins with a man bag.",
        "Immediately addresses M.J's round-three entrance with rapid UK caricature jokes.",
      ],
      [
        "Calm it — these man are only bad when they're barring at GZone. We're in a boxing ring, I guarantee none of the pussies are on sparring.",
        "Uses the Peacocks Boxing ring setting to challenge all three opponents at once.",
      ],
      [
        "If I kick chest like a Spartan, I'll have the whole empire that the Roman marches — if Roman's marching, I march with bro, there's no hope now for these useless bastards.",
        "Ties his Spartan line straight into Roman standing beside him, paying off his round-two teaser.",
      ],
      [
        "I ain't gonna lie, my bro had better days — if I brought TymeLess, you would get pepper sprayed. And Ryno, fuck your insides, I'm not the one that came here with an NFA.",
        "Fires back on both the TymeLess absence and Trickyy's round-two Ryno line right at the buzzer.",
      ],
    ],
  },
  {
    name: "Trickyy",
    slug: "tricky",
    bars: [
      [
        "You ain't fat 'cause it runs in your family — you're fat 'cause nobody runs in your family.",
        "Opens the battle immediately with a sharp misdirection twist that gets the room laughing.",
      ],
      [
        "Me, I go work every day on a forklift — you lift forks and pile on the calories.",
        "Clean wordplay contrasting warehouse work (forklift) with eating (lift forks).",
      ],
      [
        "140 BPM — man's got 140 BMI.",
        "Links classic grime tempo straight into a weight punch without dropping pace.",
      ],
      [
        "He was heavy when he started PenGame, but now he's put on some decent size.",
        "Tracks Deeno's battle-rap timeline as a weight-gain progression.",
      ],
      [
        "He ain't known for his flows or breathing — but he is known though for eating pies.",
        "Contrasts breath control and delivery with a blunt terrace-style punchline.",
      ],
      [
        "Deeno smelly — can't see his penis 'cause of his belly.",
        "Short, punchy couplet built for instant crowd reaction.",
      ],
      [
        "Before this clash he had chicken and chips, liquorice sticks and a fillet of fish — Mars bar, Crunchie, Snickers and Twix, anything else that is still in his fridge.",
        "Extended fast-food and confectionary list that delivered his clearest round-one crowd stretch.",
      ],
      [
        "This clash coming like Fat Joke Central.",
        "Self-aware pause acknowledging he is leaning heavily into one lane after the 11th-hour card switch.",
      ],
      [
        "Loves chicken and lentil soup — minus the soup and minus the lentils.",
        "Crisp twist line stripping the meal straight back to chicken.",
      ],
      [
        "Ain't no Viking — even the Vikings have better dentals.",
        "Closes round one by targeting Deeno's trademark nickname right before the handoff.",
      ],
      [
        "Bare chairs snap this Christmas, all of your family are fat like Norbit.",
        "Kicks off the round-two back-to-back with Afrodon using festive timing and a sharp movie comparison.",
      ],
      [
        "PenGame used you for views on YouTube, hyped up, then you got abandoned for it.",
        "Targets Deeno's history with PenGame and questions his standing off the platform.",
      ],
      [
        "Everyone in here calling Ryno a rapist — you're the one who got remanded for it.",
        "Shock accusation in round two that sparked a big wheel-up and drew a loud reaction from Ryno ringside.",
      ],
      [
        "Man never stays at his own house — says he's a freestyle master, I swear my man's got all of that wrote down.",
        "Picks up straight off Afrodon's 'Tapped's house' line to attack Deeno's Freestyle League credentials.",
      ],
      [
        "Herbivore — looked like he never eaten dessert before, used to actually fit in his shirt before.",
        "Tight '-ert before' internal rhyme run during his middle round-two exchange.",
      ],
      [
        "Only one winner when I say it ain't you — every single thing that you say, it ain't true. Come looking like some nursery rhyme — got mummy bear, daddy bear, baby bear too.",
        "Opens round three's three-way back-to-back by roasting Deeno's corner as the Goldilocks three bears.",
      ],
      [
        "Tops coming off when I aim for your head — see I'm making a statement about Laila's arrest. After this clash and a few Wray & Nephews, these two probably sharing a bed.",
        "Jumps back in mid-round three to take aim at both Deeno and Roman's closeness.",
      ],
      [
        "I don't wanna hear a man beg for a wheel-up — go get a real job... pay for the plates that you're eating your meals off.",
        "Directly undercuts Deeno's reloads by returning to his working-man angle in round three.",
      ],
    ],
  },
  {
    name: "Afrodon",
    slug: "afrodon",
    bars: [
      [
        "You treat girls like you rap 'cause you force it.",
        "Steps in as the first tag-in of the clash in round two, taking the mic straight from Trickyy with a sharp double meaning.",
      ],
      [
        "TymeLess ain't the name his mum called him — someone tell William, this is not innocent teens that you should go around stalking.",
        "Leftover prepared material from the original TymeLess booking, highlighting the 11th-hour adjustments.",
      ],
      [
        "If Deeno's the best then let me ask how — how's Deeno the GZone landlord when he spent last year staying at Tapped's house?",
        "Sharp Season 1 continuity punch reviving Episode 1 history against Deeno's 'my house' claim.",
      ],
      [
        "Btizz got in his feelings, said I'm not decent, I don't believe him — think that he's been on the Maggies all evening.",
        "Spreads fire across the GZone roster in his second round-two stanza.",
      ],
      [
        "Try back 1FLAYMAH in a fight and get yourself beaten up.",
        "Pulls wider December card tensions straight into the tag-team ambush.",
      ],
      [
        "I have to call Deeno an astronaut — he gets Mars bars quick at the store.",
        "Clever space-to-chocolate flip picking up Trickyy's Mars bar theme from round one.",
      ],
      [
        "Got wrongs that you still need to answer for — laughed at CJ in a cancer ward.",
        "Raises a serious Season 1 callback to shift the room's temperature late in round two.",
      ],
      [
        "TymeLess built like Professor Doofenshmirtz.",
        "Left-field Phineas & Ferb cartoon visual from his reworked TymeLess material.",
      ],
      [
        "Deeno, when it comes to flowing, I swear you're not gonna put in a show in it — it's mad that you mentioned Tracy Beaker, 'cause that's where all of your kids are going!",
        "The clash's standout live freestyle rebuttal in round three, flipping Deeno's round-two bar straight back off the top.",
      ],
      [
        "Freestyling right now when I'm flowing — only glazing, that's what they're showing.",
        "Highlights his off-the-top delivery while mocking the hype around Team Deeno.",
      ],
      [
        "I swear that you're only failing — OGs, why are they only glazing? This time I'll leave no one remaining.",
        "Challenges the veteran favouritism shown to Deeno inside Peacocks Boxing.",
      ],
      [
        "Mentioned KSI, but you don't even make that from a year off GZone — say what you want, I don't care 'cause there's no way that they are better than me though.",
        "Flips Deeno's money and platform boasts straight back on his GZone earnings.",
      ],
    ],
  },
  {
    name: "M.J",
    slug: "mj",
    bars: [
      [
        "We can run an MMA style like Shogun — none about gun show, you ain't got no gun.",
        "Enters in round three to make it a three-way back-to-back, chaining UFC legend Shogun Rua into 'gun show / no gun' wordplay.",
      ],
      [
        "Go mental and pop man like Cola — put a big pipe in your original soda.",
        "Follows up immediately with rapid fizzy-drink imagery to stamp his presence on the beat.",
      ],
      [
        "Came to take their breath like I'm David Blaine — say I'm suited for this, tailor-made, came to spray his skin, don't fade away.",
        "Jumps back in with a slick illusionist and tailoring pocket, showing clean cadence control.",
      ],
      [
        "Best tick off the app 'fore you lose it — just like one American student.",
        "Switches pace on his third round-three burst with a sharp online-culture punchline.",
      ],
      [
        "I wonder what your mum would do if she found out her son's been using.",
        "Presses directly on personal habits before passing the mic back to Afrodon.",
      ],
      [
        "Afro and Trickyy, I heard Deeno been sleeping with Tizzy — I'll box TymeLess like Saunders, no Billy.",
        "Closes Team Trickyy's round three by saluting his teammates and dropping a Billy Joe Saunders boxing flip inside Peacocks Boxing.",
      ],
    ],
  },
  {
    name: "Roman",
    slug: "roman",
    bars: [
      [
        "Wagwan Trickyy, you little divvy — I've got yard, he's got a bivvy.",
        "Opens his round-three tag-in instantly on gritty grime cadence, contrasting owning a yard against a bivvy tent.",
      ],
      [
        "He wouldn't win this, he's not a chippy — should've sent TymeLess, shout out Billy.",
        "Dismisses Trickyy's chances while nodding to the absent TymeLess and setting up his EastEnders pocket.",
      ],
      [
        "I've been the darkest, man's young Philly.",
        "Keeps the tight '-illy' rhyme scheme locked on beat with a nod to Phil Mitchell.",
      ],
      [
        "You stepping into GZone, we're silly — they gave you Roman, oh what a pity.",
        "Uses his undefeated Season 1 reputation as immediate intimidation.",
      ],
      [
        "Death Bianca, you be Ricky — you coming to the East be an ender.",
        "Layers EastEnders characters (Bianca and Ricky) and Canning Town geography into a slick East London punchline.",
      ],
      [
        "Can't bring you over, it's clash for a member.",
        "Pulls rank as a core Season 1 roster name against a newcomer.",
      ],
      [
        "It's written in the stars like I said — you're tall, but you're small with the tiniest temper.",
        "Contrasts Trickyy's physical height against his composure under pressure.",
      ],
      [
        "The only thing that's tricky about you is the fact that you're new, but I'll still go end ya.",
        "Neat name flip reducing Trickyy's threat to rookie unpredictability.",
      ],
      [
        "We'll all remember when Trickyy got sent back home in a blender.",
        "High-impact line closing his opening stretch before handing straight over to Deeno.",
      ],
      [
        "Look, back from the press play — Smooth Criminal, yeah I'm badder than them mate.",
        "Returns for a second round-three burst, kicking off a rapid Michael Jackson scheme straight at M.J.",
      ],
      [
        "Man in the Mirror said you are the best — here at GZone I said I'm catching an MJ.",
        "Flips two classic Michael Jackson records straight into M.J's stage name.",
      ],
      [
        "Out this world, yeah I've been Moonwalking — to keep it the same I'm maxing the leg day.",
        "Extends the Moonwalk wordplay cleanly across the beat without losing momentum.",
      ],
      [
        "Afrodon is dead weight — he looks like Hey Arnold's best mate!",
        "The Gerald (Hey Arnold!) visual comparison aimed at Afrodon that detonated Peacocks Boxing and triggered the massive round-three reload.",
      ],
    ],
  },
];

const rounds = [
  {
    title: "Round 1 · 1v1 Opener — Trickyy vs Deeno",
    sideAName: "Trickyy",
    sideA:
      "Trickyy takes first turn and goes all-in on rapid-fire fat and food jokes—opening with 'nobody runs in your family', pairing 140 BPM with 140 BMI, rattling off a full snack menu and calling the clash 'Fat Joke Central' before jabbing at Deeno's Viking nickname.",
    sideBName: "Deeno",
    sideB:
      "Deeno opens with 'you should not have dropped the mic' and shifts the tone straight to ruthless disrespect. His Facebook shock opener, 7WXVE callback, 'midget chest / stick insect / sniffing ket' chain and 'spreadable legs' wordplay trigger multiple reloads, while he also plants the seed for Roman by mentioning Trickyy's diss track.",
  },
  {
    title: "Round 2 · 2v1 Tag-In — Trickyy & Afrodon vs Deeno solo",
    sideAName: "Trickyy & Afrodon (Afrodon jumps in)",
    sideA:
      "Afrodon becomes GZone's first-ever mid-battle tag-in, stepping up to go back-to-back with Trickyy. Trickyy sparks a big wheel-up flipping the Ryno accusation and attacks Deeno's PenGame history and freestyle claims, while Afrodon revives Episode 1 lore ('how's Deeno the GZone landlord when he stayed at Tapped's house?'), lands the 'astronaut / Mars bars' punchline, and works through leftover TymeLess bars.",
    sideBName: "Deeno (Going 2v1 solo)",
    sideB:
      "Declaring he doesn't need backup for round two, Deeno takes Trickyy and Afrodon head-on alone. He immediately roasts Afrodon as 'Tracy Beaker' (earning a huge reload), compares Trickyy to the Titanic, heckles him for dropping the mic, flexes his year-long #1 ranking and trading account, and finishes by teasing 'Roman's marching' for round three.",
  },
  {
    title: "Round 3 · 3v2 Finale — Trickyy, Afrodon & M.J vs Roman & Deeno",
    sideAName: "Trickyy, Afrodon & M.J (M.J jumps in)",
    sideA:
      "M.J steps into the ring to turn Team Trickyy into a rapid three-way back-to-back. Trickyy hits Deeno's corner with the nursery-rhyme joke and tells him to stop begging for wheel-ups; M.J drops four sharp bursts featuring Shogun/Cola wordplay, his David Blaine / tailor-made pocket, and a Billy Joe Saunders line; and Afrodon steals the team's biggest moment with a live freestyle rebuttal flipping Deeno's Tracy Beaker bar straight back.",
    sideBName: "Roman (Jumped in) & Deeno",
    sideB:
      "Deeno tags in Roman to make it 3v2, and the pair trade back-to-back across two killer stretches. Roman opens on a fierce grime pocket—yard vs. bivvy, EastEnders wordplay and sending Trickyy 'home in a blender'—before Deeno tears into all three opponents and challenges them to spar in the ring. Roman then returns with a four-bar Michael Jackson scheme at M.J and the viral 'Hey Arnold's best mate' line at Afrodon that forces a massive reload, before Deeno closes out with shots at TymeLess and Ryno.",
  },
];

const performers: {
  name: string;
  slug: string;
  paragraphs: string[];
}[] = [
  {
    name: "Deeno",
    slug: "deeno",
    paragraphs: [
      "Deeno was the anchor of FX2, carrying all three rounds while adapting on the fly to three different opponents. After absorbing Trickyy's opening comedy run, he immediately raised the temperature in round one—forcing multiple reloads with blunt internal rhymes and personal shock while planting the Roman storyline early.",
      "His boldest move came in round two when Afrodon tagged in and Deeno turned down backup to take the 2v1 solo. Even with a couple of rough resets after admitting he wrote material late, his poise never slipped: landing the reloaded Tracy Beaker line on Afrodon, checking Trickyy over dropping the mic, and then going back-to-back with Roman in round three to bring the house down and secure the crowd verdict.",
    ],
  },
  {
    name: "Trickyy",
    slug: "tricky",
    paragraphs: [
      "Trickyy stayed in the mix across all three rounds, opening on the front foot with sharp, accessible comedy—'nobody runs in your family', the forklift/lift-forks wordplay, '140 BPM / 140 BMI' and his fast-food rhyme run kept Peacocks Boxing laughing throughout round one, while his round-two Ryno reversal sparked Team Trickyy's loudest reload.",
      "Because the originally scheduled clash included TymeLess, Trickyy had to rethink prepared material at the 11th hour. That late change kept his performance less focused than his usual best—leaning heavily into one weight-joke lane ('Fat Joke Central') in round one and leaving a few leftover TymeLess angles woven into round two before sharing the stage with Afrodon and M.J.",
    ],
  },
  {
    name: "Afrodon",
    slug: "afrodon",
    paragraphs: [
      "Afrodon made GZone history as the first MC to jump in mid-battle, joining Trickyy back-to-back in round two. His best moments leaned on Season 1 lore and sharp reflexes—questioning how Deeno could be the 'GZone landlord' after staying at Tapped's house, chaining the astronaut/Mars bar punch onto Trickyy's round one, and delivering the clash's cleanest live freestyle rebuttal in round three by flipping Deeno's Tracy Beaker bar straight back off the top.",
      "Like Trickyy, Afrodon had to rework prepared bars at the 11th hour once TymeLess could not make the event. That left several TymeLess and side-roster references mixed into his round-two bars, keeping his overall outing from feeling as tight and targeted as he normally is—though his live round-three flip proved his Freestyle League instincts.",
    ],
  },
  {
    name: "M.J",
    slug: "mj",
    paragraphs: [
      "M.J waited until round three to step into the ring, turning Team Trickyy into a three-man rotation. Even with only four compact back-to-back bursts, he brought immediate sharpness—opening with Shogun/Cola wordplay and gliding smoothly through his David Blaine / tailor-made pocket.",
      "Because his cameo was split into quick back-to-back handoffs alongside Trickyy and Afrodon, he had less room to build an extended angle against Deeno. Still, his clean delivery, personal jabs and closing Billy Joe Saunders nod gave Team Trickyy extra energy right when the round needed lift.",
    ],
  },
  {
    name: "Roman",
    slug: "roman",
    paragraphs: [
      "Roman's round-three entrance was the decisive turning point of FX2. Answering the diss-track tension planted in round one, he locked straight onto the beat with a ruthless grime pocket—moving from yard-versus-bivvy and 'they gave you Roman, oh what a pity' into EastEnders wordplay and sending Trickyy 'home in a blender'.",
      "Rather than stopping after one verse, Roman stepped back in after Deeno's stretch to tear through both of Team Trickyy's tag-ins: chaining four Michael Jackson references straight at M.J before dropping the viral 'Hey Arnold's best mate' line at Afrodon that detonated Peacocks Boxing for a huge reload and effectively sealed the crowd vote.",
    ],
  },
];

export default function DeenoVsTrickyySummary() {
  return (
    <section
      aria-labelledby="deeno-trickyy-summary"
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/30 p-8 md:p-10"
    >
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-brand" />

      <h2 id="deeno-trickyy-summary" className="mb-6 font-display text-3xl uppercase text-white">
        Clash Summary
      </h2>
      <p className="leading-relaxed text-zinc-300">
        FX2 on the 18 December card at Peacocks Boxing unveiled a brand-new GZone Freestyle League format: at any moment during the battle, either MC could tag in a teammate or fellow battler to jump into the ring. What began as a 1v1 between Deeno and Trickyy erupted into England&apos;s first 3v2 tag-team clash when{" "}
        <Link to="/afrodon" className="font-semibold text-brand hover:underline">Afrodon</Link> and{" "}
        <Link to="/mj" className="font-semibold text-brand hover:underline">M.J</Link> jumped in for Trickyy and{" "}
        <Link to="/roman" className="font-semibold text-brand hover:underline">Roman</Link> tagged in alongside Deeno.
      </p>
      <p className="mt-4 leading-relaxed text-zinc-300">
        The originally scheduled clash had included{" "}
        <Link to="/tymeless" className="font-semibold text-brand hover:underline">
          TymeLess
        </Link>
        , who was unable to make the event. That 11th-hour change forced Trickyy and Afrodon to rethink and rework bars they had already crafted right before stepping into the ring—leaving a few TymeLess references in the mix and keeping their performances from being as sharp as they normally would be.
      </p>
      <p className="mt-4 leading-relaxed text-zinc-300">
        Trickyy opened with sharp comedy before Deeno tore through round one with reloaded shock and wordplay. Afrodon jumped in first during round two to go back-to-back with Trickyy, but Deeno refused backup and handled the 2v1 alone—landing a reloaded Tracy Beaker bar on Afrodon and teasing Roman&apos;s entrance. M.J then joined Trickyy and Afrodon for a three-way round three highlighted by Afrodon&apos;s live freestyle rebuttal, before Roman and Deeno answered back-to-back—with Roman&apos;s Michael Jackson scheme and reloaded &ldquo;Hey Arnold&apos;s best mate&rdquo; punch sealing the crowd verdict.
      </p>

      <div className="mt-8 space-y-6">
        {rounds.map(({ title, sideAName, sideA, sideBName, sideB }) => (
          <article key={title} className="rounded-2xl border border-white/10 bg-zinc-950/70 p-6">
            <h3 className="mb-4 font-display text-xl uppercase text-white">{title}</h3>
            <div className="grid gap-5 leading-relaxed text-zinc-300 md:grid-cols-2">
              <div>
                <h4 className="mb-2 font-display uppercase text-brand">{sideAName}</h4>
                <p>{sideA}</p>
              </div>
              <div>
                <h4 className="mb-2 font-display uppercase text-brand">{sideBName}</h4>
                <p>{sideB}</p>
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
            "Tracy Beaker flipped live in Round 3",
            "Deeno calls Afrodon 'Tracy Beaker' during his solo round two; Afrodon immediately flips it off the top in round three ('that's where all of your kids are going'), proving his freestyle instincts under pressure.",
          ],
          [
            "Roman's diss track sets up his tag-in",
            "Deeno brings up Trickyy's diss track about Roman in round one, warns 'Roman's marching' at the end of round two, and then brings Roman straight into the ring for round three—where Roman torches all three opponents and sparks the night's biggest reload.",
          ],
          [
            "Season 1 continuity from Episode 1 onward",
            "Afrodon revives Episode 1 history in round two by questioning how Deeno can be the 'GZone landlord' after staying at Tapped's house, Trickyy gets a wheel-up flipping the Ryno accusation, and Deeno answers with his year at #1 and a parting shot at Ryno's NFA.",
          ],
          [
            "Drop Mic & 7WXVE callbacks",
            "Deeno opens by warning Trickyy he shouldn't have dropped the mic, jokes his kids will turn out like 7WXVE, and calls him out mid-round two for dropping the mic again.",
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
        {performers.map(({ name, slug, paragraphs }) => (
          <article key={name} className="rounded-2xl border border-white/10 bg-zinc-950/70 p-6">
            <h3 className="mb-3 font-display text-2xl uppercase text-brand">
              <Link to={`/${slug}`} className="hover:text-white transition-colors">
                {name}
              </Link>
            </h3>
            <div className="space-y-3 text-sm sm:text-base leading-relaxed text-zinc-300">
              {paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </article>
        ))}
      </div>

      <h2 className="mt-10 mb-6 font-display text-3xl uppercase text-white">
        Notable Bars
      </h2>
      <div className="grid items-start gap-6 xl:grid-cols-2">
        {notableBars.map(({ name, slug, bars }) => (
          <article key={name} className="rounded-2xl border border-white/10 bg-zinc-950/70 p-6">
            <h3 className="mb-6 font-display text-2xl uppercase text-brand">
              <Link to={`/${slug}`} className="hover:text-white transition-colors">
                {name}
              </Link>
            </h3>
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
          Deeno takes FX2 after the crowd vote called by Darren, making it 2–0 in the Freestyle League. Ginga Jay credited Roman, Afrodon and M.J for making GZone&apos;s first 3v2 tag-team clash an instant room-shaker, with Deeno&apos;s solo round two and his reloaded round-three back-to-back with Roman carrying the decision.
        </p>
      </div>
    </section>
  );
}
