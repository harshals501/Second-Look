# The OUTCOMES loop: Harshal’s Team framework

Dec 17, 2026 · @Harshal

## The short answer

OUTCOMES is a way of thinking for one full stack builder: one person who is PM, designer and developer at once. It is not a task checklist. It is eight questions that person asks themselves, in order, every time they build something. Each letter is one question, and the loop closes when what the real outputs teach you changes how you defined good.

- **One mind, three kinds of thinking.** PM thinking leads questions 1 to 5, design thinking leads question 6, and code thinking leads questions 7 and 8. All three are present at every step; one leads.

- **Three moments to stop and check yourself.** At the end of each kind of thinking, the person checks their own work against examples they wrote before building.

- **Second Look is the first product thought through it.** Phase one ships on harshalsonar.in on Mon Dec 21, 2026.

The content of each step comes from the 23 sources in [Thinking like a PM in the AI era](https://claude.ai/artifact/4YFLtanLJmXdpcizhawGiu). The name, the order and the checkpoint rules are my own synthesis, marked **\[Inference\]** where they appear. **\[Source\]** means a named source says it.

## The loop at a glance

<img src="assets/outcomes/media/image1.png" style="width:6in;height:5.96428in" alt="The OUTCOMES loop · 8 questions, 3 self-checks, 1 loop back" />

The OUTCOMES loop · 8 questions, 3 self-checks, 1 loop back

Read it top to bottom: PM thinking settles the first five questions, design thinking the sixth, code thinking the last two, and what the outputs teach you goes back to C.

## The story: Harshal builds Second Look with OUTCOMES

**Picture this.** It is Thursday, Dec 17, and Harshal starts phase one of Second Look, due on Monday, Dec 21. The scope, the 12 test screens and the launch bar come from the [Second Look PRD v1](https://claude.ai/artifact/Dc4gGR8wtSNVcgz9xXHfG1). Everything else here, including the scores and the failures, is made up to show how the loop works.

### O: Outcome before output (Thursday morning)

**In one line:** decide what should change for someone before you decide what to build.

Harshal’s first thought is “an AI tool that reviews screens.” He stops, because that describes a thing, not a change. He asks who it is for and what gets better for them. He writes one sentence: “A builder making a senior living app finds the biggest problems on one screen, and how to fix them, before they ship.” Now he knows the win is fewer bad screens reaching older adults, not a clever AI.

### U: Use AI only where it earns its place (Thursday, late morning)

**In one line:** try the plain way first, and give AI only the job nothing simpler can do.

Harshal asks whether his 15-check critique guide would do the job alone. A builder could read it, but they would have to work out which checks apply to their screen, and that is slow. So he gives the AI one small job: look at the screenshot, work out who uses the screen, pick the checks that apply and write findings that each cite a check. He writes a rule for himself: “The AI never suggests a fix that isn’t in my checks or my critiques.”

### T: Time-box it, flex the scope (Thursday afternoon)

**In one line:** decide how much time it is worth, then cut until it fits.

He has five days. He wants a Figma plugin, flow reviews and saved history, and it hurts to say no. He writes two lists. In: one screenshot, any senior living screen, up to five findings. Out: everything else, saved for phase two.

### C: Criteria as examples (Thursday evening to Friday)

**In one line:** before you build, write real test cases and what a good answer looks like for each.

Harshal picks 12 screenshots and writes his own review of each, as if he were the tool. For a caregiver dashboard he writes: “The biggest issue is that colour alone shows which alert is urgent.” One screenshot is a food delivery app, and the right answer there is a polite “I only review senior living screens.” He sets the bar: a screen passes when the tool finds his top issue, every finding cites a check, and nothing is harmful. Ten of 12 must pass.

### O: Own your mistakes (Friday morning)

**In one line:** decide which kind of mistake you would rather make.

He imagines the tool telling a builder to make text smaller on an older adult’s home screen. A wrong fix like that does more harm than missing a small issue. So he chooses to make fewer, safer findings: five at most, and “not sure” when the screenshot is unclear.

**Check 1, before building.** Harshal reads his one sentence, his two lists and his 12 examples. Nothing is vague, so he lets himself start designing. If something were unclear, he would fix it here, because a fix costs nothing yet.

### M: Measured trust (Friday evening)

**In one line:** make sure people trust it as much as it deserves, no more and no less.

He sketches the result screen and pictures a junior builder reading it. Would they treat every finding as fact? So he adds four things: a line at the top saying who he thinks uses the screen, a source on every finding, the label “second opinion”, and his own test score shown openly. Thumbs up and down let people disagree.

**Check 2, before anyone sees it.** He asks himself one question: would a builder know when to doubt this? The answer is yes, so he moves on to code.

### E: Explain what you ship (Saturday)

**In one line:** build quickly to learn, but ship only code you can explain.

In Claude Code he builds draft 1 from the PRD’s prompts, without skills. It works, but he can’t explain how one part drops findings that cite nothing. He rewrites that part until he can, then builds draft 2 with the vetted skills and keeps both for the build story. He adds small automatic checks: every finding cites a real check, and there are never more than five.

**Check 3, before shipping.** He runs the automatic checks and reads every line he is about to ship. Anything he can’t explain stays out.

### S: Study the outputs, then change the spec (Sunday)

**In one line:** read the results, find the pattern in the failures, and fix your examples first.

He runs all 12 screens, and only 8 pass. He writes a short note on each failure and sees two patterns. The tool keeps flagging contrast on decorative photos, and it misses the alert problem on staff screens. He fixes the knowledge base, adds a clearer staff example to his test set, and only then touches the prompt. On the second run, 10 of 12 pass.

**Monday.** Second Look goes live on harshalsonar.in with its real score and the build story beside it. When Harshal starts his next product, he goes back to O.

## One mind, three kinds of thinking

The builder never hands work to someone else, so the risk is not a bad handoff. The risk is marking your own homework. **\[Inference\]** These three habits, drawn from the sources below, guard against it.

| Kind of thinking | The question it keeps asking                           | Leads             |
|------------------|--------------------------------------------------------|-------------------|
| PM thinking      | Is this worth building, and how will I know it worked? | Questions 1 to 5  |
| Design thinking  | Will people trust it the right amount?                 | Question 6        |
| Code thinking    | Does it really work, and do I understand why?          | Questions 7 and 8 |

1.  **Think from one source of truth.** A short spec plus a set of examples. Every kind of thinking reads and changes the same two things. **\[Source\]** [GitHub Spec Kit](https://blog.github.com/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/) makes the spec “the source of truth”; [Mind the Product](https://www.mindtheproduct.com/evals-are-the-new-prd/) says “a dataset is specification”.

2.  **Stop at three moments, not all the time.** Before building, ask whether PM thinking is settled. Before anyone sees it, ask whether design thinking is settled. Before shipping, ask whether every example passes and every line can be explained.

3.  **Write the answers before you see the outputs.** Judgment drifts once you see results, so examples written first are the guard. Add a second human grader when you can. **\[Source\]** [Shankar et al.](https://arxiv.org/abs/2404.12272) call this criteria drift: “grading outputs helps users define criteria.”

## The eight questions

Each step is a question to ask yourself, the decision it forces, the evidence behind it, and how it played out for Second Look. What the step leaves behind comes last because it matters least.

### O: Outcome before output (PM thinking leads)

- **Ask yourself:** What change do I want for whom, and which unmet need gets them there? Only then: what could I build?

- **How the three kinds of thinking meet:** PM thinking names the outcome. Design thinking checks it is a real need, not a feature idea in disguise. Code thinking stays quiet; building early here only produces output.

- **Why:** **\[Source\]** [Torres](https://producttalk.org/opportunity-solution-tree) puts the outcome at the root, then needs, then solutions. [Cagan](https://svpg.com/product-risk-taxonomies) puts value risk first. [Ng](https://www.aol.com/andrew-ng-says-real-bottleneck-051543175.html): the bottleneck is “deciding what do we actually want to build.”

- **Second Look:** a builder of a senior living product finds the most important usability problems on one screen, and how to fix them, before they ship.

- **Leaves behind:** one sentence of outcome and the user it is for.

### U: Use AI only where it earns its place (PM thinking leads)

- **Ask yourself:** Would rules, a checklist or a person do this well enough? If not, what is the smallest job only AI can do?

- **How they meet:** PM thinking weighs value. Code thinking asks what a plain rule could already do. Design thinking asks where an AI mistake would hurt the user.

- **Why:** **\[Source\]** [Google’s first rule of ML](https://developers.google.com/machine-learning/guides/rules-of-ml/): “Don’t be afraid to launch a product without machine learning.” [Google PAIR](https://pair.withgoogle.com/chapter/user-needs/) lists predictability and costly errors as signs AI may not be better. [Baymard](https://baymard.com/research-articles/ai-heuristic-evaluations) reports AI UX review tools at 50% to 75% accuracy in Microsoft’s tests.

- **Second Look:** the 15 checks in the [Senior living UX critique guide](https://claude.ai/artifact/A1EhbxNEshuEkgBHecmaJz) are the rules-first base. AI only reads the screen, picks the checks that apply by user role, and phrases findings that must cite a check or one of Harshal’s critiques.

- **Leaves behind:** a line on what the AI does and what it never does.

### T: Time-box it, flex the scope (PM thinking leads)

- **Ask yourself:** How much time is this worth to me, and what do I cut so it fits?

- **How they meet:** PM thinking sets the time. Design and code thinking decide together what fits inside it, and say no out loud.

- **Why:** **\[Source\]** Shape Up calls this appetite, “the amount of time we want to spend on a project, as opposed to an estimate” ([Singer](https://basecamp.com/shapeup/1.2-chapter-03)). [Weil](https://www.lennysnewsletter.com/p/kevin-weil-open-ai) values “planning over plans.”

- **Second Look:** five days, Thu Dec 17 to Mon Dec 21. In: one screenshot, any senior living screen, up to five findings. Out: overlays, flows, URLs, accounts and stored screenshots.

- **Leaves behind:** an in list and an out list.

### C: Criteria as examples (PM thinking leads)

- **Ask yourself:** Which real inputs will I test with, and what counts as a good answer for each? Write it before building.

- **How they meet:** PM thinking writes what good means. Design thinking makes the examples real users’ cases. Code thinking turns them into checks it can run.

- **Why:** **\[Source\]** “A document describes intent. A dataset is specification” ([Mind the Product](https://www.mindtheproduct.com/evals-are-the-new-prd/)). “Writing effective evals is becoming a core skill for product managers” ([Weil](https://www.lennysnewsletter.com/p/kevin-weil-open-ai)). [Khan](https://www.lennysnewsletter.com/p/beyond-vibe-checks-a-pms-complete) names human review, code checks and AI judges, the last checked against human labels.

- **Second Look:** 12 test screens, each with Harshal’s own reference review. The launch bar in the [PRD](https://claude.ai/artifact/Dc4gGR8wtSNVcgz9xXHfG1) is 10 of 12 passing and no harmful finding.

- **Leaves behind:** the example set, which becomes the real spec.

### O: Own your mistakes (PM thinking leads)

- **Ask yourself:** Which hurts my user more, a wrong answer or a missed one? Which mistake am I choosing to risk?

- **How they meet:** PM thinking picks the trade. Design thinking feels its cost for the user. Code thinking sets the limits that enforce it.

- **Why:** **\[Source\]** [Google PAIR](https://pair.withgoogle.com/chapter/user-needs/): weighing false positives against false negatives “will shape your users’ experiences.”

- **Second Look:** a wrong fix shipped to older adults costs more than a missed issue, so it favours precision: five findings at most, and “not sure” instead of a guess.

- **Leaves behind:** one sentence on which mistake you accept.

### M: Measured trust (design thinking leads)

- **Ask yourself:** Will people know what it can do, how well it does it, and when to doubt it?

- **How they meet:** design thinking leads, PM thinking brings the honest score from step C, and code thinking makes doubt possible with dismiss and feedback controls.

- **Why:** **\[Source\]** [Microsoft’s 18 guidelines](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/) (tested by 49 designers on 20 AI products): say what it can do and how well, support correction, scope when in doubt, explain why. [Passi and Vorvoreanu](https://www.microsoft.com/en-us/research/?p=854967) define overreliance as “accepting incorrect AI outputs.”

- **Second Look:** the result shows the screen profile it assumed, cites a source on every finding, publishes its own eval score, calls itself a second opinion, and politely declines screens outside senior living.

- **Leaves behind:** the screens and states that set trust.

### E: Explain what you ship (code thinking leads)

- **Ask yourself:** Does a working version teach me something now? Can I explain every line I am about to ship?

- **How they meet:** code thinking builds fast to learn. PM thinking decides what is a prototype and what ships. Design thinking tests the working version, not a static mock.

- **Why:** **\[Source\]** A prototype gets “customers’ direct feedback without wasting time developing an initial version” ([Matthews](https://www.lennysnewsletter.com/p/a-guide-to-ai-prototyping-for-product-managers)). [Willison](https://simonwillison.net/2025/Mar/19/vibe-coding/) won’t commit code he “couldn’t explain exactly.”

- **Second Look:** built in Claude Code from the PRD’s prompts, draft 1 without skills and draft 2 with skills, with code checks that every finding cites a real check and there are five or fewer.

- **Leaves behind:** a working version and fast checks that run on every change.

### S: Study the outputs, then change the spec (code thinking, then PM thinking)

- **Ask yourself:** What do the failures have in common, and what does that change in my examples?

- **How they meet:** code thinking runs the examples and reads every output. PM thinking groups the failures and rewrites step C. Then the loop starts again.

- **Why:** **\[Source\]** “Always start with error analysis” ([Husain and Shankar](https://www.lennysnewsletter.com/p/hamel-husain-shreya-shankar)). “You can never stop looking at data” ([Husain](https://hamel.dev/blog/posts/evals/)).

- **Second Look:** run all 12 screens on Sun Dec 20, note each failure, group the notes, fix the knowledge base first and the prompt second.

- **Leaves behind:** failure notes and a revised example set.

## How Harshal’s Team uses it

Harshal is the one builder who thinks through all eight questions. The team channels are thinking partners for him, one kind of thinking each, not a chain that passes work along. **\[Inference\]**

- **Team PM** helps him think through questions O, U, T, C and O, and writes the PRD from them.

- **Team Designer** helps him think through question M.

- **Team Developer** helps him think through questions E and S, with ready prompts.

- **Team Lead** checks that each product stops at the three self-check moments, that examples were written before the build, and flags every approval Harshal needs as soon as it comes up.

## Name options

Harshal chose OUTCOMES on Dec 17, 2026. It spells all eight questions in order, and its first letter repeats the first idea: outcome before output. The two alternates are kept here for reference.

| Name             | What it spells                                                                                                                                 | Trade-off                                                           |
|------------------|------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------|
| OUTCOMES         | Outcome, Use AI only where earned, Time-box, Criteria as examples, Own your mistakes, Measured trust, Explain what you ship, Study the outputs | Eight letters to remember, but each one is a question               |
| BETS             | Bet (questions 1 to 3), Evals (4 and 5), Trust (6), Ship and study (7 and 8)                                                                   | Shortest; groups the questions into four, so less detail per letter |
| The Builder Loop | No acronym                                                                                                                                     | Plainest; says who it is for, but not what to think about           |

## Sources and limits

Every source here was opened for [Thinking like a PM in the AI era](https://claude.ai/artifact/4YFLtanLJmXdpcizhawGiu) on Dec 17, 2026, which lists all 23 with dates. Second Look details come from the [Second Look PRD v1](https://claude.ai/artifact/Dc4gGR8wtSNVcgz9xXHfG1).

- [Teresa Torres, Opportunity Solution Trees](https://producttalk.org/opportunity-solution-tree) · [Marty Cagan, Product risk taxonomies](https://svpg.com/product-risk-taxonomies) · [Andrew Ng via Business Insider](https://www.aol.com/andrew-ng-says-real-bottleneck-051543175.html)

- [Google, Rules of Machine Learning](https://developers.google.com/machine-learning/guides/rules-of-ml/) · [Google PAIR, User Needs](https://pair.withgoogle.com/chapter/user-needs/) · [Baymard, AI heuristic evaluations](https://baymard.com/research-articles/ai-heuristic-evaluations)

- [Ryan Singer, Shape Up ch. 3](https://basecamp.com/shapeup/1.2-chapter-03) · [Kevin Weil on Lenny’s Podcast](https://www.lennysnewsletter.com/p/kevin-weil-open-ai)

- [Mind the Product, Evals are the new PRD](https://www.mindtheproduct.com/evals-are-the-new-prd/) · [Aman Khan, Beyond vibe checks](https://www.lennysnewsletter.com/p/beyond-vibe-checks-a-pms-complete)

- [Amershi et al., Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/) · [Passi and Vorvoreanu, Overreliance on AI](https://www.microsoft.com/en-us/research/?p=854967)

- [Colin Matthews, AI prototyping for PMs](https://www.lennysnewsletter.com/p/a-guide-to-ai-prototyping-for-product-managers) · [Simon Willison, Not all AI-assisted programming is vibe coding](https://simonwillison.net/2025/Mar/19/vibe-coding/) · [GitHub, Spec-driven development](https://blog.github.com/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/)

- [Hamel Husain, Your AI Product Needs Evals](https://hamel.dev/blog/posts/evals/) · [Husain and Shankar on Lenny’s Podcast](https://www.lennysnewsletter.com/p/hamel-husain-shreya-shankar) · [Shankar et al., Who Validates the Validators?](https://arxiv.org/abs/2404.12272)

Limits: several Lenny’s pages are partly paywalled, so only free parts are quoted. Baymard’s accuracy figures come from tests it reports. The name, the order of the questions and the three self-check moments are my synthesis, not something a source prescribes.
