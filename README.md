# Adapt-a-thon 🛠️ — Epyon AI University

**Take the most boring lesson in the world. Make people love it.**

The Adapt-a-thon is a community hackathon from [Epyon AI University](https://github.com/EpyonAI/EpyonAI-University).
Everyone starts from the same dull lesson — *“how to write a business email”* — and
competes to turn it into the most fun, most **accessible** learning module. The
community votes for the winners.

> 📍 Debuting this week at **Atlanta Technology Week**, a two-day AI event.

👉 **The website is `index.html`** in this repo — a self-contained, mobile-first,
accessibility-first landing page (no build step). Open it locally or serve it with
GitHub Pages.

## Categories (community-voted)

- ⚡ **ADHD** — short bursts, instant feedback, momentum.
- 🔤 **Dyslexia** — low reading load, audio/icons, readable type.
- 📚 **Literacy** — plain language, real examples, dignity.
- 🎲 **Free-for-all** — any lesson, any learner. Bring your own.

## Take part

| I want to… | Go here |
| --- | --- |
| 🚀 Enter a module | [Submission form](https://github.com/EpyonAI/Adapt-The-Planet/issues/new?template=module-submission.yml) · or PR into [`submissions/`](submissions/) |
| 🧪 Test modules | [Content-tester form](https://github.com/EpyonAI/Adapt-The-Planet/issues/new?template=content-tester.yml) |
| 🙌 Volunteer | [Volunteer form](https://github.com/EpyonAI/Adapt-The-Planet/issues/new?template=become-a-volunteer.yml) |
| 💚 Donate / support | [Support form](https://github.com/EpyonAI/Adapt-The-Planet/issues/new?template=support-donate.yml) |

See **[CONTRIBUTING.md](CONTRIBUTING.md)** for the full guide and the
**[lesson brief](challenge/business-email/brief.md)** for the challenge spec.

## What's in this repo

```
index.html                          the Adapt-a-thon website (static, self-contained)
assets/                             styles + a tiny theme / "readable mode" script
challenge/business-email/brief.md   the shared "boring lesson" spec
submissions/                        one folder per entry
  _TEMPLATE/                        copy this to start your entry
  example-business-email-adhd/      a worked, playable example (open its index.html)
.github/ISSUE_TEMPLATE/             the signup / submission forms behind every button
```

## Run / deploy

Static site, zero dependencies:

```sh
python3 -m http.server 8000   # open http://localhost:8000
```

**GitHub Pages:** in repo Settings → Pages, deploy from the default branch root
(`/`). The site and the worked example are already Pages-ready (`.nojekyll` is
included so the `submissions/_TEMPLATE` folder is served as-is).

## Accessibility

The site models the values it asks entrants to design for: a light/dark toggle, a
**Readable mode** (larger text, wider spacing, shorter lines), high-contrast colors,
large tap targets, skip link, keyboard focus styles, and reduced-motion support.

---

### For maintainers
When a real public **donation link** exists, add it to `contact_links` in
`.github/ISSUE_TEMPLATE/config.yml` and point the site's **Donate** buttons at it.
Until then, the Donate button opens the support form so no one is turned away.

_Part of the Epyon ecosystem: [Epyon AI University](https://github.com/EpyonAI/EpyonAI-University) ·
[Pathfinder](https://github.com/EpyonAI/Pathfinder) ·
[Compass News Network](https://github.com/EpyonAI/Compass-News-Network-) ·
[Patch](https://github.com/EpyonAI/patch)._
