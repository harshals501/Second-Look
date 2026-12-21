# Second Look: model choice and review framework

Dec 21, 2026 · @Harshal

**Result.** Start Second Look on Claude Opus 5.5 through the Anthropic API, with Gemini 4 Carbon through OpenRouter as the fallback, decided on Dec 21, 2026 without a model bake-off. The review framework has four layers in this order: WCAG 2.2 AA (only what a screenshot can show), Nielsen’s 10 heuristics, universal design principles, and your load model (visual, intellectual, mental, memory, motor). Publicly it is packaged as one Second Look framework called The Five Loads Lens.

How to read this doc: lines marked (inference) are my judgement, not a sourced fact. Prices and scores are as published on the dates given.

## 1. Which model should read the screens

### What I compared

The current vision models you can reach through the Anthropic API or OpenRouter, on reading small text and layout, human preference for their image answers, price and speed.

| Model             | Price per 1M tokens (in / out) | Vision test, overall / text reading (Roboflow, Dec 14) | Human preference on image answers (Arena vision, Dec 21) | Notes                                                                                                            |
|-------------------|--------------------------------|--------------------------------------------------------|----------------------------------------------------------|------------------------------------------------------------------------------------------------------------------|
| Claude Opus 5.5   | \$4 / \$20                     | 64.5% / 78.3                                           | 1292 (high effort), rank 12                              | Released Sep 22, 2026. Anthropic says it reads screenshots and position-based meaning more precisely than Opus 5 |
| Claude Sonnet 5.5 | \$2 / \$10                     | not in top 20                                          | about 1285 (modelgrep copy)                              | Half Opus price                                                                                                  |
| Claude Fable 5.2  | \$8 / \$40                     | 70.9% / 79.5                                           | 1299 (max), rank 2                                       | Most capable Claude, twice Opus price                                                                            |
| Gemini 4 Carbon   | \$4 / \$20                     | 78.0% / 87.2                                           | not ranked yet                                           | About \$0.014 per test sample vs Opus 5.5 \$0.021                                                                |
| Gemini 4 Neon     | \$3 / \$15                     | 77.4% / 88.1                                           | not ranked yet                                           | Released Nov 18, 2026; 3.3 to 4.0 s to first token                                                               |
| GPT-6.2 Sol       | \$2 / \$10                     | 75.8% / 87.5                                           | not ranked yet                                           | Released Nov 17, 2026; 1.3 s to first token on OpenAI                                                            |
| GPT-6.3 Astra     | \$8 / \$40                     | 78.5% / 85.0                                           | not ranked yet                                           | Top overall score, highest price                                                                                 |

### What the evidence says

- **Raw seeing:** on reading text and finding objects in images, Gemini 4 and GPT-6.x score 8 to 14 points above Claude Opus 5.5 (Roboflow Vision Evals).

- **Human preference:** on image questions people vote on, Claude models hold most of the top spots; Gemini 4 and GPT-6.2 aren’t ranked there yet (Arena vision).

- **Nobody measures your exact job.** No public benchmark tests judging a care screen against a rubric without inventing issues. The studies that come closest say models are weak at UX judgment on their own: UXBench (June 2026) scored Claude Sonnet 4.5 at 65.5%; PerceptUI found zero-shot models near chance on design-quality calls and biased by image position; WiserUI-Bench found limited grasp of how design drives behaviour.

- **So the framework and code checks matter more than the model** (inference). That’s why the framework and checks carry more weight than any leaderboard.

### Recommendation

1.  **Primary: Claude Opus 5.5 on the Anthropic API**, effort set to medium (its default; thinking can’t be turned off). It’s what the PRD is built on, it guarantees the JSON shape through structured outputs, it caches your knowledge base at 5% of the input price, and people prefer its image answers. Send screenshots at native size up to 2576 px on the long edge: a 1170 by 2532 phone screenshot is about 3,800 image tokens.

2.  **Fallback: Gemini 4 Carbon through OpenRouter.** Best value on raw seeing at the same list price as Opus. Use it if the primary is down or starts misreading small text in real reviews. Set require_parameters so OpenRouter only routes to endpoints that support your JSON schema.

Worth testing as a cheaper tier: Claude Sonnet 5.5 and GPT-6.2 Sol, both about half the price.

### Cost per review (inference)

Assumes one phone screenshot (about 3,800 tokens), 1,000 tokens of instructions, a 10,000-token cached knowledge base, and about 3,000 output tokens including thinking.

| Model             | Est. cost per review        | 100 reviews a day |
|-------------------|-----------------------------|-------------------|
| Claude Opus 5.5   | about 8 cents               | about \$8         |
| Claude Sonnet 5.5 | about 4 cents               | about \$4         |
| Claude Fable 5.2  | about 16 cents              | about \$16        |
| Gemini 4 Carbon   | about 8 cents by list price | not measured      |
| GPT-6.2 Sol       | about 4 cents by list price | not measured      |

OpenRouter adds its own platform fee, which I didn’t check today. Each provider counts image tokens differently, so real costs show once reviews run.

### Decision (Dec 21, 2026)

Phase one uses Claude Opus 5.5 through your Anthropic API key, with Gemini 4 Carbon through OpenRouter as the backup. You chose not to run a model bake-off.

## 2. The review framework

### How a review works

1.  Build the screen profile: who uses it (older adult, family caregiver, care staff, operator), device, task moment. Decline if it isn’t senior living.

2.  Walk the four layers in order: WCAG, heuristics, design principles, load model. Use only items marked as judgeable from a screenshot.

3.  One issue, one finding. When a problem hits several layers (a red-only missed-dose alert is WCAG 1.4.1, heuristic 1 and visual load), report it once, tagged to the most specific item, which is the earliest layer.

4.  Rank by severity, then by how many layers the issue hits. Show at most 5.

5.  Say “not sure” instead of guessing when the image is unclear or confidence is low.

### Severity and confidence

Severity uses your critique guide’s three levels (inference for the tie-breaks):

- **Critical:** blocks the task or puts someone’s health or safety at risk (SOS unreachable, missed dose hidden).

- **Major:** slows or confuses the user, or a key element likely fails WCAG AA.

- **Minor:** polish.

- Raise one level when the screen is used in a time-critical care moment (an alert, a medicine check). Weigh how often users hit it, how bad the impact is, and whether it happens every time (Nielsen’s severity factors).

Confidence: **high** when the problem is plainly visible (a missing label), **medium** when estimated from pixels (contrast, target size), **low** when the screenshot only hints at it. Low-confidence items become “not sure” or are left out.

### Layer 1: WCAG 2.2 AA, what a screenshot can show

| Criterion                                        | What it checks on a screen                                 | Senior living example                        | From a screenshot?       |
|--------------------------------------------------|------------------------------------------------------------|----------------------------------------------|--------------------------|
| 1.4.3 Contrast (minimum)                         | Body text 4.5:1, large text 3:1                            | Grey “next visit” text on white              | Yes, estimated           |
| 1.4.11 Non-text contrast                         | Icons, input borders, toggle states 3:1                    | Pale outline on the dose time field          | Yes, estimated           |
| 1.4.1 Use of colour                              | Colour is never the only signal                            | Late dose shown only in red                  | Yes                      |
| 2.5.8 Target size (minimum)                      | Targets at least 24 by 24 px, or spaced                    | Small “Call nurse” link beside “Cancel”      | Partly, needs scale      |
| 1.3.3 Sensory characteristics                    | Instructions don’t rely on colour, shape or position alone | “Tap the green button to confirm”            | Partly                   |
| 2.4.6 Headings and labels                        | Headings and labels say what they are                      | Tabs named “Hub”, “Flow”                     | Yes                      |
| 3.3.2 Labels or instructions                     | Inputs have visible labels or instructions                 | Phone field with placeholder only            | Yes                      |
| 3.3.1, 3.3.3 Error identification and suggestion | Errors named in text, with a fix                           | “Invalid input” on a date of birth           | Yes, when an error shows |
| 3.3.7 Redundant entry                            | Info already given isn’t asked again                       | Resident ID asked on every form              | Partly                   |
| 3.3.8 Accessible authentication                  | No memory test or transcription to sign in                 | Six-digit code from another device, no paste | Partly                   |
| 2.2.1 Timing adjustable                          | Time limits can be extended                                | Visible “session ends in 60 s”               | Partly, if visible       |
| 1.4.4 Resize text                                | Works at 200% text                                         | Default size only can be judged              | No, estimate size only   |

Not judgeable from one screenshot, so the tool never claims them: alt text (1.1.1), code structure (1.3.1), keyboard use (2.1.1), focus visible (2.4.7, 2.4.11), reflow (1.4.10), text spacing (1.4.12), name and role (4.1.2). The result note says so.

### Layer 2: Nielsen’s 10 usability heuristics

| Heuristic                                    | What it checks on a screen                               | Senior living example                                   |
|----------------------------------------------|----------------------------------------------------------|---------------------------------------------------------|
| 1\. Visibility of system status              | The screen shows what’s happening and what just happened | No sign that Mom’s 8 AM dose was logged                 |
| 2\. Match with the real world                | The user’s words, not system words                       | “Adherence 82%” instead of “Took 5 of 6 doses”          |
| 3\. User control and freedom                 | Undo, cancel, a way out                                  | No undo after marking a dose taken by mistake           |
| 4\. Consistency and standards                | Same thing looks and works the same way                  | Bell icon means alerts on one tab, reminders on another |
| 5\. Error prevention                         | The design stops slips before they happen                | AM and PM easy to mix up in the dose time picker        |
| 6\. Recognition rather than recall           | Options and context visible                              | Alert shows room code only, no resident name or photo   |
| 7\. Flexibility and efficiency               | Shortcuts for frequent users                             | Nurse must open each low-priority alert one by one      |
| 8\. Aesthetic and minimalist design          | Only what matters now                                    | Battery warnings mixed in with fall alerts              |
| 9\. Recognise, diagnose, recover from errors | Plain error, cause, fix                                  | “Error 403” on a booking form                           |
| 10\. Help and documentation                  | Help is easy to find                                     | No visible way to call support from the home screen     |

Severity: by the shared scale above; heuristics 1, 5 and 8 are critical when they touch an alert or a medicine (inference).

### Layer 3: universal design principles

| Principle                  | What it checks on a screen                            | Senior living example                            |
|----------------------------|-------------------------------------------------------|--------------------------------------------------|
| Contrast                   | Important things stand apart from the rest            | “Confirm visit” button same weight as “Later”    |
| Visual hierarchy and scale | The most important thing is seen first and is biggest | Today’s missed dose smaller than a promo banner  |
| Proximity                  | Related items sit together, unrelated apart           | Dose time far from the medicine name             |
| Similarity                 | Things that look alike act alike                      | Tappable and static cards look the same          |
| Common region              | Groups are clearly enclosed                           | Two residents’ vitals in one undivided list      |
| Alignment                  | Elements line up on a clear grid                      | Ragged labels in a care plan form                |
| Balance                    | Visual weight spread so the eye isn’t pulled off task | Heavy image block pushes the task below the fold |
| Harmony and consistency    | One visual language across the screen                 | Three button styles on one screen                |
| White space                | Room to breathe and to tap                            | Dense activity calendar with no gaps             |
| Figure and ground          | Content clearly separate from background              | Text over a busy photo of the community          |

Severity: usually minor or major; critical only when the principle hides a safety action (inference).

### Layer 4: your load model

Five loads, from your words on today’s call. Your notes call the model VIMM (visual, intellectual, memory, motor); today you added mental. The final name and the line between intellectual and mental are yours to confirm.

| Load              | What it checks on a screen                                                                     | Senior living example                                            |
|-------------------|------------------------------------------------------------------------------------------------|------------------------------------------------------------------|
| Visual load       | How hard it is to see and scan: small text, low contrast, clutter, competing colours           | Twelve tiles in six colours on a caregiver home screen           |
| Intellectual load | How hard it is to understand and decide: jargon, numbers to interpret, too many options        | Blood pressure trend shown as a raw chart with no “normal” range |
| Mental load       | Stress and attention demand: alarming tone, false urgency, doubt whether it worked, blame      | Red “FAILED” banner when a reminder simply wasn’t opened         |
| Memory load       | What the user must remember: info from earlier screens, codes, hidden menus, icon-only actions | Must remember which pill is “Med B” from the setup screen        |
| Motor load        | Physical effort: small or close targets, swipes, long-press, drag, typing, precision           | Swipe-to-confirm on a medicine with a tremor-prone user          |

Severity: critical when a load blocks a safety task, major when it’s likely to cause errors or abandonment for the screen’s user, minor otherwise (inference).

## 3. How this maps to your 15 checks

Every one of the 15 checks in the critique guide sits inside the framework; none is dropped.

| \#  | Check                                 | WCAG         | Heuristic | Principle           | Load                 | From a screenshot?            |
|-----|---------------------------------------|--------------|-----------|---------------------|----------------------|-------------------------------|
| 1   | Touch targets                         | 2.5.8        | \-        | White space         | Motor                | Partly                        |
| 2   | Spacing between targets               | 2.5.8        | \-        | Proximity           | Motor                | Partly                        |
| 3   | Text contrast                         | 1.4.3        | \-        | Contrast            | Visual               | Yes, estimated                |
| 4   | Text size and zoom                    | 1.4.4        | \-        | Hierarchy and scale | Visual               | Size only                     |
| 5   | Colour never the only signal          | 1.4.1        | 1         | Similarity          | Visual               | Yes                           |
| 6   | Alert priority unmistakable           | 1.4.1        | 1, 8      | Hierarchy, contrast | Mental               | Yes                           |
| 7   | One clear next action per alert       | \-           | 8         | Hierarchy           | Intellectual         | Yes                           |
| 8   | Caregiver and older adult both served | \-           | 1         | \-                  | Memory               | Partly                        |
| 9   | No re-typing across tools             | 3.3.7        | 7         | \-                  | Memory, motor        | Partly                        |
| 10  | Errors easy to see and fix            | 3.3.1, 3.3.3 | 9, 5      | \-                  | Mental               | Yes, if shown                 |
| 11  | Low memory load                       | 3.3.8        | 6         | \-                  | Memory               | Yes                           |
| 12  | Stable, consistent navigation         | 3.2.3        | 4         | Harmony             | Memory               | Barely, needs several screens |
| 13  | Enough time                           | 2.2.1        | 3         | \-                  | Mental               | Only if a timer shows         |
| 14  | Consent understood and changeable     | \-           | 2, 3      | \-                  | Intellectual, mental | Yes                           |
| 15  | Builds confidence, not blame          | \-           | 9, 10     | \-                  | Mental               | Yes                           |

**What the framework adds beyond the 15 checks:** non-text contrast (1.4.11), labels and instructions (3.3.2, 2.4.6), sensory instructions (1.3.3), plain words (heuristic 2), error prevention (5), efficiency for staff (7), visible help (10), alignment, balance, white space, figure and ground, and motor load from gestures. I suggest adding these as checks 16 and up in the knowledge base so every finding still cites one id (inference).

**Weak from one screenshot:** checks 8, 12 and 13 need flows or several screens, so in phase one they only fire on clear visual evidence and otherwise stay silent.

## 4. How new layers plug in

The knowledge base is a set of layer files, so adding Apple’s or Android’s guidelines is a new file, not a rewrite (inference for the design).

- **One file per layer**, every item with the same fields: id, layer, name, what to check, judgeable from a screenshot (yes, partly, no), user roles, severity rule, source.

- **Always-on or conditional:** the four phase one layers always run. Later layers switch on from the screen profile, for example Apple Human Interface Guidelines when the screenshot looks like iOS, Material Design when it looks like Android.

- **Layers planned:** micro elements (buttons, inputs, toggles, date and time pickers, toasts, empty states), Apple HIG, Material Design, more of your own critique entries, and later other healthcare domains.

- **Gate:** every new layer re-runs the 12-screen eval before it goes live, and the framework gets a version number (v1 is the four layers here).

- **Input:** phase one takes a single screenshot. PDF input is a later phase: the Claude API reads PDFs up to 600 pages and 32 MB, with each page billed roughly like an image plus its text, so a 10-page PDF costs several times one review (inference).

## 5. Packaging it as Second Look’s own framework

You’d rather not present this as three or four borrowed frameworks. Publicly it becomes one named Second Look framework; internally every item keeps its link to WCAG, Nielsen, the design principles and your loads, so the eval and the citations still work. Its name is The Five Loads Lens, chosen on Dec 21, 2026: it leads with your own load model as the signature idea, with access and usability inside it. The other names considered were PULSE, CARE and Calm Screen.

Public description (draft): “Second Look reviews a senior living screen through The Five Loads Lens, its own framework, built from 14 years of design work and the research behind accessible, low-effort care software. It checks whether older adults, caregivers and care staff can see it, understand it, act on it safely, and use it without strain.”

What a user gets back: a screen profile (who it’s for and the moment), up to five findings ranked critical, major or minor, each with the issue, why it matters for this user, the fix, the Five Loads Lens check it comes from, and a confidence level, or an honest “not sure”.

## 6. Open questions for you

- **Model name:** VIMM, or a new name now that mental is the fifth load?

- **Intellectual vs mental:** is the split above (understanding vs stress and attention) what you mean?

- **Showing sources:** the PRD’s “show the source” feature (F1.10) can either show only the Second Look check name, or also the underlying standard (for example WCAG 2.5.8) on demand. Which do you want?

## Sources

- [Roboflow Vision Evals leaderboard (Dec 14, 2026)](https://playground.roboflow.com/evals)

- [Roboflow, Claude Opus 5.5 vision results](https://playground.roboflow.com/models/anthropic/claude-opus-5-5)

- [Arena vision leaderboard (Dec 21, 2026)](https://arena.ai/leaderboard/vision)

- [modelgrep, best vision LLMs (Dec 2026)](https://modelgrep.com/best/vision)

- [Anthropic, Claude Opus 5.5 announcement](https://anthropic.com/news/claude-opus-5-5)

- [OpenRouter, Gemini 4 Neon](https://openrouter.ai/google/gemini-4-neon)

- [OpenRouter, GPT-6.2 Sol](https://openrouter.ai/openai/gpt-6.2-sol)

- [OrcaRouter, Gemini 4 Carbon vs GPT-6.3 Astra](https://www.orcarouter.ai/compare/gemini-4-carbon-vs-gpt-6.3-astra)

- [OpenRouter, structured outputs](https://openrouter.ai/docs/guides/features/structured-outputs)

- [UXBench: Reasoning for Mobile User Experience with Multimodal LLMs (arXiv, Jun 2026)](https://arxiv.org/abs/2606.13192)

- [WiserUI-Bench (ACL 2026)](https://aclanthology.org/2026.acl-long.2049/)

- [PerceptUI (arXiv, 2026)](https://arxiv.org/html/2606.05697v1)

- [W3C, WCAG 2.2](https://w3.org/TR/WCAG/)

- [W3C, Understanding 1.4.11 Non-text Contrast](https://w3.org/WAI/WCAG22/Understanding/non-text-contrast)

- [NN/g, 10 usability heuristics](https://nngroup.com/articles/ten-usability-heuristics/)

- [NN/g, severity ratings](https://www.nngroup.com/papers/heuristic/severityrating.html) (the fetch service’s limit stopped me reading it today)

- [NN/g, principles of visual design](https://www.nngroup.com/articles/principles-visual-design/)

- [Senior living UX critique guide](https://claude.ai/artifact/A1EhbxNEshuEkgBHecmaJz)

- [Second Look PRD v1](https://claude.ai/artifact/Dc4gGR8wtSNVcgz9xXHfG1)
