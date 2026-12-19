<h1 align="center">TechTraze Reel</h1>

<p align="center"><b>Let's trace how tech really works.</b><br>
The video engine behind <a href="https://www.instagram.com/techtraze/">@techtraze</a>: write a script, get a finished explainer reel.</p>

<p align="center"><img src="docs/traze-demo.gif" width="300" alt="The TechTraze presenter waving, explaining and pointing while captions appear"></p>

TechTraze Reel turns a short JSON script into a vertical explainer video (1080×1920, 30 fps) for Reels and Shorts,
or a wide one (1920×1080) for YouTube. You write the lines. It speaks them, puts the words on screen as they're
said, gives every idea its own animated scene, and has the TechTraze presenter talking and gesturing at the bottom.

```
script.json  →  voice (Kokoro, offline)  →  word timings  →  animated page  →  render  →  mix  →  video.mp4
```

Everything runs on your own machine. No accounts, no API keys, no cloud voice.

## The presenter

<p align="center"><img src="docs/traze-poses.jpg" width="100%" alt="The ten gesture poses of the TechTraze presenter"></p>

The channel's own presenter is the default in every video. He's a painted character with the Pulse T logo on his
shirt, built from ten gesture pictures:

| Pose | Use it for |
|---|---|
| `wave` | the hook line, saying hello |
| `explain` | most lines (open hands) |
| `point_up` | "first", "one thing", a key rule |
| `point_side` | when a scene shows something ("look at this") |
| `thumbs_up` | "it's easy", agreeing, the call to action |
| `shrug` | "confused?", surprises, "it depends" |
| `think` | questions, "think about it" |
| `arms_crossed` | confident statements, "trust me" |
| `stop` | "wait!", warnings, myths |
| `rest` | calm moments, the end |

- **Gestures:** each beat in a script picks a pose with `"pose"`. He switches with a short dissolve and a small pop,
  and rocks a little while waving.
- **Lip-sync:** five mouth shapes (closed, smile, "ee", "ah", "oo") follow the spoken words, in every pose.
- **Life:** gentle breathing and sway the whole time.
- **Voice:** a male voice by default (`am_michael`); any Kokoro voice works.

The pictures live in [`characters/traze/`](characters/traze/) and the animation in
[`engine/puppet.js`](engine/puppet.js). To add a pose, see [characters/traze/README.md](characters/traze/README.md).
The engine's drawn presenters (Kai, Maya and Echo) still work with `"character": "kai"`, `"maya"` or `"echo"`, and
`"character": "none"` leaves the presenter out.

## Install

Needs Python 3.10-3.13, Node 18+ and ffmpeg. On a Mac: `brew install python@3.12 node ffmpeg`.

```bash
git clone https://github.com/satishreddykarri/techtraze-reel && cd techtraze-reel
bash setup.sh            # python packages, voice model (~340 MB), gsap, icons, headless Chrome
```

`./beatreel ...` runs with the Python that setup installed. The first run needs internet.

## Make a reel

```bash
./beatreel board examples/traze/traze-intro.json   # voice + a frames sheet to check every beat
./beatreel make  examples/traze/traze-intro.json   # the video: examples/traze/traze-intro.mp4
```

A script is a list of beats. Each beat has a gesture, the lines he says, and the scenes that show them:

```json
{
 "name": "traze-intro",
 "beats": [
  {"pose": "wave", "lines": ["Hey, welcome to _TechTraze_."],
   "shots": [{"type": "card", "icon": "fluent-emoji-flat:waving-hand", "label": "new here?", "title": "TechTraze"}]},
  {"pose": "explain", "lines": ["Every day, we trace how one piece of tech _really_ works."],
   "shots": [{"type": "card", "icon": "fluent-emoji-flat:magnifying-glass-tilted-right", "title": "One idea, traced"}]},
  {"pose": "thumbs_up", "lines": ["Follow, and let's trace it together."],
   "shots": [{"type": "card", "icon": "fluent-emoji-flat:bell", "label": "@techtraze", "title": "Follow"}]}
 ]
}
```

- `_word_` highlights a key word in the captions.
- `shots` cut from one scene to the next, each starting on its `"at": "word:xyz"`; `hero` keeps one scene for the
  whole beat.
- There are about 75 scene types (cards, rolling numbers, terminals that type, code, charts, checklists, a world
  map, status boards ...) plus ten style packs with about 160 more. Every scene and key: [SKILL.md](SKILL.md) and
  [docs/STYLES.md](docs/STYLES.md).

## Use it with an AI agent

Open the repo in Claude Code or Codex CLI and ask for a reel ("make a 30 second TechTraze reel on how a load
balancer works"). The agent reads [AGENTS.md](AGENTS.md): set up, research the facts, write the script with a
gesture per beat, check pronunciation, render and check the frames, then hand you the mp4.

## Voice, format and look

```json
"voice": {"name": "am_michael", "speed": 1.1, "say": {"SQL": "sequel", "Kubernetes": "koo-ber-net-eez"}},
"format": "9:16", "bg": "grid", "colors": {"accent": "#D4FF3A"}
```

- `voice.name` is any Kokoro voice; `say` fixes how a word is read; `build/<name>/pronounce.txt` lists every word
  the voice had to guess, and `./beatreel say "a line"` shows how it reads.
- `format` is `"9:16"` (default) or `"16:9"`; `bg` is `"grid"` (default) or `"plain"`; `colors` sets the theme
  colours; themes: `studio` (default), `night`, `paper`.
- Sound effects are on by default (`"sfx": false` turns them off); `"music": {"style": "soft"}` adds a quiet bed.

## Writing tips

Short spoken sentences (8-14 words), contractions, numbers the way you'd say them ("about half"), one idea per
beat, a hook first and a call to action last. Check every fact against a current source before it goes in a reel.

## Credits and license

TechTraze Reel is built on [**Beatreel**](https://github.com/anand-reddi/Beatreel) by Anand Krishna, which provides
the engine: the offline voice, word-synced captions, the scene library, the drawn presenters and the render
pipeline. This fork adds the TechTraze picture presenter, its lip-sync and gestures, and makes it the default.

MIT licensed: see [LICENSE](LICENSE) (the original copyright notice is kept, as the license requires). Fonts,
sounds and other bundled assets keep their own licenses: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
