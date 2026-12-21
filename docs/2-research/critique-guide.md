# Senior living UX critique guide: what to check and how to write it

Dec 16, 2026 · @Harshal

Start with three screens: the family caregiver dashboard, the care staff alert and documentation view, and older adult onboarding with consent. Check each against the 15 points below, which come from WCAG 2.2, NN/g, W3C and peer-reviewed research.

## Three screens to critique first

These three cover where startups are building now and where older-adult and caregiver UX most often fails. The picks are my inference from the companion market doc.

| Screen                                                                                    | Typical user                                       | Why first                                                                                                                                              |
|-------------------------------------------------------------------------------------------|----------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------|
| Family caregiver dashboard (mobile home screen: today's tasks, alerts, shared notes)      | Adult child or spouse, often at work               | Caregivers are the largest group of new AgeTech startups (12 of 38 newcomers); most products serve only one side of the caregiver and older adult pair |
| Care staff alert and documentation view (RPM or community nurse dashboard, shift handoff) | Nurse, aide, care coordinator on a tablet or phone | Operators are spending on documentation and scheduling automation; alarm overload is well documented                                                   |
| Older adult onboarding, consent and daily check-in                                        | Person 65+, sometimes with low confidence          | 59% of adults 50+ say tech isn't designed for their age; trust and privacy are the named adoption barriers                                             |

## 15 checks for every critique

Run every screen through these. Screen column: C = caregiver dashboard, S = staff alerts and documentation, O = older adult onboarding and check-in.

| \#  | Check                                         | What to look for                                                                                | Screens | Source                                                                                                                                                                                                     |
|-----|-----------------------------------------------|-------------------------------------------------------------------------------------------------|---------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 1   | Touch targets                                 | At least 24 by 24 CSS px (AA); aim for 44 by 44 on key actions like Call, Confirm, SOS          | C S O   | [WCAG 2.5.8, 2.5.5](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)                                                                                                                  |
| 2   | Spacing between targets                       | Tightly clustered links cause wrong taps for people with reduced dexterity                      | C O     | [NN/g](https://www.nngroup.com/articles/usability-seniors-improvements/), [W3C older users](https://www.w3.org/WAI/older-users/)                                                                           |
| 3   | Text contrast                                 | 4.5:1 minimum for body text; older eyes lose contrast sensitivity                               | C S O   | [WCAG 1.4.3](https://w3.org/TR/WCAG/), [W3C older users](https://www.w3.org/WAI/older-users/)                                                                                                              |
| 4   | Text size and zoom                            | Readable default size; layout survives 200% text resize                                         | C O     | [WCAG 1.4.4](https://w3.org/TR/WCAG/), [NN/g](https://www.nngroup.com/articles/usability-seniors-improvements/)                                                                                            |
| 5   | Colour is never the only signal               | Alert severity, vitals out of range and task status also use text, icon or shape                | C S     | [WCAG 1.4.1](https://w3.org/TR/WCAG/)                                                                                                                                                                      |
| 6   | Alert priority is unmistakable                | Critical, warning and info look and sound different; few alerts reach the top tier              | S C     | [Lewandowska 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7697990): 94.8% of nurses want distinct signals per priority; 85 to 99% of alarms can be false or not clinically significant                   |
| 7   | One clear next action per alert               | Each alert says what happened, to whom, when, and the one thing to do now                       | S C     | Inference from 6, plus [NN/g](https://www.nngroup.com/articles/usability-seniors-improvements/) on clear messages                                                                                          |
| 8   | Caregiver and older adult both served         | The screen shows who did what (took meds, acknowledged alert) so handoffs don't drop            | C S     | [AARP AgeTech Collaborative](https://agetechcollaborative.org/wp-content/uploads/2026/06/ATC-AARP-Applied-AgeTech-in-Real-Life.pdf): dual-user system, most tools serve one side                           |
| 9   | No re-typing across tools                     | Data already entered is carried forward; staff don't enter the same vitals twice                | S C     | [WCAG 3.3.7](https://w3.org/TR/WCAG/); [CTO Hotline](https://leadingage.org/wp-content/uploads/2026/07/ziegler-linkage-leadingage-cast-cto-hotline_0726_fnl.pdf): 76% of operators cite tool fragmentation |
| 10  | Errors are easy to see and fix                | Plain message, what went wrong, how to fix it; forms accept phone numbers with spaces or dashes | O C     | [NN/g](https://www.nngroup.com/articles/usability-seniors-improvements/)                                                                                                                                   |
| 11  | Low memory load                               | Steps stay visible, no hidden menus, no need to remember a code from another screen             | O C     | [W3C older users](https://www.w3.org/WAI/older-users/), [WCAG 3.3.8](https://w3.org/TR/WCAG/), [NN/g testing older adults](https://www.nngroup.com/articles/usability-testing-older-adults/)               |
| 12  | Stable, consistent navigation                 | Key steps stay in the same place across updates; seniors often keep written step lists          | O C     | [NN/g](https://www.nngroup.com/articles/usability-seniors-improvements/)                                                                                                                                   |
| 13  | Enough time                                   | No time-outs that lose work; user can extend or turn off limits                                 | O S     | [WCAG 2.2.1](https://w3.org/TR/WCAG/)                                                                                                                                                                      |
| 14  | Consent the person understands and can change | Plain words on what is monitored and who sees it; easy to change later as needs change          | O C     | [Sun et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11117136/): consent should be revisited as needs and cognition change                                                                           |
| 15  | Builds confidence, not blame                  | Reassuring copy, undo, visible help; older users often blame themselves for failure             | O C     | [NN/g](https://www.nngroup.com/articles/usability-seniors-improvements/), [NN/g testing older adults](https://www.nngroup.com/articles/usability-testing-older-adults/)                                    |

Check 7 is my own inference; every other check rests on the source named in its row.

## Principles and focus areas

Five principles sit under the 15 checks; use them as the headings of every critique.

- **Perceivable for ageing senses:** size, contrast, colour and sound that work with lower contrast sensitivity, near focus and high-pitch hearing (checks 1 to 5; [W3C older users](https://www.w3.org/WAI/older-users/)).

- **Urgency is clear:** the screen separates what needs action now from what can wait, so staff and families don't learn to ignore it (checks 6, 7; [Lewandowska 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7697990)).

- **Two users, one record:** the older adult and the caregiver or nurse see the same facts and clear ownership of each task (checks 8, 9; [AARP AgeTech Collaborative](https://agetechcollaborative.org/wp-content/uploads/2026/06/ATC-AARP-Applied-AgeTech-in-Real-Life.pdf)).

- **Forgiving and low effort:** small friction decides whether a tool is kept or abandoned, so remove extra steps, memory load and time pressure (checks 10 to 13; same source and [NN/g](https://www.nngroup.com/articles/usability-seniors-improvements/)).

- **Trust and control:** monitoring is explained, consented and adjustable, and copy builds confidence (checks 14, 15; [Sun et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11117136/)).

Don't assume every older user is frail: abilities vary widely, so critique against the range, not a stereotype ([NN/g testing older adults](https://www.nngroup.com/articles/usability-testing-older-adults/)).

## How to write a critique and store it

Write one critique a day in your 5 minutes, one screen at a time, and save each finding as its own entry so the tool can match it to uploaded screens later. This workflow is my suggestion.

1.  Pick a real screen from one of the three types (a public app, a Dribbble shot, a startup's site).

2.  Note who uses it and in what moment, in one line.

3.  Walk the 15 checks; write down only the 3 to 5 that fail or stand out.

4.  For each, write the issue, why it matters for this user, and the fix, then tag the check number and source.

5.  Rate severity: critical (blocks or risks safety), major (slows or confuses), minor (polish).

6.  Post the best one publicly as your credibility piece; the entries feed the knowledge base.

A knowledge base entry, one per finding:

```text
id: CG-014
screen_type: caregiver dashboard | staff alerts | older adult onboarding
user_moment: Daughter checking Mom's meds between meetings
check: 6 Alert priority
severity: critical | major | minor
issue: Missed-dose and low-battery alerts look identical
why_it_matters: Caregiver learns to ignore alerts; a real missed dose gets lost
fix: Separate tiers by colour plus icon plus label; collapse device alerts
source: Lewandowska 2020; WCAG 1.4.1
example_screen: link or image file
date: 2026-12-16
```

Keep the field names fixed from day one so the entries stay searchable when you build matching on top.

## Sources

- [W3C, Understanding SC 2.5.8 Target Size (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

- [W3C, WCAG 2.2](https://w3.org/TR/WCAG/)

- [W3C WAI, Older Users and Web Accessibility (updated Nov 2025)](https://www.w3.org/WAI/older-users/)

- [Nielsen, Usability for Senior Citizens, NN/g 2013](https://www.nngroup.com/articles/usability-seniors-improvements/): older but the most cited benchmark; seniors were 43% slower with a 55.3% task success rate versus 74.5%

- [Chan, Usability Testing with Older Adults, NN/g 2023](https://www.nngroup.com/articles/usability-testing-older-adults/)

- [Lewandowska et al., Alarm fatigue systematic review, IJERPH 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7697990)

- [Sun et al., Privacy Barriers in Health Monitoring, JMIR Nursing 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11117136/)

- [AARP AgeTech Collaborative, Applied AgeTech in Real Life (Jun 2026)](https://agetechcollaborative.org/wp-content/uploads/2026/06/ATC-AARP-Applied-AgeTech-in-Real-Life.pdf)

- [Ziegler, LeadingAge CAST CTO Hotline (Jul 2026)](https://leadingage.org/wp-content/uploads/2026/07/ziegler-linkage-leadingage-cast-cto-hotline_0726_fnl.pdf)

I couldn't read a peer-reviewed review on medication apps for older adults (the site limited access), so medication screens have no check of their own yet.
