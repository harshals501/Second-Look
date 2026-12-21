# Thinking like a PM in the AI era

Dec 17, 2026 · @Harshal

## The short answer

A person who plays PM, designer and developer at once needs one loop of eight principles: start from the outcome, earn every piece of AI, fix the time and flex the scope, define good as examples, choose your mistakes, design for the right amount of trust, ship only what you can explain, and read the outputs to change the spec.

The loop is built from 23 outside sources: product leaders such as Andrew Ng, Kevin Weil, Tomer Cohen and Marty Cagan, researchers at Google and Microsoft, and eval practitioners. Nothing comes from Anthropic, and every principle names its sources.

Applied to Second Look, Harshal’s screen review tool (working tagline: “expert UX judgment on any screen”), the loop points to a narrow phase one for Monday, Dec 21: three senior living screen types, every comment grounded in Harshal’s own critiques, fewer but safer comments, and 10 test screens graded before anyone else sees it.

Labels used below: **\[Source\]** means a source says it, with a link. **\[Inference\]** means it is my own reasoning from those sources.

## Where PM roles are heading

Product leaders agree on one direction: building is getting cheap, so deciding what to build and proving that it works well becomes the job.

| Who                                                                                                                                | Role                                              | What they say                                                                                                                                                                                                                             |
|------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| [Andrew Ng, via Business Insider (Aug 22 2025)](https://www.aol.com/andrew-ng-says-real-bottleneck-051543175.html)                 | Founder of DeepLearning.AI, speaking on No Priors | “The bottleneck is deciding what do we actually want to build.” Waiting a week for user feedback is “really painful.”                                                                                                                     |
| [Kevin Weil on Lenny’s Podcast (Apr 10 2025)](https://www.lennysnewsletter.com/p/kevin-weil-open-ai)                               | Chief product officer, OpenAI                     | “Writing effective evals is becoming a core skill for product managers.” “The quality of evals effectively caps the potential of AI products.” Teams prototype with AI coding instead of static designs, and value “planning over plans.” |
| [Tomer Cohen on Lenny’s Podcast (Dec 4 2025)](https://www.lennysnewsletter.com/p/why-linkedin-is-replacing-pms)                    | Chief product officer, LinkedIn                   | LinkedIn replaced its APM program with an Associate Product Builder program that “teaches coding, design, and PM skills together,” and created a Full Stack Builder title and career ladder.                                              |
| [Marty Cagan, SVPG (Dec 30 2024)](https://svpg.com/ai-product-management-2-years-in)                                               | Founder, Silicon Valley Product Group             | “Virtually all product managers will need to be AI product managers.” Faster building “doesn’t necessarily translate” into better outcomes, and he worries about these tools in hands without a solid product foundation.                 |
| [Hamel Husain and Shreya Shankar on Lenny’s Podcast (Sep 25 2025)](https://www.lennysnewsletter.com/p/hamel-husain-shreya-shankar) | Creators of a leading evals course                | “Well-crafted eval prompts effectively become living product requirements documents.” “Always start with error analysis.”                                                                                                                 |
| [Gergely Orosz, The Pragmatic Engineer (Aug 12 2025)](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers)       | Writer on engineering careers                     | Senior forward deployed engineers grow into “hybrid Product Managers (PMs) and engineers.”                                                                                                                                                |

**\[Inference\]** What this means for a designer moving into PM: you already own user needs and critique, which is half of the job. The new half is three shifts.

- **From screens to outcomes:** start from the change you want for a user, not the interface.

- **From specs to examples:** describe “good” as real inputs with agreed answers, because AI output varies too much for prose.

- **From handoff to shipping:** build enough of it yourself, with AI coding tools, to learn from real users before anyone hardens it.

## One framework for one full stack builder

One person who thinks like a PM, designs and ships code needs one loop of eight principles, not three role playbooks. The PM hat leads the first five, the Design hat leads the sixth, and the Code hat leads the last two, which send the person back to the start. **\[Inference\]** The order, the grouping and the hat rules below are mine; the content of each principle comes from the sources named beside it.

Labels in this section: **\[Source\]** means a source says it, with a link. **\[Inference\]** means it is my own reasoning from those sources.

| Principle                                             | The question it answers                                                                    | Hat that leads | Backed by                                                                                                                                                                                                                                                                                                                          |
|-------------------------------------------------------|--------------------------------------------------------------------------------------------|----------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **1. Outcome before output**                          | What change for whom, and which unmet need gets us there?                                  | PM             | [Torres](https://producttalk.org/opportunity-solution-tree); [Cagan, risks](https://svpg.com/product-risk-taxonomies); [Ng](https://www.aol.com/andrew-ng-says-real-bottleneck-051543175.html)                                                                                                                                     |
| **2. Earn every piece of AI**                         | Would rules, a checklist or a person do this? If not, what is the smallest job AI must do? | PM             | [Google, Rules of ML](https://developers.google.com/machine-learning/guides/rules-of-ml/); [Google PAIR](https://pair.withgoogle.com/chapter/user-needs/); [Baymard](https://baymard.com/research-articles/ai-heuristic-evaluations)                                                                                               |
| **3. Fix the time, flex the scope**                   | How much time is this worth, and what gets cut to fit it?                                  | PM             | [Singer, Shape Up](https://basecamp.com/shapeup/1.2-chapter-03); [Weil](https://www.lennysnewsletter.com/p/kevin-weil-open-ai)                                                                                                                                                                                                     |
| **4. Define good as examples**                        | Which real inputs, and what counts as an acceptable answer for each?                       | PM             | [Mind the Product](https://www.mindtheproduct.com/evals-are-the-new-prd/); [Weil](https://www.lennysnewsletter.com/p/kevin-weil-open-ai); [Khan](https://www.lennysnewsletter.com/p/beyond-vibe-checks-a-pms-complete)                                                                                                             |
| **5. Choose your mistakes**                           | Which hurts the user more: a wrong answer or a missed one?                                 | PM             | [Google PAIR](https://pair.withgoogle.com/chapter/user-needs/); [Baymard](https://baymard.com/research-articles/ai-heuristic-evaluations)                                                                                                                                                                                          |
| **6. Design for the right amount of trust**           | Will people know what it can do, how well, and when to doubt it?                           | Design         | [Amershi et al.](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/); [HAX list](https://www.microsoft.com/en-us/haxtoolkit/library/); [Passi and Vorvoreanu](https://www.microsoft.com/en-us/research/?p=854967); [NN/g](https://www.nngroup.com/articles/usability-seniors-improvements/) |
| **7. Build to learn, ship only what you can explain** | Does a working version teach us something, and can I explain every line I ship?            | Code           | [Matthews](https://www.lennysnewsletter.com/p/a-guide-to-ai-prototyping-for-product-managers); [Willison](https://simonwillison.net/2025/Mar/19/vibe-coding/); [GitHub Spec Kit](https://blog.github.com/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/)                      |
| **8. Read the outputs, then change the spec**         | What do the failures have in common, and what does that change in principle 4?             | Code, then PM  | [Husain](https://hamel.dev/blog/posts/evals/); [Husain and Shankar](https://www.lennysnewsletter.com/p/hamel-husain-shreya-shankar); [Shankar et al.](https://arxiv.org/abs/2404.12272)                                                                                                                                            |

### What each principle means

1.  **Outcome before output.** **\[Source\]** Torres puts the desired outcome at the root, then the “customer needs, pain points, and desires” that drive it, and only then solutions and the tests of their assumptions. Cagan’s first risk is value: would people actually want it? Ng says the bottleneck is now “deciding what do we actually want to build.”

2.  **Earn every piece of AI.** **\[Source\]** Google’s first rule of ML is “Don’t be afraid to launch a product without machine learning,” since “a heuristic will get you 50% of the way there.” PAIR lists “maintaining predictability” and “minimizing costly errors” as signs AI is probably not better. Baymard reports AI UX review tools scoring 50% to 75% accuracy in Microsoft’s March 2025 tests, with suggestions “harmful to conversions” that were hard to tell from good ones.

3.  **Fix the time, flex the scope.** **\[Source\]** Shape Up calls this appetite, “the amount of time we want to spend on a project, as opposed to an estimate,” used “as a creative constraint on the design process.” Weil describes OpenAI as valuing “planning over plans.”

4.  **Define good as examples.** **\[Source\]** “A document describes intent. A dataset is specification” (Mind the Product), with steps: one sentence on what good looks like, ten real inputs, criteria for each, then run and grade. Khan names three kinds of check (human review, code-based checks and LLM-as-judge) and says a judge must be checked against human labels.

5.  **Choose your mistakes.** **\[Source\]** PAIR: “Weighing the cost of false positives and false negatives is a critical decision that will shape your users’ experiences.” Higher precision means more confidence each answer is right; higher recall means more confidence nothing was missed.

6.  **Design for the right amount of trust.** **\[Source\]** Microsoft’s 18 guidelines were tested by 49 design practitioners on 20 AI products. Those that fit most AI features: make clear what the system can do (G1) and how well (G2), support dismissal and correction (G8, G9), scope services when in doubt (G10), make clear why (G11) and encourage granular feedback (G15). Passi and Vorvoreanu define overreliance as users “accepting incorrect AI outputs.” Domain knowledge belongs here too: in NN/g’s 2013 study, users over 65 succeeded on 55.3% of tasks against 74.5% for users aged 21 to 55.

7.  **Build to learn, ship only what you can explain.** **\[Source\]** Matthews: a prototype lets you “get customers’ direct feedback without wasting time developing an initial version.” Willison defines vibe coding as building “without reviewing the code it writes” and won’t commit code he “couldn’t explain exactly.” GitHub’s Spec Kit makes the spec “the source of truth” and the human’s job “you ensure they’re right.”

8.  **Read the outputs, then change the spec.** **\[Source\]** Husain: “You can never stop looking at data.” Husain and Shankar: “Always start with error analysis,” grouping failure notes into categories. Shankar’s study names criteria drift: “grading outputs helps users define criteria,” so principle 4 gets rewritten after every round.

### How one person switches hats

**\[Inference\]** Drawn from the sources above, these three rules keep one person from marking their own homework.

- **One source of truth for all three hats:** a short spec plus the example set. Every hat reads and edits the same two things, as Spec Kit and Mind the Product describe.

- **Fixed checkpoints, not constant switching:** the PM hat signs off before building, the Design hat checks trust before anyone sees it, and the Code hat checks before shipping that every line can be explained and every example passes.

- **The maker never grades alone:** grade against examples written before the build, and add a second human reviewer when you can. Shankar’s criteria drift shows judgment shifts once you see outputs, so the examples written first are the guard.

<img src="assets/pm/media/image1.png" style="width:6in;height:3.40178in" alt="the loop · 8 principles under 3 hats" />

the loop · 8 principles under 3 hats

Each hat ends at a checkpoint, and what the Code hat learns from failures goes back to principle 4, not straight to the prompt.

### How the forward deployed engineer compares

The forward deployed engineer is the closest existing job to one person covering all three hats, but it starts from code and one customer, while Harshal’s builder starts from the outcome and serves many users of one product.

|                       | Forward deployed engineer                           | Full stack builder (this framework)   |
|-----------------------|-----------------------------------------------------|---------------------------------------|
| **Starts from**       | Code and one customer’s problem                     | The outcome and the user’s unmet need |
| **Serves**            | “One customer, many capabilities” (Palantir)        | Many users of one product             |
| **Time with users**   | About 25% on site at Palantir, up to 50% at Commure | Research and critique, usually remote |
| **Owns design craft** | Not described in the source                         | Yes                                   |
| **Grows into**        | “Hybrid Product Managers (PMs) and engineers”       | A PM who designs and ships            |

**\[Source\]** All FDE facts come from [Orosz, The Pragmatic Engineer (Aug 12 2025)](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers). Palantir created the role in the early 2010s, and its responsibilities “look similar to those of a startup CTO.”

**\[Inference\]** Two habits are worth borrowing. Ramp’s FDEs work by “Always Be Scoping,” clarifying requirements with customers before building, which is principle 3. OpenAI’s FDEs built evals for a voice model that improved the product, which is principle 4 done by an engineer.

## Applying it: phase one of Second Look

Phase one ships on Monday, Dec 21 if Harshal holds the scope to three screen types and grades 10 test screens before anyone else sees it. Here the task-level steps appear, in order of the hats.

### PM hat (principles 1 to 5)

- **Outcome (1):** a solo builder or small team working on a senior living product finds the most important usability problem on one screen, and how to fix it, before they ship. **\[Inference\]** This follows Harshal’s stated audience of students and small dev teams.

- **Requirement doc:** one page that holds the outcome, the users, the three screen types, what is out of scope and the pass rules below. In a one-person build, the approval is Harshal signing off his own PM checkpoint; the outside check is the first 10 people who send a screen. **\[Inference\]**

- **Earn the AI (2):** the 15 checks in his [Senior living UX critique guide](https://claude.ai/artifact/A1EhbxNEshuEkgBHecmaJz) are the rules-first baseline. The AI’s only jobs are to recognise which screen type it is looking at, pick which of Harshal’s checks apply, and phrase his written critique for that screen. It does not invent fixes outside his knowledge base. **\[Inference\]** This is the narrow role Baymard’s results point to.

- **Appetite (3):** five days, Thu Dec 17 to Mon Dec 21. In: one screenshot upload, three screen types (caregiver dashboard, staff alert and documentation view, older adult onboarding with consent), up to five comments per screen. Out: links, accounts, scores, redrawn screens, Figma plugin, payments and medication screens, which have no check yet.

- **Examples (4):** 10 screenshots, about three per screen type plus one off-topic screen. For each, Harshal writes the top issue he would flag. A result passes when it flags that issue, every comment cites one of his entries, no comment is one he would call harmful, and the off-topic screen gets “This tool reviews senior living screens only.” **\[Inference\]** I suggest 8 of 10 passing as the bar for Monday.

- **Mistakes (5):** a wrong fix shipped to older adults costs more than a missed issue, so phase one favours precision: at most five comments, and “not sure” when the screen is not a known type.

### Design hat (principle 6)

- **Before upload:** say what it checks and what it doesn’t (G1), and ask people not to upload screens with real patient details.

- **The result:** each comment shows the issue, why it matters, the fix and which of Harshal’s entries it came from (G11). Show the Monday eval score, such as “matched my own review on 8 of 10 test screens” (G2). Unknown screens get the “not sure” state (G10).

- **Feedback:** a thumbs up or down and a dismiss on each comment (G8, G15). Call the result a second opinion, not a verdict, to keep reliance appropriate.

- **Design system, brand and colours:** one simple page in his iNyra or personal-site style. Apply the tool’s own checks to its UI: large text, large targets, clear error messages ([NN/g](https://www.nngroup.com/articles/usability-seniors-improvements/)).

### Code hat (principles 7 and 8)

- **Rough prototype in Claude Code:** start from the one-page spec, as Spec Kit’s specify, plan, tasks and implement phases describe. Store each knowledge base entry as a structured record (screen type, issue, why, fix, source). Build upload, result and feedback, then deploy on Vercel, which his iNyra site already uses.

- **Before shipping:** read every change and keep only code he can explain (Willison). Add fast checks that run on every change: does each comment cite an entry, are there five or fewer (Husain’s level 1).

- **Read the outputs:** run all 10 test screens, read every result, write a short note on each failure and group the notes (Husain and Shankar). Fix the knowledge base or the examples first, the prompt second. Expect the pass rules to change after the first round (Shankar).

### Day by day

| Day        | Work                                                                   |
|------------|------------------------------------------------------------------------|
| Thu Dec 17 | Requirement doc, scope cut, first critique entries                     |
| Fri Dec 18 | 10 test screens with Harshal’s reference reviews; result screen design |
| Sat Dec 19 | Prototype in Claude Code; fast checks                                  |
| Sun Dec 20 | Run the 10 screens, error analysis, fix entries                        |
| Mon Dec 21 | Deploy, publish the eval table and the build story                     |

**\[Inference\]** The day plan is my suggestion; Harshal’s Thursday and Friday 4 to 6 PM slots stay for the newsletter.

## Practice list for junior designers

Each exercise trains one principle and takes about an hour. Done in order, they walk a designer through the whole loop once.

1.  **Outcome before output:** take three feature requests from a real backlog and rewrite each as an outcome plus the unmet need behind it, Torres style.

2.  **Earn every piece of AI:** for one AI feature, write the version with no AI first (rules, a checklist, a person), then one line on what AI adds.

3.  **Fix the time, flex the scope:** give a feature a one-week appetite and write the in and out lists.

4.  **Define good as examples:** write 10 real inputs and what an acceptable answer looks like for each, following Mind the Product’s six steps.

5.  **Choose your mistakes:** for the same feature, write what a wrong answer costs the user and what a missed one costs, and pick which to favour.

6.  **Design for trust:** review a shipped AI product against Microsoft’s 18 guidelines, the same task the CHI 2019 study gave 49 designers.

7.  **Build to learn:** build one clickable prototype with real model output in an AI tool, show it to three people, and explain every part of it to a developer.

8.  **Read the outputs:** grade 20 AI outputs against your examples, note each failure in a few words, group the notes, then rewrite your examples.

**\[Inference\]** The exercise design is mine; the method inside each comes from the source named in that principle.

## Overlap with the other channels

Most of the raw topics already exist in Harshal’s other work; what is new here is one ordered loop for one person, the hat rules, the phase one plan and the practice list.

| Channel                 | What it already has                                                                                   | How this doc relates                                                                       |
|-------------------------|-------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------|
| course-topics           | Modules on when to use AI, trust, errors, and evals with error analysis                               | This loop can be the spine those modules hang from                                         |
| newsletter-and-research | Dec 22 post on when to use AI, Dec 26 “Evals are the new PRD”, Dec 27 error analysis as user research | Principles 2, 4 and 8 reuse those sources; the Dec 21 build story can show the loop in use |
| idea-well and main chat | The Second Look idea and the senior living critique guide                                             | Phase one above builds on the guide’s three screen types and 15 checks                     |

New here: the outcome framing (Torres, Cagan, Ng), appetite (Shape Up), choosing mistakes (PAIR), shipping only what you can explain (Willison, Spec Kit), the leaders’ view of where PM is heading, and the forward deployed engineer comparison.

I couldn’t open those channels directly from here, so this note relies on the brief and on earlier session records.

## Sources

All 23 pages below were opened for this doc on Dec 17 2026. None is from Anthropic.

| \#  | Source                                                                                                                                                         | Author or publisher, date                                                    | Used in                                 |
|-----|----------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------|-----------------------------------------|
| 1   | [Andrew Ng says the real bottleneck is product management](https://www.aol.com/andrew-ng-says-real-bottleneck-051543175.html)                                  | Business Insider via AOL, Aug 22 2025                                        | Where PM is heading; 1                  |
| 2   | [OpenAI’s CPO on how AI changes must-have skills](https://www.lennysnewsletter.com/p/kevin-weil-open-ai)                                                       | Lenny’s Podcast, Kevin Weil, Apr 10 2025                                     | Where PM is heading; 3, 4               |
| 3   | [Why LinkedIn is replacing PMs](https://www.lennysnewsletter.com/p/why-linkedin-is-replacing-pms)                                                              | Lenny’s Podcast, Tomer Cohen, Dec 4 2025                                     | Where PM is heading; full stack builder |
| 4   | [AI product management 2 years in](https://svpg.com/ai-product-management-2-years-in)                                                                          | Marty Cagan, SVPG, Dec 30 2024                                               | Where PM is heading                     |
| 5   | [Product risk taxonomies](https://svpg.com/product-risk-taxonomies)                                                                                            | Marty Cagan, SVPG, Jul 10 2023                                               | 1                                       |
| 6   | [Opportunity Solution Trees](https://producttalk.org/opportunity-solution-tree)                                                                                | Teresa Torres, Product Talk, Dec 6 2023                                      | 1                                       |
| 7   | [Rules of Machine Learning](https://developers.google.com/machine-learning/guides/rules-of-ml/)                                                                | Google for Developers                                                        | 2                                       |
| 8   | [User Needs + Defining Success](https://pair.withgoogle.com/chapter/user-needs/)                                                                               | Google PAIR, People + AI Guidebook                                           | 2, 5                                    |
| 9   | [AI heuristic evaluations](https://baymard.com/research-articles/ai-heuristic-evaluations)                                                                     | Baymard Institute, Oct 2025, updated 2026                                    | 2, 5                                    |
| 10  | [Shape Up, chapter 3: Set boundaries](https://basecamp.com/shapeup/1.2-chapter-03)                                                                             | Ryan Singer, Basecamp                                                        | 3                                       |
| 11  | [Evals are the new PRD](https://www.mindtheproduct.com/evals-are-the-new-prd/)                                                                                 | Mind the Product, no author or date shown                                    | 4                                       |
| 12  | [Beyond vibe checks: A PM’s complete guide to evals](https://www.lennysnewsletter.com/p/beyond-vibe-checks-a-pms-complete)                                     | Aman Khan, Lenny’s Newsletter, Apr 8 2025                                    | 4                                       |
| 13  | [Your AI Product Needs Evals](https://hamel.dev/blog/posts/evals/)                                                                                             | Hamel Husain, Mar 29 2024                                                    | 8                                       |
| 14  | [Why AI evals are the hottest new skill for product builders](https://www.lennysnewsletter.com/p/hamel-husain-shreya-shankar)                                  | Lenny’s Podcast, Hamel Husain and Shreya Shankar, Sep 25 2025                | Where PM is heading; 8                  |
| 15  | [Who Validates the Validators?](https://arxiv.org/abs/2404.12272)                                                                                              | Shankar, Zamfirescu-Pereira, Hartmann, Parameswaran, Arawjo, arXiv, Apr 2024 | 8; hat rules                            |
| 16  | [Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/)                               | Amershi et al., CHI 2019                                                     | 6                                       |
| 17  | [HAX Design Library: the 18 guidelines](https://www.microsoft.com/en-us/haxtoolkit/library/)                                                                   | Microsoft HAX Toolkit                                                        | 6                                       |
| 18  | [Overreliance on AI: Literature Review](https://www.microsoft.com/en-us/research/?p=854967)                                                                    | Samir Passi and Mihaela Vorvoreanu, Microsoft, 2022                          | 6                                       |
| 19  | [Usability for Senior Citizens: Improved, But Still Lacking](https://www.nngroup.com/articles/usability-seniors-improvements/)                                 | Jakob Nielsen, NN/g, May 28 2013                                             | 6                                       |
| 20  | [A guide to AI prototyping for product managers](https://www.lennysnewsletter.com/p/a-guide-to-ai-prototyping-for-product-managers)                            | Colin Matthews, Lenny’s Newsletter, Jan 7 2025                               | 7                                       |
| 21  | [Not all AI-assisted programming is vibe coding](https://simonwillison.net/2025/Mar/19/vibe-coding/)                                                           | Simon Willison, Mar 19 2025                                                  | 7                                       |
| 22  | [Spec-driven development with AI](https://blog.github.com/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/) | Den Delimarsky, GitHub Blog, Sep 2 2025                                      | 7; hat rules                            |
| 23  | [Forward deployed engineers](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers)                                                            | Gergely Orosz, The Pragmatic Engineer, Aug 12 2025                           | FDE comparison                          |

### What I couldn’t check

- Lenny’s pages for Cohen, Weil, Khan, Matthews, and Husain and Shankar are partly paywalled; quotes come from the free parts only.

- Baymard’s 95% figure for its own tool is vendor-reported. The 50% to 75% figures come from Microsoft researchers’ tests that Baymard reports.

- NN/g’s senior study is from 2013, so its numbers are old; NN/g itself points readers to a newer article on older adults, which I didn’t read.

- I read only the summary of the Passi and Vorvoreanu review, not which fixes for overreliance work best.

- Mind the Product’s piece shows no author or date.
