# The Five Loads Lens

Second Look's review framework, v1 (Dec 21, 2026). Every review runs through it.

This page is taken word for word from sections 2 to 5 of [Second Look: model choice and review framework](../2-research/model-choice-and-review-framework.md). Section 5 (the name and public description) is moved to the top; sections 2, 3 and 4 follow in their original order. Notes in the original that speak to Harshal ("your load model") are kept as written.

The version the review actually uses lives in Notion, in the "Five Loads Lens checks" database under the Second Look knowledge base page, with [`kb/snapshot.json`](../../kb/snapshot.json) as the fallback copy: 27 checks, each tagged with its WCAG criterion, Nielsen heuristic, design principle and load. Checks 1 to 15 are the critique guide's; 16 to 27 are the additions listed in section 3 below.

## Packaging it as Second Look’s own framework

You’d rather not present this as three or four borrowed frameworks. Publicly it becomes one named Second Look framework; internally every item keeps its link to WCAG, Nielsen, the design principles and your loads, so the eval and the citations still work. Its name is The Five Loads Lens, chosen on Dec 21, 2026: it leads with your own load model as the signature idea, with access and usability inside it. The other names considered were PULSE, CARE and Calm Screen.

Public description (draft): “Second Look reviews a senior living screen through The Five Loads Lens, its own framework, built from 14 years of design work and the research behind accessible, low-effort care software. It checks whether older adults, caregivers and care staff can see it, understand it, act on it safely, and use it without strain.”

What a user gets back: a screen profile (who it’s for and the moment), up to five findings ranked critical, major or minor, each with the issue, why it matters for this user, the fix, the Five Loads Lens check it comes from, and a confidence level, or an honest “not sure”.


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

