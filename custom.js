// Frequency Oasis — Reverb Masterclass
// Lessons, live convolution playground, scenario quiz, cheat sheet, reference.

const LS_PROGRESS = "fo-reverb-progress-v1";
const LS_QUIZ = "fo-reverb-quiz-best-v1";
const loadJSON = (k, fb) => { try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch { return fb; } };
const saveJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

/* ---------------- CONTENT ---------------- */

const LESSONS = [
  {
    id: "what", level: "Foundation", title: "1. What reverb actually is", mins: 8,
    essence: "Reverb is not an effect you add. It is a room you record.",
    body: [
      "Play a clap in a closet and in a cathedral. The clap is identical — what changes is the thousands of reflections that follow it, arriving later and quieter each time. That reflection tail is reverb. Every reverb plug-in is trying to answer one question: what room is this sound in?",
      "That framing matters because it reverses how most beginners work. They scroll presets. Professionals instead decide three things first: how big is the space, how far away is the source, and how lively are the walls. Every parameter on every reverb is just a way of adjusting those three things.",
      "One hard rule follows from the physics: in small spaces, reflections arrive within roughly 50 milliseconds. Your ear fuses them into the direct sound and hears 'presence and size'. In large spaces, reflections arrive later and sparser, and you hear a distinct tail. If your reverb sounds like a separate echo rather than a space, something in that relationship is wrong.",
    ],
    keyPoints: [
      "Reverb = the reflection tail of a space, not a sound added on top.",
      "Decide size, distance, and liveliness before touching any knob.",
      "Early reflections (<~50 ms) fuse with the dry sound and create size. Late reflections create the tail you hear as space.",
      "If you hear echo instead of space, the space is too big, too long, or too wet for the source.",
    ],
    callout: { kind: "rule", title: "The one-sentence test", text: "Solo the track and ask: 'What room is this in, and how far is the singer standing from me?' If you cannot answer both, you do not have a reverb choice yet — you have a preset." },
    tryIt: "Clap once in three different rooms (bathroom, bedroom, stairwell). Notice the bathroom is bright and short, the stairwell longer and darker. You already know reverb. The course just gives you the vocabulary.",
    check: { q: "A vocal sounds like it is being sung inside a giant cave, but the song is an intimate acoustic ballad. What is the most likely problem?", options: ["Decay is too long for the room the song implies", "Pre-delay is too short", "Mix is too dry", "The reverb type is algorithmic"], answer: 0, why: "Decay sets perceived room size. A long tail on an intimate song puts the singer in a cave. Shorten decay first; then adjust level." },
  },
  {
    id: "types", level: "Foundation", title: "2. Every reverb type, and when each earns its place", mins: 14,
    essence: "Seven families. They differ in reflection density, tonal character, and how the tail blooms.",
    body: [
      "Room: short decay (roughly 0.3–1.2 s), sparse early reflections, often a slightly boxy colour. Use it to place a dry studio recording into a believable small space — drum overheads, acoustic guitar, dialogue. It is the least noticeable and often the most professional choice.",
      "Hall: smooth, dense, long (2–4 s), with a slow bloom. Built for orchestras, choirs, big pop ballads and cinematic strings. The tail should feel like it wraps the source. Failure mode: everything melts into soup, especially with fast, busy material.",
      "Cathedral / Church: hall taken to the extreme — 4–8 s, very diffuse, enormous bloom. Choir, organ, ambient pads, film scores. Almost never for a lead vocal in a modern pop mix; it eats transients and intelligibility.",
      "Plate: a thin metal sheet excited by a transducer. Bright, smooth, dense, with a fast onset and a shimmering top end; no real 'room'. The classic vocal glue of the 60s–80s and still the default choice for pop leading vocals because it adds sheen without moving the singer backwards as much as a hall does.",
      "Spring: coils in a guitar amp. Metallic, twangy, splashy, with a characteristic 'boing' modulation. Instant surf-rock / Americana / dub character on guitar. On vocals it reads as a novelty within about four bars — use deliberately.",
      "Chamber: a real small reflective room with hard walls (famously, Capitol Studios). Brighter and more coloured than a room, decay roughly 1–2.5 s. A character space for vocals and drums when a room is too neutral and a hall is too much.",
      "Ambience: very short (0.15–0.5 s), mostly early reflections, minimal tail. Not really 'heard' as reverb — it removes the dead, close-up studio feel and puts a source at a believable distance. This is the most underused type by beginners.",
    ],
    keyPoints: [
      "Room — believable small space. Drums, acoustic sources, dialogue.",
      "Hall — smooth long bloom. Orchestra, choir, ballads, pads.",
      "Cathedral — extreme length and diffusion. Choir, organ, ambient. Rarely a pop lead vocal.",
      "Plate — bright, smooth sheen, no room. Pop vocal glue.",
      "Spring — metallic splash. Guitar character, surf, dub. Novelty on vocals.",
      "Chamber — bright character room. Vocals/drums when neutral room is too plain.",
      "Ambience — short, mostly early reflections. Distance without an audible tail.",
    ],
    callout: { kind: "rule", title: "Type follows job, not genre", text: "'Ballads use hall' is a starting bias, not a rule. The rule: pick the space whose size and character match the emotion and the arrangement density. Sparse song + big emotion = long reverb is affordable. Busy song = short, or your mix turns to fog." },
    tryIt: "Open the Playground tab. Play the melody dry, then cycle Room → Hall → Plate → Spring at the same wet level. Listen for what changes besides length: brightness, bloom speed, and whether the source moves backwards.",
    check: { q: "A lead vocal needs gloss and sheen but must stay upfront and intimate. Best first choice?", options: ["Cathedral", "Plate with moderate decay", "Spring at 40% wet", "Hall with a 6 s decay"], answer: 1, why: "Plate adds brightness and density with a fast onset and relatively little sense of distance. Cathedral and long hall push the singer backwards; spring is a character effect, not glue." },
  },
  {
    id: "params1", level: "Core parameters", title: "3. Decay, pre-delay, and size", mins: 12,
    essence: "Decay says how long. Pre-delay says how far. Size says how big.",
    body: [
      "Decay time (often labelled RT60) is how long the tail takes to fall 60 dB. In practice you hear the first 15–25 dB of it, so a '3 s decay' sounds like roughly a second and a half of audible tail. Judge decay by ear in context, not by the number — but know the ranges: ambience 0.15–0.5 s, room 0.3–1.2 s, chamber 1–2.5 s, plate 1.5–3.5 s, hall 2–4.5 s, cathedral 4–8 s.",
      "Pre-delay is the gap between the dry transient and the first reflections arriving. It does two jobs at once. Perceptually, more pre-delay reads as 'the source is farther from the walls' — the direct sound stays clear and the space sits behind it. Musically, it protects intelligibility: consonants land before the wash starts. 10–30 ms suits most vocals; 40–80 ms (even tempo-synced) is a deliberate effect for big ballads and drum rooms.",
      "Size (room size / scale) changes the spacing of reflections. A bigger size stretches the gaps between early reflections and darkens the colour slightly; smaller compresses them. Size and decay are cousins but not twins: you can have a large, dead room (big, short) or a small, lively one (small, long).",
      "The practical sequence: set decay to fit the song's space and tempo, set pre-delay to keep the lyric/transient intelligible, then set level last. Beginners set level first, wonder why it is muddy, and reach for EQ to fix a timing problem.",
    ],
    table: {
      head: ["Parameter", "Perceived effect of increasing it", "Typical range"],
      rows: [
        ["Decay", "Bigger space, longer tail, more wash", "0.2 s ambience → 6 s cathedral"],
        ["Pre-delay", "Source feels farther from walls; clearer transients", "0–20 ms subtle · 20–60 ms vocal clarity · 80 ms+ effect"],
        ["Size", "Reflections spread out; slightly darker, larger room", "0.5× tight closet → 2× warehouse"],
      ],
    },
    callout: { kind: "warn", title: "Long decay + fast tempo = mud", text: "At 120 BPM a beat is 500 ms. A 3 s decay stacks roughly six tails on top of each other. If the arrangement is busy or fast, cut decay roughly in half, or duck the reverb (lesson 9) so the tail only blooms in the gaps." },
    tryIt: "In the Playground: set Hall, decay 2.5 s, wet 30%. Now raise pre-delay from 0 to 60 ms. The singer steps forward even though nothing got louder. That is pre-delay doing its job.",
    check: { q: "Lyrics are clear dry, but vanish when the reverb comes up — same decay, same level. First knob to try?", options: ["Raise pre-delay to 20–40 ms", "Shorten decay to under 0.5 s", "Lower the size control", "Turn damping fully down"], answer: 0, why: "Pre-delay separates the transient from the tail onset, restoring intelligibility without losing the space. Shortening decay also works but changes the room you chose." },
  },
  {
    id: "params2", level: "Core parameters", title: "4. Damping, EQ, diffusion, and stereo", mins: 12,
    essence: "These four decide whether the tail sounds expensive or cheap.",
    body: [
      "Damping (high-frequency decay) controls how fast the top end dies inside the tail. Real air and soft furnishings absorb highs, so natural tails darken as they fade. Low damping = bright, splashy, lively tail (plate, spring, tiled room). High damping = dark, warm, distant tail (carpeted hall, source behind a wall). If a reverb sounds harsh or fizzy, damping is usually the fix — before EQ.",
      "Reverb EQ shapes only the wet signal. The two moves that matter most: high-pass the return around 150–250 Hz so the tail does not fight the kick and bass (lesson 8), and a gentle high shelf cut or boost to taste. Most plug-ins now expose input EQ (what enters the space) and output EQ (what the tail sounds like leaving it); output EQ is the one you will use constantly.",
      "Diffusion controls how smooth and merged the reflections are. Low diffusion: you can hear individual fluttering reflections — roomy, vintage, a bit cheap on long decays. High diffusion: a smooth, seamless wash. For long decays, diffusion below ~70% usually sounds like a shower stall. Raise diffusion as decay rises.",
      "Stereo width / decorrelation: real spaces return decorrelated left/right sound, which is why reverb feels wide. Widening by decorrelating helps ambience and pads; on a lead vocal, excessive width blurs the centre image. Keep mono-compatible: check the mix in mono — if the vocal thins out, the reverb is carrying width it should not.",
    ],
    keyPoints: [
      "Damping ↑ = darker, mellower tail. Bright/harsh tail? Add damping first.",
      "EQ the return, not the source: HPF 150–250 Hz almost always.",
      "Long decay needs high diffusion. Low diffusion + long decay = flutter echoes.",
      "Stereo width is free glue on backing parts; on leads, protect the centre image.",
    ],
    callout: { kind: "rule", title: "Diagnose in this order", text: "Tail too bright → damping. Tail too boomy → return HPF. Tail sounds like fluttering drops → diffusion. Tail sounds distant even at low level → pre-delay/size. Fix timing and tone before level; level is the last resort, not the first." },
    tryIt: "Playground → Hall, wet 35%. Sweep damping from dark to bright. Notice the same decay can sound like a wooden hall or a swimming pool depending on this one control.",
    check: { q: "The tail has a fizzy, splashy top end that hurts on headphones. Decisive first move?", options: ["Increase damping (HF decay)", "Shorten pre-delay", "Raise diffusion to 100% and stop", "Compress the dry vocal harder"], answer: 0, why: "Fizz is high-frequency energy living too long in the tail. Damping kills HF decay directly. Diffusion smooths it but does not remove the brightness." },
  },
  {
    id: "params3", level: "Core parameters", title: "5. Mix, early/late balance, and modulation", mins: 10,
    essence: "Wet level places the source in the room. Early/late balance decides close vs far.",
    body: [
      "Mix (wet/dry) on a send is really 'how much room'. On a vocal bus, professional wet levels are often lower than beginners expect — 15–30% with the fader method, or equivalent. If you can clearly hear the tail as a separate event on a lead vocal, you are probably 5–10 dB too wet.",
      "Early reflections vs late tail: early reflections (first ~50–80 ms) carry size, character, and perceived distance; the late tail carries the 'space' wash. Many reverbs let you balance them. Too much early = fluttery, boxy, cheap. Too little early = the source sounds detached from its own tail, like a vocal pasted onto a foghorn. A touch of early energy glues source to space.",
      "Modulation (chorusing the tail) moves the reflection pattern slightly over time. A little makes long reverbs feel alive and hides the static, looped quality of algorithmic tails — classic on 80s plates and halls. Too much and the tail goes seasick, pitchy, and video-game-like. If you hear wobble, halve it.",
      "Freeze / hold (where available) loops the tail infinitely. Not a mixing tool — a sound-design tool for drones and transitions. Know it exists; reach for it rarely.",
    ],
    callout: { kind: "warn", title: "The solo trap", text: "Reverb judged solo needs roughly twice the level it needs in the mix. Always make wet-level decisions with the full arrangement playing, then glance at the solo. If it sounds perfect solo, it is too wet in the mix." },
    tryIt: "Playground → Cathedral at 18% wet, then 35%. At 18% in a full loop it sits behind the melody; at 35% it becomes the melody. Find the level where you stop noticing it — then stop turning it up.",
    check: { q: "The vocal sounds 'pasted on' — dry voice floating in front of a disconnected wash behind it. Most likely cause?", options: ["Too little early-reflection energy relative to the tail", "Decay too short", "Damping too high", "Pre-delay at zero"], answer: 0, why: "Early reflections are what perceptually attach a source to its space. A tail-only wash with no early energy sounds detached. Raise the early balance slightly." },
  },
  {
    id: "algo", level: "Under the hood", title: "6. How reverbs are made: convolution vs algorithmic vs plate/spring", mins: 12,
    essence: "The algorithm decides the ceiling. You still make the choices.",
    body: [
      "Convolution reverb plays back a recorded impulse response (IR): a loud burst or sweep captured in a real space, or a synthesized noise tail. Strengths: real spaces sound real, early reflections are exact, character is captured perfectly including the gear used to record it. Weaknesses: you get the room you captured — changing decay means stretching the IR, which shifts pitch/formants slightly; IR libraries can also be huge and static.",
      "Algorithmic reverb (including modern feedback-delay-network designs) synthesizes reflections with maths. Strengths: every parameter morphs smoothly, decay and diffusion are independent, modulation is natural. Weaknesses: cheap algorithms sound metallic — hearable ringing at specific pitches, especially on sparse material. You pay for smoothness in CPU and quality algorithms now rival convolution on halls and plates.",
      "Plate and spring reverbs are physical devices simulated either way, but the character differs: a tank or sheet has resonances that ring at tuned frequencies, which is exactly the metallic shimmer/jangle you hear. Convolution plate IRs capture one sheet frozen; algorithmic plates let you drive the sheet harder or softer.",
      "Practical matching: sparse, exposed material (solo piano, voice) exposes algorithmic metallic ringing — convolution or a top-tier algorithm earns its keep. Dense mixes hide the difference entirely; use whichever is faster. Nobody in a full mix at 120 BPM ever said 'that tail was algorithmic'.",
    ],
    table: {
      head: ["Approach", "Best at", "Watch out for"],
      rows: [
        ["Convolution", "Real rooms, exact early reflections, character spaces", "Decay stretching shifts tone; static feel"],
        ["Algorithmic", "Smooth parameter morphing, modulation, long smooth halls", "Metallic ringing on exposed material"],
        ["Plate / spring (either)", "Vocal sheen, guitar character", "Resonant jangle on vocals if overdriven"],
      ],
    },
    callout: { kind: "rule", title: "Don't buy your way out", text: "A $300 convolution library will not fix a 6 s decay on a fast pop vocal. Algorithm choice is the last 10%. Type, decay, pre-delay, EQ, and level are the first 90% — and they are free in every plug-in you already own." },
    tryIt: "In the Playground everything is synthesized convolution-style IRs generated live. Switch to Plate and push wet to 50%: hear the metallic resonances — that is a sheet ringing, approximated.",
    check: { q: "A solo felt piano reveals a faint metallic 'boing' ringing under notes. Most likely cause and fix?", options: ["Cheap algorithmic reverb ringing — try a convolution IR or higher-quality algorithm", "Pre-delay too long", "Too much stereo width", "Damping too low"], answer: 0, why: "Audible pitched ringing on sparse material is the fingerprint of a low-grade algorithm. A captured IR or better algorithm removes it; parameter tweaks usually cannot." },
  },
  {
    id: "vocals", level: "By source", title: "7. Vocals: clarity first, space second", mins: 12,
    essence: "The lead vocal is the last thing you may bury. Reverb must serve the lyric.",
    body: [
      "Start with a short plate or ambience for verses — often 1.2–2 s decay, 15–30 ms pre-delay, wet tucked so the tail is felt in pauses between phrases, not heard under words. The sign you have it right: mute the reverb and the vocal sounds suddenly naked and close; unmute and it sounds like the same singer, same distance, in a nicer room.",
      "Choruses can afford longer: hall or long plate, decay 2.5–3.5 s, pre-delay 30–60 ms so consonants punch through. Automation is the professional move — riding the send between verse and chorus beats one compromise setting. If you automate one thing in this course, automate vocal reverb level by section.",
      "Backing vocals take more reverb than the lead, almost always. They can sit farther back, wider, and wetter — that contrast is what makes the lead feel upfront. Doubling strategy: lead dry-ish + short, doubles wetter + longer, is how 'huge' pop vocals are actually built.",
      "Intelligibility killers on vocals, in order: pre-delay near zero with long decay, wet level too high, low-mid buildup in the tail (fix with return EQ around 300–500 Hz), and a decay that fights the tempo. Fix in that order.",
    ],
    callout: { kind: "rule", title: "Reverb lives in the gaps", text: "You judge vocal reverb in the pauses between phrases, not under the words. If words stay clear but phrase endings bloom beautifully, you are done. If the tail is audible during words, lower the level or raise pre-delay — do not touch the dry vocal." },
    tryIt: "Playground has no vocal; use the melody part. Set Plate, decay ~2 s, pre-delay 25 ms, wet ~22%. Listen to note endings. Now chorus section: decay 3.2 s, pre-delay 45 ms, wet ~27%. Same source, bigger room — that contrast is verse/chorus automation.",
    check: { q: "Verse vocal is perfect, chorus feels small. Highest-leverage automated change?", options: ["Raise the chorus send: longer decay + slightly more wet, keep pre-delay up", "Brighten the dry vocal EQ", "Add a second compressor", "Lower the verse reverb to zero"], answer: 0, why: "Section contrast is built with send automation. Longer decay and a touch more level in the chorus, with pre-delay protecting the lyric, is the standard move." },
  },
  {
    id: "drums", level: "By source", title: "8. Drums and percussion: room is a drum", mins: 11,
    essence: "The 'room mic' sound is reverb with a job: size and glue, not wash.",
    body: [
      "Drum reverb usually starts as ambience: short decay (0.3–1.0 s), strong early reflections, moderate pre-delay (10–25 ms) so the stick attack stays crisp, then the tail dies before the next hit matters. On a close-miked kit, a room/ambience return fused across the kit is what turns five microphones into one instrument.",
      "Snare is the classic trap. A long bright tail on the snare fights the vocal every time it hits, and at pop tempos the tails stack into noise. Keep snare sends short and darker than you think; if you want drama, use a gated or ducked long reverb (lesson 9) so the tail blooms only after the hit, in the gap.",
      "The kick almost never needs audible reverb — its low end in a tail becomes mud and eats headroom. High-pass the drum room return at 200–300 Hz as a default. Toms and overheads take more room than kick/snare close mics; cymbals take the least of all.",
      "Room placement trick: a short room reverb with a slightly longer pre-delay on toms makes the kit sound bigger without moving the snare. Depth in a drum mix is built source by source, not with one wet wash over everything.",
    ],
    callout: { kind: "warn", title: "The 200 Hz rule", text: "High-pass nearly every reverb return at 150–250 Hz (drums 200–300 Hz). Low-frequency tail energy is inaudible as space and pure damage as mud. This single move fixes more 'my mix is boomy when I add reverb' problems than any other in this course." },
    tryIt: "Playground → Drums source, Room type. Wet 25%, decay 0.8 s. Now bypass (section 11) and compare: bypassed kit should feel close and dead; with room it should feel like one kit in one place. Then push wet to 45% and hear the snare start fighting everything.",
    check: { q: "Adding room reverb to the kit makes the low end blur and the mix feel boomy. First fix?", options: ["High-pass the reverb return at 200–300 Hz", "Shorten the snare decay", "Raise pre-delay to 80 ms", "Reduce diffusion"], answer: 0, why: "Kick/tom low end ringing in the tail is the usual culprit. The return HPF removes it while keeping the size and glue the room reverb was adding." },
  },
  {
    id: "advanced", level: "Advanced techniques", title: "9. Ducking, gating, tempo sync, and sends vs inserts", mins: 14,
    essence: "Professional reverb is mostly automation and routing, not plug-in choice.",
    body: [
      "Sends (parallel) vs inserts: a reverb on a send is shared — one hall feeds vocals, drums, and guitars, so everything lives in the same acoustic world. That shared space is glue. Inserts are for when a source needs its own private space (one vocal, one snare) or a 100% wet effect (throws, drones, reverse tails). Default to sends; justify inserts.",
      "Ducking (sidechain compression on the return, keyed by the dry source) lets you run a long, lush reverb at a high level while the source plays, and have the tail bloom only in the gaps. This is the single most valuable advanced technique in modern pop: huge choruses, intelligible lyrics. Key the compressor from the dry vocal, fast attack, release timed to the tempo.",
      "Gated reverb (the 80s drum sound) is the extreme version: the tail is cut off abruptly by a gate, usually keyed to the source itself. Decay settings become the gate length. It reads as size without wash. Subtle gating/ducking on snare remains a legitimate modern tool; full Phil Collins is a style choice.",
      "Tempo sync: decay and pre-delay can be musical. Pre-delay at a 16th or dotted-8th makes tails groove with the track. Decay near 1–2 beats for rhythmic parts. Rule of thumb: if the tail rhythmically collides with the next phrase, you will hear it instantly once you sync pre-delay — use that as a diagnostic, then detune slightly.",
    ],
    keyPoints: [
      "Shared send = one world, glued mix. Insert = private space or effect.",
      "Ducking: long tail, low pump under words, bloom in gaps. The modern pop default.",
      "Gate: 80s drama, modern subtlety. Tail length becomes gate length.",
      "Sync pre-delay to 16ths/dotted 8ths to make reverb groove — then back off if it clashes.",
    ],
    callout: { kind: "rule", title: "Two reverbs max on a lead", text: "A short one for placement (ambience/plate, dry-ish) and a long one for sections (hall, ducked, automated) covers essentially every professional vocal. A third reverb on the same source is almost always indecision, not design." },
    tryIt: "In the Playground, enable Ducking with the melody source and a Hall at 35% wet. The tail now surges in the gaps between notes instead of under them. Compare bypass vs ducked at the same wet level — ducked wins every time on busy material.",
    check: { q: "You want a huge 4 s hall on the chorus vocal, but the lyric must stay intelligible. Best technique?", options: ["Ducked long reverb: sidechain the return from the dry vocal", "Raise pre-delay to 200 ms", "Switch to spring reverb", "High-pass the dry vocal"], answer: 0, why: "Ducking gives you the long tail's size in the gaps while clearing space under the words. Extreme pre-delay just delays the same problem." },
  },
  {
    id: "mix", level: "In the mix", title: "10. Reverb in a full mix: depth, masking, and mono", mins: 12,
    essence: "Mix decisions are relative. The quietest reverb in the mix is often the loudest problem.",
    body: [
      "Depth map: dry and close claims the front (lead vocal, kick). Short ambience sits just behind. Medium rooms mid-field (backing vocals, guitars). Long halls at the back (pads, strings, drama). If two sources claim the same depth with long tails, they mask each other — assign depths deliberately instead of letting presets decide.",
      "Masking rule: a tail masks whatever occupies its frequency range while it decays. Long bright tails on guitars mask vocal sibilance; long low tails mask bass. EQ returns into their own lane: vocals 300 Hz–8 kHz presence lives in the dry signal; keep the tail darker and lower-mid-leaning so it fills under, not over, the words.",
      "Automation > plug-in shopping. Ride sends by section (verse dry, chorus wet), throw reverb on phrase endings ('reverb throws'), and duck under busy moments. A single automated plate plus one hall, ridden well, beats four static reverbs.",
      "Mono check: sum to mono while listening. Chorus/mono-compatibility problems and excessive decorrelated width show up immediately as thinning or hollowness. Also check at low volume: if the space disappears at low level but words stay clear, the balance is right; if mud remains, the tail is too low-frequency-heavy.",
    ],
    callout: { kind: "warn", title: "Sight unseen, proportionately", text: "If you cannot hum the arrangement's depth map — who is front, who is back, and which sources share a space — no preset will save the mix. Draw the map in 60 seconds before opening the first reverb: front / mid / back, and one shared room per lane." },
    tryIt: "Playground: set the melody to Plate (front-mid). Switch source to the pad-like long tail test in the Reference? Simpler: in the Playground, alternate Melody → Drums at Hall 35% wet. The same tail that flatters the melody smears the drums. That is masking — type and amount must be per-source, not global.",
    check: { q: "In mono, the lead vocal thins out and the mix feels hollow, though stereo sounds great. Most likely cause?", times: "12", options: ["Over-decorrelated stereo reverb carrying the vocal width", "Decay too short", "Pre-delay too long", "Damping too high"], answer: 0, why: "Excessively decorrelated wet signal cancels in mono. Narrow the return or reduce its width/level so the centre image comes from the dry vocal." },
  },
  {
    id: "workflow", level: "Workflow", title: "11. A repeatable workflow, and the A/B discipline", mins: 10,
    essence: "Same order every time: space, timing, tone, level, automation. In that order.",
    body: [
      "Step 1 — Space: name the room in one sentence ('small bright studio, singer close'). Pick the type that is that room. Step 2 — Timing: decay to fit tempo and arrangement density, pre-delay to protect transients. Step 3 — Tone: damping, then return EQ (HPF first). Step 4 — Level: set wet in the full mix, check in the gaps. Step 5 — Automation: sections, throws, ducking. Skipping to step 4 is why most reverb sounds wrong.",
      "Bypass discipline: toggle the return on/off at musical speed (every 2–4 bars), not soloed, not frozen. You are listening for 'does the mix still sound like the same song, just in a place?' — not 'is the tail pleasing in isolation?'. If bypassed sounds broken (naked, close, dead), the reverb is doing its job. If bypassed sounds fine, the reverb is decoration you can usually halve.",
      "Level-matching warning: louder almost always sounds better in A/B. When comparing presets, match loudness within ~1 dB or your ears will pick the loudest tail every time and call it 'best'. Lower the winning preset's level and compare again.",
      "Print your decisions: once a vocal reverb works, note type/decay/pre-delay/wet in the session. The Cheat Sheet tab is exactly that notebook, pre-filled with starting points per source. Templates beat memory under deadline.",
    ],
    callout: { kind: "rule", title: "The 60-second preset rule", text: "If a preset does not survive a 60-second trial in the full mix, change type — do not spend 20 minutes EQing a cathedral into sounding like a room. The right family first makes every later parameter easier." },
    tryIt: "Use the Playground bypass button every few bars while cycling types. You will notice your preference shifts when level-matched and in context — that shift is the lesson.",
    check: { q: "Preset A sounds obviously 'better' than B in A/B, but A is 4 dB louder overall. Correct procedure?", options: ["Level-match within ~1 dB, then compare again", "Trust A — louder usually means better reverb", "Solo both tails to decide", "Add more wet to A"], answer: 0, why: "Loudness bias dominates A/B preference. Match levels first; much of the perceived 'quality' gap evaporates, and the real differences (type, decay, tone) become audible." },
  },
  {
    id: "when-not", level: "Judgment", title: "12. When NOT to use reverb", mins: 10,
    essence: "The most expensive-sounding mixes often have the least audible reverb. Here is when zero is correct.",
    body: [
      "Not on the kick drum (audible tail). Not on the bass synth or low piano octaves — the tail is mud with a fader. Not on every guitar: one dry-ish rhythm guitar in front of a wet lead creates contrast; everything wet at once creates a swimming pool. Contrast is the mix; uniformity is fog.",
      "Not when the arrangement is already dense and fast, unless it is ambience-short or ducked. Density is the budget: every additional source and every additional 100 ms of decay spends it. Spend the budget on the lead vocal and one drama element, not spread evenly.",
      "Not as a fix for a bad recording. Reverb hides dryness; it does not fix a vocal recorded in a reflective bathroom (you cannot subtract a room with more room), a pitch problem, or a timing problem. If the dry track offends you before reverb, reverb will offend you more, later, with tail attached.",
      "And not by default on every channel. The test from lesson 11 applies: bypass it. If bypass sounds as good or better in context, the reverb loses its job. Silence — a dry, present source — is a legitimate depth position. Front of the mix is a place too.",
    ],
    keyPoints: [
      "Kick, bass lows, low piano: no audible tail. HPF the return if anything.",
      "Dense + fast arrangement: short ambience or ducked reverb only.",
      "Reverb cannot fix a bad room recording or a performance problem.",
      "Dry/front is a valid mix position. Bypass is the judge.",
    ],
    callout: { kind: "rule", title: "Spend the space budget on one star", text: "Pick the element that gets the big space (usually the lead vocal or one synth) and keep everything else a lane behind and a decay shorter. When everything is epic, nothing is." },
    tryIt: "Playground → Drums, Hall, 40% wet. Push it until the loop smears, then cut to Room at 18%. The second setting is not 'less impressive' — it is a drum kit instead of fog. That conversion is the whole skill.",
    check: { q: "A busy 140 BPM dance track sounds washed-out after adding a hall to every synth. Best first correction?", options: ["Remove/shorten most of them; keep space for the lead element, restore clarity", "Add more reverb to the kick for glue", "Raise all wet levels for cohesion", "Use cathedral on the pads instead"], answer: 0, why: "Density is the budget. At fast tempos, long tails stack and mask. Concentrate the space on the star element; keep the rest short or dry." },
  },
];

const QUIZ = [
  { q: "A vocal must stay intimate and upfront, but needs sheen. First choice?", options: ["Cathedral, 6 s decay", "Plate, moderate decay, moderate pre-delay", "Spring at 40% wet", "Hall, 5 s decay"], answer: 1, why: "Plate: bright, smooth, fast onset, little perceived distance. Cathedral/long hall push the singer back." },
  { q: "Lyrics blur only when reverb is added; decay and level are already sensible. Try first:", options: ["Raise pre-delay to ~20–40 ms", "Cut dry vocal highs", "Shorten decay below 0.4 s", "Lower size"], answer: 0, why: "Pre-delay separates consonants from the tail onset, restoring intelligibility without changing the room." },
  { q: "Tail sounds fizzy and harsh on headphones. Decisive move:", options: ["More diffusion", "Increase damping (HF decay)", "Longer pre-delay", "Mono the return"], answer: 1, why: "Fizz = highs living too long. Damping shortens HF decay directly." },
  { q: "Drum room makes the mix boomy. First fix:", options: ["HPF the reverb return at 200–300 Hz", "Shorten snare decay", "Raise pre-delay to 80 ms", "Reduce diffusion"], answer: 0, why: "Low-end tail energy is mud, not space. Filter the return." },
  { q: "Solo piano reveals metallic ringing under notes. Likely cause:", options: ["Cheap algorithmic reverb", "Pre-delay too long", "Too much width", "Damping too low"], answer: 0, why: "Pitched ringing on sparse material is the low-grade algorithmic fingerprint. Try convolution or a better algorithm." },
  { q: "You want a huge chorus hall with a clear lyric. Best technique:", options: ["Ducked reverb keyed by the dry vocal", "200 ms pre-delay", "Spring reverb", "HPF the dry vocal"], answer: 0, why: "Sidechain ducking: tail blooms in gaps, words stay clear underneath." },
  { q: "Vocal sounds pasted onto a disconnected wash. Most likely:", options: ["Too little early-reflection energy", "Decay too short", "Damping too high", "Pre-delay zero"], answer: 0, why: "Early reflections attach source to space. Raise early balance slightly." },
  { q: "Preset A 'wins' the A/B but is 4 dB louder. Correct procedure:", options: ["Trust A", "Level-match within ~1 dB and re-listen", "Solo the tails", "Add wet to A"], answer: 1, why: "Loudness bias. Match levels or you are choosing volume, not reverb." },
  { q: "Busy 140 BPM track turns to fog with halls on every synth. Best correction:", options: ["More reverb on the kick", "Concentrate space on the lead element; shorten/remove elsewhere", "Cathedral pads", "Raise all wet levels"], answer: 1, why: "Density budget. At fast tempos tails stack; spend space on the star only." },
  { q: "In mono the lead thins out; stereo sounds great. Likely cause:", options: ["Over-decorrelated wet width", "Decay too short", "Pre-delay too long", "Damping too high"], answer: 0, why: "Decorrelated wet cancels in mono. Narrow/reduce the return; centre image should come from the dry." },
  { q: "First three decisions, in order, before touching wet level:", options: ["Preset → level → EQ", "Space/type → decay & pre-delay → level (with EQ after timing)", "EQ → compression → reverb", "Size → modulation → freeze"], answer: 1, why: "Workflow order: space, timing, tone, level, automation. Level is fourth, not first." },
  { q: "Which source most often gets NO audible reverb in a pro mix?", options: ["Lead vocal", "Backing vocals", "Kick drum", "Pads"], answer: 2, why: "Kick low end in a tail is pure mud. Dry/front position is correct; HPF any room return heavily." },
];

const CHEATSHEET = [
  { title: "Lead vocal — verse", rows: [["Type", "Plate or ambience"], ["Decay", "1.2–2 s"], ["Pre-delay", "15–30 ms"], ["Wet (send)", "Tucked: felt in phrase gaps"], ["Damping", "Medium"], ["Watch", "Words under tail → raise pre-delay, lower wet"]] },
  { title: "Lead vocal — chorus", rows: [["Type", "Hall or long plate (ducked)"], ["Decay", "2.5–3.5 s"], ["Pre-delay", "30–60 ms"], ["Wet", "+2–4 dB vs verse (automate)"], ["Damping", "Medium-high"], ["Watch", "Duck it; lyric never waits for the tail"]] },
  { title: "Backing vocals / doubles", rows: [["Type", "Same family as lead, longer"], ["Decay", "Lead decay × 1.3"], ["Wet", "Wetter and wider than lead"], ["Watch", "Keep centre image = lead only"]] },
  { title: "Snare", rows: [["Type", "Room / ambience; gated or ducked long as drama"], ["Decay", "0.3–0.9 s (short) "], ["Pre-delay", "10–25 ms"], ["Watch", "Bright long tail fights vocal every hit"]] },
  { title: "Drum kit room", rows: [["Type", "Room / chamber"], ["Decay", "0.5–1.2 s"], ["Return HPF", "200–300 Hz — non-negotiable"], ["Watch", "Boom = kick in the return"]] },
  { title: "Guitars / synths (rhythm)", rows: [["Type", "Ambience / short room"], ["Decay", "0.4–1 s"], ["Watch", "One dry, one wet — contrast, not uniform fog"]] },
  { title: "Pads / strings (back lane)", rows: [["Type", "Hall"], ["Decay", "2.5–4.5 s, high diffusion"], ["Watch", "They sit at the back; HPF return 150–250 Hz"]] },
  { title: "Kick & bass", rows: [["Type", "None (audible)"], ["Decay", "—"], ["Watch", "If a return catches them, HPF it hard"]] },
];

const GLOSSARY = [
  ["Decay / RT60", "Time for the tail to fall 60 dB. You hear roughly the first 15–25 dB, so audible tail ≈ ⅓ of the RT60 number."],
  ["Pre-delay", "Gap before first reflections. More = source farther from walls, clearer transients."],
  ["Early reflections", "First ~50–80 ms of reflections. Carry size, character, distance — and glue source to space."],
  ["Late tail / diffusion", "The dense wash after early reflections. Diffusion = how smooth/merged it is."],
  ["Damping", "How fast highs die in the tail. The brightness knob."],
  ["Impulse response (IR)", "A recording of a space's reflection pattern, played back by convolution reverb."],
  ["Ducking", "Sidechain-compressing the reverb return, keyed by the dry source, so the tail blooms in gaps."],
  ["Gate (gated reverb)", "Tail cut off abruptly by a gate — 80s drum drama, subtle modern tool."],
  ["Return", "The shared reverb bus that sources send to (parallel processing)."],
  ["Throw", "Automated burst of reverb on a phrase ending."],
  ["HPF the return", "High-pass filter after the reverb (only the wet signal) to keep lows out of the tail. Default 150–250 Hz."],
];

const MISTAKES = [
  "Judging wet level solo. In-context needs half the level you think.",
  "Pre-delay at 0 with a long decay — guaranteed lyric burial.",
  "No HPF on the return. Low-end tail = instant mud.",
  "Long decay on fast, dense arrangements. Tails stack ~6 deep at 3 s / 120 BPM.",
  "EQing a wrong-type preset for 20 minutes instead of switching family in 60 seconds.",
  "A/Bing at unmatched loudness — choosing volume, not reverb.",
  "One compromise vocal setting for verse and chorus instead of automating the send.",
  "Reverb on kick/bass lows. Inaudible as space, pure damage as mud.",
  "Low diffusion + long decay = fluttery shower-stall echoes.",
  "Trying to fix a bad room recording with more reverb. You cannot subtract a room by adding one.",
];

/* ---------------- SHARED HELPERS ---------------- */

function h(el, tag, props, ...kids) { return el(tag, props, ...kids); }
function setStyle(node, css) { node.setAttribute("style", css); return node; }
function para(el, text, cls) { return h(el, cls ? `p.${cls}` : "p", {}, text); }

function lessonDoneList() { return loadJSON(LS_PROGRESS, []); }

/* ---------------- BLOCKS ---------------- */

export const blocks = {
  progressHero(options, api) {
    const { el, card } = api;
    const done = lessonDoneList().length;
    const pct = Math.round((done / LESSONS.length) * 100);
    const best = loadJSON(LS_QUIZ, null);
    return card("Your progress",
      h(el, "div.progress-top", {},
        h(el, "span.progress-num", {}, `${done} / ${LESSONS.length} lessons`),
        h(el, "span.progress-pct", {}, `${pct}%`),
      ),
      h(el, "div.progress-track", {}, (() => { const f = h(el, "div.progress-fill", {}); setStyle(f, `width:${pct}%`); return f; })()),
      h(el, "p.progress-note", {}, best != null ? `Best quiz score: ${best}/12${done === LESSONS.length ? " — course complete. Now go make records." : ""}` : "Finish a lesson, tick the quiz — 10/12 passes."),
      done === LESSONS.length ? h(el, "p.course-done", {}, "Reverb, start to finish: done. The Cheat Sheet is your lifetime reference.") : null,
    );
  },

  lessonBrowser(options, api, memory) {
    const { el, card, toast } = api;
    if (memory.idx == null) memory.idx = 0;
    const done = new Set(lessonDoneList());
    const lesson = LESSONS[memory.idx];

    const listBtn = (l, i) => {
      const b = h(el, `button.lesson-row${i === memory.idx ? " active" : ""}${done.has(l.id) ? " done" : ""}`, {
        onclick: () => { memory.idx = i; rerender(); },
      },
        h(el, "span.lesson-row-title", {}, l.title),
        h(el, "span.lesson-row-meta", {}, `${l.level} · ${l.mins} min${done.has(l.id) ? " · done ✓" : ""}`),
      );
      return b;
    };

    const bodyKids = [];
    bodyKids.push(h(el, "div.lesson-head", {},
      h(el, "h3.lesson-title", {}, lesson.title),
      h(el, "p.lesson-essence", {}, lesson.essence),
      h(el, "p.lesson-meta", {}, `${lesson.level} · ~${lesson.mins} minutes`),
    ));
    for (const p of lesson.body) bodyKids.push(para(el, p, "lesson-p"));
    if (lesson.table) {
      const t = h(el, "table.dt", {},
        h(el, "thead", {}, h(el, "tr", {}, lesson.table.head.map((c) => h(el, "th", {}, c)))),
        h(el, "tbody", {}, lesson.table.rows.map((r) => h(el, "tr", {}, r.map((c) => h(el, "td", {}, c))))),
      );
      bodyKids.push(t);
    }
    if (lesson.keyPoints) {
      bodyKids.push(h(el, "h4.subhead", {}, "Key points"));
      bodyKids.push(h(el, "ul.keylist", {}, lesson.keyPoints.map((k) => h(el, "li", {}, k))));
    }
    if (lesson.callout) {
      bodyKids.push(h(el, `div.callout.${lesson.callout.kind}`, {},
        h(el, "strong.callout-title", {}, lesson.callout.title),
        h(el, "p", {}, lesson.callout.text),
      ));
    }
    bodyKids.push(h(el, "div.tryit", {},
      h(el, "strong.tryit-title", {}, "Try it now"),
      h(el, "p", {}, lesson.tryIt),
    ));
    // check question
    const cState = (memory.checks ??= {});
    const picked = cState[lesson.id];
    const checkKids = [
      h(el, "strong.callout-title", {}, "Check yourself"),
      h(el, "p.check-q", {}, lesson.check.q),
    ];
    lesson.check.options.forEach((opt, oi) => {
      const isPicked = picked === oi;
      const cls = picked == null ? "check-opt" : oi === lesson.check.answer ? "check-opt right" : isPicked ? "check-opt wrong" : "check-opt";
      checkKids.push(h(el, `button.${cls}`, {
        onclick: () => { cState[lesson.id] = oi; rerender(); },
      }, opt));
    });
    if (picked != null) {
      checkKids.push(h(el, `p.check-why ${picked === lesson.check.answer ? "ok" : "bad"}`,
        {}, picked === lesson.check.answer ? "Correct. " : "Not quite. ", lesson.check.why));
    }
    bodyKids.push(h(el, "div.checkbox-q", {}, checkKids));

    const isDone = done.has(lesson.id);
    const navRow = h(el, "div.lesson-nav", {},
      h(el, "button.button.ghost", { disabled: memory.idx === 0, onclick: () => { memory.idx--; rerender(); } }, "← Previous"),
      h(el, "button.button", {
        onclick: () => {
          const list = lessonDoneList();
          if (list.includes(lesson.id)) saveJSON(LS_PROGRESS, list.filter((x) => x !== lesson.id));
          else { saveJSON(LS_PROGRESS, [...list, lesson.id]); toast("Lesson marked complete"); }
          rerender();
        },
      }, isDone ? "Mark incomplete" : "Mark complete"),
      h(el, "button.button.ghost", { disabled: memory.idx === LESSONS.length - 1, onclick: () => { memory.idx++; rerender(); } }, "Next →"),
    );
    bodyKids.push(navRow);

    const wrap = h(el, "div.lesson-layout", {},
      h(el, "nav.lesson-list", { ariaLabel: "Lessons" }, LESSONS.map(listBtn)),
      h(el, "article.lesson-detail", {}, bodyKids),
    );

    function rerender() {
      const host = wrap.closest(".card");
      if (host) host.replaceWith(blocks.lessonBrowser(options, api, memory));
    }
    return card({ title: "Lessons", action: h(el, "span.lesson-count", {}, `${done.size}/${LESSONS.length} complete`) }, wrap);
  },

  playground(options, api, memory) {
    const { el, card } = api;
    const S = (memory.pg ??= { playing: false, type: "plate", decay: 2.2, predelay: 25, wet: 26, damping: 0.45, source: "melody", duck: false, gain: 0.8 });

    let ctx, master, dryGain, wetGain, verb, verbHPF, verbLP, duckGain, srcNodes = [], timer = null, step = 0, nextT = 0;

    function makeIR(type, decay, damping) {
      const sr = ctx.sampleRate;
      const dur = Math.min(8, decay * 1.6 + 0.3);
      const len = Math.floor(sr * dur);
      const ir = ctx.createBuffer(2, len, sr);
      const ring = type === "spring" || type === "plate";
      for (let ch = 0; ch < 2; ch++) {
        const d = ir.getChannelData(ch);
        let lp = 0;
        const dampCoef = 0.08 + damping * 0.9; // higher damping -> darker (stronger smoothing)
        // early reflections: sparse spikes in first 80ms
        const earlyN = type === "room" ? 7 : type === "ambience" ? 9 : 14;
        for (let i = 0; i < earlyN; i++) {
          const pos = Math.floor((0.004 + Math.random() * 0.07) * sr);
          const amp = (0.25 + Math.random() * 0.5) * (1 - pos / (0.08 * sr) * 0.6);
          d[pos] += (Math.random() * 2 - 1) * amp * 0.5;
        }
        // modal resonances for plate/spring
        const modes = ring ? Array.from({ length: 7 }, () => 180 + Math.random() * 2400) : [];
        const modePhase = modes.map(() => Math.random() * Math.PI * 2);
        const modeAmp = modes.map(() => 0.05 + Math.random() * 0.12);
        for (let i = 0; i < len; i++) {
          const t = i / sr;
          // decay envelope: faster early, density grows
          const env = Math.exp(-t * (2.6 / Math.max(0.15, decay))) * Math.min(1, t * 40 + 0.15);
          let v = (Math.random() * 2 - 1) * env * 0.55;
          if (ring) {
            modes.forEach((f, mi) => { v += Math.sin(2 * Math.PI * f * t + modePhase[mi]) * modeAmp[mi] * Math.exp(-t * (3.2 / Math.max(0.2, decay))); });
            if (type === "spring") v += Math.sin(2 * Math.PI * (90 + t * 40) * t) * 0.08 * Math.exp(-t * 3);
          }
          // progressive damping: one-pole lowpass whose coefficient falls with time when damping high
          const coef = 1 - dampCoef * (0.35 + 0.65 * Math.min(1, t / Math.max(0.2, decay)));
          lp += coef * (v - lp);
          d[i] += lp * 0.9;
        }
        // normalize-ish
        let peak = 0; for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(d[i]));
        if (peak > 0) { const g = 0.7 / peak; for (let i = 0; i < len; i++) d[i] *= g; }
      }
      return ir;
    }

    function ensureCtx() {
      if (ctx) return;
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
      dryGain = ctx.createGain(); dryGain.connect(master);
      duckGain = ctx.createGain(); duckGain.connect(master);
      verb = ctx.createConvolver();
      verbHPF = ctx.createBiquadFilter(); verbHPF.type = "highpass"; verbHPF.frequency.value = 180;
      verbLP = ctx.createBiquadFilter(); verbLP.type = "lowpass"; verbLP.frequency.value = 9000;
      verb.connect(verbHPF); verbHPF.connect(verbLP); verbLP.connect(duckGain);
      applySettings(true);
    }

    function applySettings(regen) {
      if (!ctx) return;
      const wet = S.wet / 100;
      dryGain.gain.setTargetAtTime(1, ctx.currentTime, 0.03);
      if (regen || !verb.buffer) verb.buffer = makeIR(S.type, S.decay, S.damping);
      verbLP.frequency.setTargetAtTime(4000 + (1 - S.damping) * 10000, ctx.currentTime, 0.05);
      // wet level applied as input gain to convolver via a gain node chain: use duckGain baseline
      duckGain.gain.setTargetAtTime(S.duck ? wet * 1.4 : wet * 1.4, ctx.currentTime, 0.03);
    }

    // routing: sources connect to dryGain and (via predelay gain/delay) to verb input gain
    let wetIn, preDelayNode;
    function ensureRouting() {
      ensureCtx();
      if (wetIn) return;
      wetIn = ctx.createGain(); wetIn.connect(verb);
      preDelayNode = ctx.createDelay(0.5); preDelayNode.delayTime.value = S.predelay / 1000;
      preDelayNode.connect(wetIn);
    }
    function sendToVerb(node) {
      node.connect(dryGain);
      node.connect(preDelayNode);
      wetIn.gain.setTargetAtTime(1, ctx.currentTime, 0.02);
    }

    const SCALE = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
    const MELODY = [0, 2, 4, 7 % 8, 4, 2, 1, 2, 0, 2, 4, 5, 4, 2, 1, 0];
    function pluck(freq, t, vel = 0.5) {
      const o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = freq;
      const o2 = ctx.createOscillator(); o2.type = "sine"; o2.frequency.value = freq * 2;
      const g = ctx.createGain(); const g2 = ctx.createGain(); g2.gain.value = 0.25;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
      o.connect(g); o2.connect(g2); g2.connect(g);
      const send = ctx.createGain(); g.connect(send); sendToVerb(send);
      o.start(t); o2.start(t); o.stop(t + 1); o2.stop(t + 1);
    }
    function kick(t) {
      const o = ctx.createOscillator(); o.type = "sine";
      o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      o.connect(g); const send = ctx.createGain(); g.connect(send); sendToVerb(send);
      o.start(t); o.stop(t + 0.3);
    }
    function noiseHit(t, dur, freq, vel, type = "bandpass") {
      const len = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate); const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = ctx.createBufferSource(); src.buffer = buf;
      const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = 0.8;
      const g = ctx.createGain(); g.gain.value = vel;
      src.connect(f); f.connect(g); const send = ctx.createGain(); g.connect(send); sendToVerb(send);
      src.start(t);
    }
    function scheduleStep(s, t) {
      const beat = s % 16;
      if (S.source === "melody") {
        if (beat % 2 === 0) pluck(SCALE[MELODY[beat >> 1] % 8], t, 0.42);
        if (beat === 0 || beat === 8) pluck(SCALE[0] / 2, t, 0.3);
      } else {
        if (beat % 4 === 0) kick(t);
        if (beat === 4 || beat === 12) noiseHit(t, 0.18, 1800, 0.5);
        if (beat % 2 === 1) noiseHit(t, 0.05, 7000, 0.16, "highpass");
        if (beat === 14) noiseHit(t, 0.12, 900, 0.25);
      }
      if (S.duck) {
        // duck wet for 180ms after each dry event on the beat grid
        duckGain.gain.cancelScheduledValues(t);
        duckGain.gain.setValueAtTime(Math.max(0.02, S.wet / 100 * 0.25), t);
        duckGain.gain.linearRampToValueAtTime(S.wet / 100 * 1.4, t + 0.35);
      }
    }
    function scheduler() {
      const stepDur = 60 / 112 / 2; // 112bpm 8th notes
      while (nextT < ctx.currentTime + 0.25) { scheduleStep(step, nextT); step = (step + 1) % 64; nextT += stepDur; }
    }
    function start() {
      ensureRouting();
      ctx.resume();
      if (timer) return;
      step = 0; nextT = ctx.currentTime + 0.06;
      timer = setInterval(scheduler, 80); scheduler();
      S.playing = true; paint();
    }
    function stop() {
      clearInterval(timer); timer = null; S.playing = false;
      // silence: drop master briefly
      if (ctx) { master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.03); setTimeout(() => { if (!S.playing && master) master.gain.setTargetAtTime(0.9, ctx.currentTime, 0.03); }, 250); }
      paint();
    }

    const TYPES = [
      ["ambience", "Ambience", "0.2–0.5 s · distance without tail"],
      ["room", "Room", "0.3–1.2 s · believable small space"],
      ["chamber", "Chamber", "1–2.5 s · bright character room"],
      ["plate", "Plate", "1.5–3.5 s · vocal sheen, no room"],
      ["hall", "Hall", "2–4.5 s · smooth long bloom"],
      ["cathedral", "Cathedral", "4–8 s · extreme wash"],
      ["spring", "Spring", "Metallic splash · guitar character"],
    ];
    const TYPE_DECAY = { ambience: 0.4, room: 0.9, chamber: 1.8, plate: 2.2, hall: 3.2, cathedral: 5.5, spring: 1.6 };

    const refreshPG = () => {
      panel.querySelectorAll("[data-type-id]").forEach((b) => b.classList.toggle("on", b.dataset.typeId === S.type));
      panel.querySelectorAll("[data-src]").forEach((b) => b.classList.toggle("on", b.dataset.src === S.source));
      const db = panel.querySelector("[data-duck]"); if (db) db.classList.toggle("on", S.duck);
      const d = panel.querySelector(".pg-desc"); if (d) d.textContent = (TYPES.find((t) => t[0] === S.type) || [])[2] || "";
      const r = panel.querySelector(".pg-readout"); if (r) r.innerHTML = "";
      if (r) {
        [["span",`Type: ${(TYPES.find((t) => t[0] === S.type) || [])[1] || ""}`],["span",`Decay ${Number(S.decay).toFixed(1)} s`],["span",`Pre-delay ${Math.round(S.predelay)} ms`],["span",`Wet ${Math.round(S.wet)}%${S.duck ? " · ducked" : ""}`]]
          .forEach(([t,txt]) => { const sp=document.createElement(t); sp.textContent=txt; r.append(sp); });
      }
      panel.querySelectorAll(".pg-slider").forEach((inp)=>{});
    };
    const typeRow = h(el, "div.pg-types", {}, TYPES.map(([id, label, desc]) => {
      const b = h(el, `button.pg-type${S.type === id ? " on" : ""}`, {
        title: desc, onclick: () => {
          if (S.type !== id) { S.type = id; S.decay = TYPE_DECAY[id]; }
          ensureCtx(); applySettings(true); refreshPG();
        },
      }, label);
      b.dataset.typeId = id;
      return b;
    }));

    function slider(label, key, min, max, stepV, fmt, regen) {
      const val = h(el, "span.pg-val", {}, fmt(S[key]));
      const input = h(el, "input.pg-slider", {
        type: "range", min, max, step: stepV, value: S[key],
        oninput: () => {
          S[key] = Number(input.value); val.textContent = fmt(S[key]);
          if (regen) { ensureCtx(); clearTimeout(slider._t); slider._t = setTimeout(() => applySettings(true), 180); }
          else { ensureCtx(); applySettings(false); if (key === "predelay" && preDelayNode) preDelayNode.delayTime.setTargetAtTime(S.predelay / 1000, ctx.currentTime, 0.02); }
        },
      });
      return h(el, "label.pg-control", {}, h(el, "span.pg-label", {}, label), input, val);
    }

    const desc = h(el, "p.pg-desc", {}, (TYPES.find((t) => t[0] === S.type) || [])[2] || "");
    const srcBtns = h(el, "div.pg-sources", {},
      ["melody", "drums"].map((s) => { const b = h(el, `button.pg-type${S.source === s ? " on" : ""}`, { onclick: () => { S.source = s; refreshPG(); } }, s === "melody" ? "Melody" : "Drum loop"); b.dataset.src = s; return b; }),
    );
    const duckBtn = h(el, `button.pg-type${S.duck ? " on" : ""}`, { onclick: () => { S.duck = !S.duck; refreshPG(); } }, "Ducking (sidechain)");
    duckBtn.dataset.duck = "1";
    const playBtn = h(el, "button.button.pg-play", { onclick: () => (S.playing ? stop() : start()) }, S.playing ? "■ Stop" : "▶ Play loop");
    const bypassBtn = h(el, "button.button.ghost", {
      onclick: () => {
        if (!ctx) return;
        const muted = wetIn.gain.value < 0.01;
        wetIn.gain.setTargetAtTime(muted ? 1 : 0, ctx.currentTime, 0.03);
        bypassBtn.textContent = muted ? "Bypass reverb" : "Reverb bypassed — tap to restore";
      },
    }, "Bypass reverb");

    const panel = h(el, "div.pg-panel", {},
      h(el, "div.pg-row", {}, playBtn, srcBtns, duckBtn, bypassBtn),
      h(el, "p.pg-hint", {}, "Play, then cycle types. Compare at the same wet level. Generated live with the Web Audio API — no samples, no uploads."),
      typeRow, desc,
      h(el, "div.pg-sliders", {},
        slider("Decay", "decay", 0.2, 6, 0.1, (v) => `${Number(v).toFixed(1)} s`, true),
        slider("Pre-delay", "predelay", 0, 120, 1, (v) => `${Math.round(v)} ms`, false),
        slider("Wet level", "wet", 0, 60, 1, (v) => `${Math.round(v)}%`, false),
        slider("Damping — higher = darker tail", "damping", 0, 1, 0.05, (v) => `${Math.round(v * 100)}%`, true),
      ),
      h(el, "div.pg-readout", {},
        h(el, "span", {}, `Type: ${(TYPES.find((t) => t[0] === S.type) || [])[1] || ""}`),
        h(el, "span", {}, `Decay ${Number(S.decay).toFixed(1)} s`),
        h(el, "span", {}, `Pre-delay ${Math.round(S.predelay)} ms`),
        h(el, "span", {}, `Wet ${Math.round(S.wet)}%${S.duck ? " · ducked" : ""}`),
      ),
    );
    function paint(keepState) {
      // rebuild panel contents by re-creating play label & active states simply
      playBtn.textContent = S.playing ? "■ Stop" : "▶ Play loop";
      if (keepState) {
        const cardEl = panel.closest(".card");
        if (cardEl) cardEl.replaceWith(blocks.playground(options, api, memory));
      }
    }
    return card("Live playground", panel);
  },

  quizBlock(options, api, memory) {
    const { el, card, toast } = api;
    const answers = (memory.answers ??= {});
    const kids = [];
    let answered = 0, score = 0;
    QUIZ.forEach((item, qi) => {
      const picked = answers[qi];
      const opts = item.options.map((opt, oi) => {
        const doneQ = picked != null;
        const cls = !doneQ ? "check-opt" : oi === item.answer ? "check-opt right" : oi === picked ? "check-opt wrong" : "check-opt dim";
        const b = h(el, `button.${cls}`, { onclick: () => { answers[qi] = oi; rerender(); } }, opt);
        return b;
      });
      if (picked != null) { answered++; if (picked === item.answer) score++; }
      kids.push(h(el, "div.quiz-item", {},
        h(el, "p.quiz-q", {}, `${qi + 1}. ${item.q}`),
        h(el, "div.quiz-opts", {}, opts),
        picked != null ? h(el, `p.check-why ${picked === item.answer ? "ok" : "bad"}`, {}, picked === item.answer ? "Correct. " : `Answer: ${item.options[item.answer]}. `, item.why) : null,
      ));
    });
    const all = answered === QUIZ.length;
    if (all) {
      const prevBest = loadJSON(LS_QUIZ, null);
      if (prevBest == null || score > prevBest) saveJSON(LS_QUIZ, score);
    }
    const footer = h(el, "div.quiz-foot", {},
      h(el, "span.quiz-score", {}, `${score} / ${QUIZ.length} correct · ${answered} answered`),
      all ? h(el, "span.quiz-verdict", {}, score >= 10 ? "Pass. You can choose a reverb under pressure." : "Below pass (10). Revisit the lessons you missed, then retry.") : null,
      h(el, "button.button.ghost", { onclick: () => { memory.answers = {}; rerender(); } }, "Reset quiz"),
    );
    kids.push(footer);
    const wrap = h(el, "div", {}, kids);
    function rerender() { const host = wrap.closest(".card"); if (host) host.replaceWith(blocks.quizBlock(options, api, memory)); }
    return card("Scenario quiz", wrap);
  },

  cheatsheet(options, api) {
    const { el, card } = api;
    return card("Starting points by source",
      h(el, "p.cheat-intro", {}, "These get you 80% there in 30 seconds. The last 20% is listening in context. HP-filter every return at 150–250 Hz (drums 200–300 Hz)."),
      h(el, "div.cheat-grid", {}, CHEATSHEET.map((c) => h(el, "div.cheat-card", {},
        h(el, "h3.cheat-title", {}, c.title),
        h(el, "dl.cheat-rows", {}, c.rows.map(([k, v]) => h(el, "div.cheat-row", {}, h(el, "dt", {}, k), h(el, "dd", {}, v)))),
      ))),
    );
  },

  reference(options, api) {
    const { el, card } = api;
    return card("Glossary, tempo maths, and the 10 mistakes",
      h(el, "div.ref-cols", {},
        h(el, "div", {},
          h(el, "h3.subhead", {}, "Glossary"),
          h(el, "dl.gloss", {}, GLOSSARY.map(([term, def]) => h(el, "div.gloss-row", {}, h(el, "dt", {}, term), h(el, "dd", {}, def)))),
          h(el, "h3.subhead", {}, "Tempo maths"),
          h(el, "table.dt", {},
            h(el, "thead", {}, h(el, "tr", {}, ["BPM", "16th note", "Dotted 8th", "1 beat"].map((c) => h(el, "th", {}, c)))),
            h(el, "tbody", {}, [90, 100, 120, 140, 160].map((bpm) => {
              const beat = 60000 / bpm;
              return h(el, "tr", {}, [String(bpm), `${Math.round(beat / 4)} ms`, `${Math.round(beat * 0.75)} ms`, `${Math.round(beat)} ms`].map((c) => h(el, "td", {}, c)));
            })),
          ),
          h(el, "p.ref-note", {}, "Use dotted-8th / 16th pre-delay when you want the tail to groove. Decay ≈ 1–2 beats suits rhythmic parts; halve decay when tails stack audibly."),
        ),
        h(el, "div", {},
          h(el, "h3.subhead", {}, "The 10 mistakes that cover 90% of bad reverb"),
          h(el, "ol.mistakes", {}, MISTAKES.map((m) => h(el, "li", {}, m))),
          h(el, "div.callout.rule", {},
            h(el, "strong.callout-title", {}, "Pre-flight check (60 seconds)"),
            h(el, "p", {}, "1) Name the room. 2) Decay fits tempo? 3) Pre-delay protects words/transients? 4) Return HPF on? 5) Level set in full mix? 6) Bypass test passed? If any answer is no, fix that before anything else."),
          ),
        ),
      ),
    );
  },
};

/* ---------------- CSS ---------------- */

export const css = `
  .dt { width:100%; border-collapse:collapse; font-size:.92rem; margin:.8rem 0 1.2rem; }
  .dt th, .dt td { text-align:left; padding:.5rem .6rem; border-bottom:1px solid var(--line); vertical-align:top; }
  .dt th { color:var(--muted); font-weight:700; }
  .lesson-layout { display:grid; grid-template-columns: 290px 1fr; gap:1.2rem; align-items:start; }
  @media (max-width: 860px){ .lesson-layout{ grid-template-columns:1fr; } }
  .lesson-list { display:flex; flex-direction:column; gap:.4rem; position:sticky; top:1rem; }
  @media (max-width:860px){ .lesson-list{ position:static; } }
  .lesson-row { display:flex; flex-direction:column; gap:.15rem; text-align:left; padding:.65rem .8rem; border:1px solid var(--line); border-radius:var(--radius); background:transparent; color:var(--ink); cursor:pointer; font:inherit; }
  .lesson-row:hover { border-color:var(--accent); }
  .lesson-row.active { border-color:var(--accent); box-shadow:inset 3px 0 0 var(--accent); }
  .lesson-row-title { font-weight:650; font-size:.92rem; }
  .lesson-row-meta { color:var(--muted); font-size:.78rem; }
  .lesson-row.done .lesson-row-meta { color:var(--accent); }
  .lesson-title { font-family:var(--display); font-size:1.7rem; line-height:1.15; margin:.1rem 0 .4rem; }
  .lesson-essence { font-size:1.08rem; font-weight:600; color:var(--accent); margin:0 0 .3rem; }
  .lesson-meta { color:var(--muted); font-size:.85rem; margin:0 0 1rem; }
  .lesson-p { line-height:1.65; margin:0 0 1rem; max-width:72ch; }
  .subhead { font-family:var(--display); font-size:1.15rem; margin:1.4rem 0 .6rem; }
  .keylist { line-height:1.6; margin:0 0 1rem; padding-left:1.3rem; }
  .keylist li { margin-bottom:.35rem; }
  .callout { border:1px solid var(--line); border-left:4px solid var(--accent); border-radius:var(--radius); padding:.9rem 1rem; margin:1rem 0 1.2rem; background:color-mix(in srgb, var(--accent) 7%, var(--card)); }
  .callout.warn { border-left-color:#d97706; background:color-mix(in srgb, #d97706 8%, var(--card)); }
  .callout-title { display:block; margin-bottom:.35rem; }
  .callout p { margin:0; line-height:1.6; }
  .tryit { border:1px dashed var(--accent); border-radius:var(--radius); padding:.9rem 1rem; margin:1rem 0 1.2rem; }
  .tryit-title { display:block; margin-bottom:.35rem; color:var(--accent); }
  .tryit p { margin:0; line-height:1.6; }
  .checkbox-q { border:1px solid var(--line); border-radius:var(--radius); padding:1rem; margin:1rem 0 1.2rem; }
  .check-q { font-weight:650; line-height:1.5; }
  .check-opt { display:block; width:100%; text-align:left; margin:.4rem 0; padding:.6rem .8rem; border:1px solid var(--line); border-radius:var(--radius); background:var(--card); color:var(--ink); cursor:pointer; font:inherit; }
  .check-opt:hover { border-color:var(--accent); }
  .check-opt.right { border-color:#1a9e4b; background:color-mix(in srgb, #1a9e4b 14%, var(--card)); font-weight:650; }
  .check-opt.wrong { border-color:#d64545; background:color-mix(in srgb, #d64545 12%, var(--card)); }
  .check-opt.dim { opacity:.55; }
  .check-why { margin:.6rem 0 0; line-height:1.55; font-size:.92rem; }
  .check-why.ok { color:#1a9e4b; } .check-why.bad { color:#d64545; }
  .lesson-nav { display:flex; gap:.6rem; flex-wrap:wrap; margin-top:1rem; }
  .lesson-count { color:var(--muted); font-size:.9rem; }
  .progress-top { display:flex; justify-content:space-between; align-items:baseline; }
  .progress-num { font-family:var(--display); font-size:1.5rem; font-weight:700; }
  .progress-pct { color:var(--accent); font-weight:750; }
  .progress-track { height:.7rem; border-radius:99px; background:color-mix(in srgb, var(--ink) 10%, transparent); overflow:hidden; margin:.6rem 0; }
  .progress-fill { height:100%; background:var(--accent); transition:width .3s ease; }
  .progress-note, .course-done { color:var(--muted); margin:.3rem 0 0; }
  .course-done { color:var(--accent); font-weight:700; }
  .pg-panel { display:flex; flex-direction:column; gap:1rem; }
  .pg-row { display:flex; gap:.6rem; flex-wrap:wrap; align-items:center; }
  .pg-types, .pg-sources { display:flex; gap:.45rem; flex-wrap:wrap; }
  .pg-type { padding:.5rem .85rem; border:1px solid var(--line); border-radius:99px; background:transparent; color:var(--ink); cursor:pointer; font:inherit; font-weight:600; font-size:.9rem; }
  .pg-type:hover { border-color:var(--accent); }
  .pg-type.on { background:var(--accent); color:var(--on-accent); border-color:var(--accent); }
  .pg-play { min-width:8.5rem; }
  .pg-hint, .pg-desc { color:var(--muted); margin:0; font-size:.9rem; }
  .pg-desc { color:var(--accent); font-weight:650; }
  .pg-sliders { display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:.9rem 1.4rem; }
  .pg-control { display:flex; flex-direction:column; gap:.45rem; font-size:.88rem; }
  .pg-label { color:var(--muted); font-weight:650; }
  .pg-slider { width:100%; accent-color:var(--accent); }
  .pg-val { font-weight:700; }
  .pg-readout { display:flex; gap:1rem; flex-wrap:wrap; color:var(--muted); font-size:.88rem; border-top:1px solid var(--line); padding-top:.7rem; }
  .quiz-item { border-bottom:1px solid var(--line); padding:1rem 0; }
  .quiz-q { font-weight:700; line-height:1.5; margin:0 0 .6rem; }
  .quiz-opts { display:flex; flex-direction:column; }
  .quiz-foot { display:flex; gap:1rem; align-items:center; flex-wrap:wrap; padding-top:1rem; }
  .quiz-score { font-weight:750; } .quiz-verdict { color:var(--accent); font-weight:650; }
  .cheat-intro { color:var(--muted); }
  .cheat-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:1rem; }
  .cheat-card { border:1px solid var(--line); border-radius:var(--radius); padding:1rem; }
  .cheat-title { font-family:var(--display); margin:.1rem 0 .7rem; font-size:1.08rem; }
  .cheat-rows { margin:0; display:flex; flex-direction:column; gap:.45rem; }
  .cheat-row { display:grid; grid-template-columns:110px 1fr; gap:.7rem; }
  .cheat-row dt { color:var(--muted); font-weight:700; font-size:.85rem; }
  .cheat-row dd { margin:0; font-size:.92rem; }
  .ref-cols { display:grid; grid-template-columns:1.15fr 1fr; gap:1.6rem; }
  @media (max-width:860px){ .ref-cols{ grid-template-columns:1fr; } }
  .gloss { margin:0 0 1rem; } .gloss-row { margin-bottom:.7rem; }
  .gloss-row dt { font-weight:750; } .gloss-row dd { margin:.1rem 0 0; color:var(--muted); line-height:1.5; }
  .mistakes { line-height:1.65; padding-left:1.3rem; } .mistakes li { margin-bottom:.45rem; }
  .ref-note { color:var(--muted); font-size:.9rem; line-height:1.55; }

  #fo-install { position:fixed; left:50%; transform:translateX(-50%); bottom:calc(4.6rem + env(safe-area-inset-bottom)); z-index:50; display:flex; align-items:center; gap:.5rem; padding:.75rem 1.25rem; border:0; border-radius:99px; background:var(--accent); color:var(--on-accent); font:700 .95rem var(--font); box-shadow:0 10px 30px -8px light-dark(rgba(11,122,104,.55), rgba(0,0,0,.7)); cursor:pointer; min-height:48px; }
  @media (min-width:861px){ #fo-install{ bottom:1.25rem; } }
  #fo-install:focus-visible { outline:3px solid var(--ink); outline-offset:2px; }
`;

/* ---- PWA install button (Android/Chrome): appears only when installable ---- */
(function initInstallPrompt() {
  if (typeof window === "undefined" || typeof addEventListener !== "function") return;
  let deferred = null;
  addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e;
    showBtn();
  });
  addEventListener("appinstalled", () => { deferred = null; hideBtn(); });
  function hideBtn() { document.getElementById("fo-install")?.remove(); }
  function showBtn() {
    if (document.getElementById("fo-install")) return;
    const b = document.createElement("button");
    b.id = "fo-install"; b.type = "button";
    b.innerHTML = '<span aria-hidden="true">↓</span> Install app';
    b.setAttribute("aria-label", "Install Frequency Oasis on this device");
    b.onclick = async () => {
      if (!deferred) return;
      deferred.prompt();
      try { await deferred.userChoice; } catch {}
      deferred = null; hideBtn();
    };
    document.body.append(b);
  }
  // iOS Safari fallback hint (no beforeinstallprompt there)
  const ua = navigator.userAgent || "";
  const isIOS = /iphone|ipad|ipod/i.test(ua) && !window.MSStream;
  const isStandalone = window.matchMedia?.("(display-mode: standalone)").matches || navigator.standalone;
  if (isIOS && !isStandalone) {
    setTimeout(() => {
      if (document.getElementById("fo-install")) return;
      const b = document.createElement("button");
      b.id = "fo-install"; b.type = "button";
      b.innerHTML = "Add to Home Screen: tap Share → Add to Home Screen";
      b.onclick = () => b.remove();
      document.body.append(b);
    }, 1500);
  }
})();
