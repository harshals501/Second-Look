// "How I tried it": two flows Harshal asked Claude to build from a short
// prompt, then ran through Second Look in Claude Code (Dec 22, 2026).
// Every issue below comes from the Second Look report in that session,
// reworded only to drop standard numbers and heuristic author names.
// Screenshots were re-captured from the same builds, in the same states
// the reports describe. All names and numbers in the flows are made-up demo data.

export type Severity = "Blocker" | "High" | "Medium" | "Low";
export type Step = "Glance" | "Grasp" | "Decide" | "Remember" | "Reach";

export type Shot = { src: string; w: number; h: number; caption: string; device: "phone" | "desktop" };

export type Issue = {
  severity: Severity;
  step: Step;
  title: string;
  hits: string;
  evidence: string;
  fix: string;
  why?: string;
  shots?: Shot[];
};

export type A11yItem = { severity: Severity | "Good practice"; title: string; body: string; measured?: string };
export type A11yGroup = { area: string; items: A11yItem[] };

export type Try = {
  slug: string;
  domain: string;
  title: string;
  short: string;
  cover: Shot;
  prompt: string;
  promptNote?: string;
  built: string[];
  output: Shot[];
  profile: string;
  verdict: string;
  issues: Issue[];
  a11y: A11yGroup[];
  a11yPassed: string;
  passed: number;
  passedNote?: string;
  couldNot: string[];
};

const R = "/how-i-tried-it/remittance/";
const P = "/how-i-tried-it/patient-onboarding/";
const phone = (src: string, h: number, caption: string): Shot => ({ src, w: 780, h, caption, device: "phone" });
const desk = (src: string, h: number, caption: string): Shot => ({ src, w: 1600, h, caption, device: "desktop" });

export const TRIES: Try[] = [
  {
    slug: "send-money",
    domain: "Fintech",
    title: "Sending money abroad",
    short: "A four-step international transfer on a phone: recipient, amount, review and a one-time code.",
    cover: phone(R + "out-2-amount.webp", 1480, "The amount step Claude built"),
    prompt:
      "Build a simple 4-step international remittance flow as a single HTML page: pick a recipient, enter the amount with the exchange rate and fees shown, review the transfer, and confirm with an OTP. Use plain HTML, CSS and JavaScript, mobile-first, with realistic currencies and amounts.",
    built: [
      "A mobile-first page that sends US dollars to sample recipients in India, the Philippines, Mexico and the UK.",
      "An amount step where you can type what you send or what they receive, with the fee, delivery time and rate markup shown.",
      "A review step with a 10-minute rate hold, a transfer purpose and an account check.",
      "A one-time code step with a demo code on screen, three tries and a 30-second resend wait, then a success screen with a reference number.",
      "Claude checked it at phone width itself: a wrong code was rejected and the right one completed a $500 transfer.",
    ],
    output: [
      phone(R + "out-1-recipient.webp", 1480, "1. Pick a recipient"),
      phone(R + "out-2-amount.webp", 1480, "2. Enter the amount"),
      phone(R + "out-3-review.webp", 2038, "3. Review the transfer"),
      phone(R + "out-4-code.webp", 1480, "4. Confirm with a code"),
      phone(R + "out-5-success.webp", 1480, "Done"),
    ],
    profile:
      "A US salaried professional, comfortable with banking apps, sending money from a phone on the go, judged as if real money moves.",
    verdict: "The happy path works, but the flow isn't ready for real money.",
    issues: [
      {
        severity: "Blocker",
        step: "Reach",
        title: "“Send code” appears to do nothing",
        hits: "They tap the button before choosing a purpose and see no error.",
        evidence:
          "The error sits at 879 px on a 740 px tall screen, and the focused dropdown is behind the sticky button bar at 668 px.",
        fix: "Put each error beside its field, remove the sticky bar on this step, and scroll the field into view with el.scrollIntoView({block:'center'}).",
        shots: [phone(R + "ev-send-code-error-hidden.webp", 1480, "After tapping Send code: the error is below the fold")],
      },
      {
        severity: "Blocker",
        step: "Decide",
        title: "The final confirmation shows no amount or recipient",
        hits: "After an interruption, they approve a transfer without seeing what it is.",
        evidence: "The code screen shows only the phone ending and the code box.",
        fix: "Add “Sending $500.00 (+$2.99 fee) to Priya Sharma, HDFC ••4821” above the code box, and repeat it in the text message. Confirm the legal requirement with your compliance team.",
        shots: [phone(R + "out-4-code.webp", 1480, "The approval screen: no amount, no payee")],
      },
      {
        severity: "Blocker",
        step: "Decide",
        title: "The code is created, shown and checked in the browser",
        hits: "The code protects nothing.",
        evidence: "The code is made and checked in the page script, and printed in the demo banner.",
        fix: "Generate, send and verify it on the server, and remove the demo banner. This was deliberate for a prototype, but it can't ship.",
      },
      {
        severity: "High",
        step: "Reach",
        title: "Pasting a spaced code drops a digit",
        hits: "Pasting a code like “700 791” leaves only five digits.",
        evidence: "The field's six-character limit counts the space, so the last digit is cut before the script strips spaces.",
        fix: "Remove maxlength=\"6\". The script already strips spaces and trims to six digits.",
        shots: [phone(R + "ev-paste-loses-digit.webp", 1480, "A six-digit code pasted with a space: five digits left")],
      },
      {
        severity: "High",
        step: "Grasp",
        title: "Amounts can be misread or changed",
        hits: "“1,5” is read as 15, “500.999” is accepted, and asking for ₹10,000 becomes ₹10,000.05. $500 is also filled in before they type.",
        evidence: "The send and receive fields accept these values as typed.",
        fix: "Start empty, reject misplaced commas and extra decimals, group digits, and say when the received amount is rounded.",
      },
      {
        severity: "High",
        step: "Glance",
        title: "The total is hidden under the buttons",
        hits: "They can continue without seeing what they'll pay.",
        evidence: "At 390 px wide, “Total you pay” sits under the sticky Back and Continue bar.",
        fix: "Move “Total you pay” directly under the amount fields.",
        shots: [phone(R + "out-2-amount.webp", 1480, "The amount step on a phone: the total is under the buttons")],
      },
      {
        severity: "High",
        step: "Decide",
        title: "The success screen promises a cancel option that doesn't exist",
        hits: "There's no cancel button, deadline or date, and the big tick suggests the money has arrived.",
        evidence: "The screen says you can cancel within 30 minutes, with nothing to press.",
        fix: "Show a “Processing” status, an expected date, a “Cancel until 3:42 PM” button, and the recipient and rate.",
        shots: [phone(R + "out-5-success.webp", 1480, "Success: a cancel promise with no cancel button")],
      },
      {
        severity: "High",
        step: "Remember",
        title: "Back or refresh loses the transfer",
        hits: "The phone's Back button leaves the page, and a reload returns to step 1.",
        evidence: "Back went to a blank page. After a reload the heading was “Who are you sending to?”",
        fix: "Add a history entry per step with history.pushState, and save the draft without the code.",
      },
      {
        severity: "Medium",
        step: "Decide",
        title: "No cancel or help during the flow",
        hits: "There's nowhere to go when something looks wrong.",
        evidence: "Steps 2 to 4 have no cancel and no help.",
        fix: "Add “Cancel transfer” and “Help” to the header.",
      },
      {
        severity: "Medium",
        step: "Decide",
        title: "The bank never confirms the recipient's name",
        hits: "They're asked to vouch for an account shown only by its last four digits.",
        evidence: "The review step shows the bank and the last four digits only.",
        fix: "Show the name returned by the receiving bank, where that's supported.",
        shots: [phone(R + "out-3-review.webp", 2038, "Review: only the last four digits to check")],
      },
    ],
    a11y: [
      {
        area: "Contrast",
        items: [
          { severity: "High", title: "Field and card borders nearly vanish", body: "Field, dropdown, code box and recipient card borders.", measured: "1.24:1 light, 1.58:1 dark. Needs 3:1." },
          { severity: "High", title: "Unfinished progress bars are too faint", body: "The steps not yet reached in the progress bar.", measured: "1.24:1 light, 1.58:1 dark. Needs 3:1." },
        ],
      },
      {
        area: "Keyboard and focus",
        items: [
          { severity: "Medium", title: "Amount fields show no focus outline", body: "On keyboard focus only the 1 px border changes colour. Use an outline of at least 2 px." },
        ],
      },
      {
        area: "Layout and tap targets",
        items: [
          { severity: "Medium", title: "“Change” links are small", body: "“Change recipient” and “Change amount” are 39 px high.", measured: "Target 44 px." },
          { severity: "Low", title: "The checkbox is small", body: "20 × 20 px against a 44 px target, though its text is tappable too." },
        ],
      },
    ],
    a11yPassed: "Text contrast passed (lowest measured 5.42:1), inputs have labels, and everything tested was reachable by keyboard.",
    passed: 36,
    couldNot: [
      "Network failure against a real server",
      "Text message delivery and code autofill",
      "A real phone keyboard and screen reader",
      "The bank name lookup and legal disclosures",
      "Behaviour with real users",
    ],
  },
  {
    slug: "patient-onboarding",
    domain: "Healthcare",
    title: "Patient onboarding for home monitoring",
    short: "Nine steps that take a patient from a clinic's invite to their first blood pressure reading at home.",
    cover: desk(P + "desk-1-welcome.webp", 1705, "The welcome step Claude built"),
    prompt: `Build a patient onboarding flow for a remote patient monitoring (RPM) web platform. A clinic has prescribed home monitoring to a patient with high blood pressure and type 2 diabetes, and this flow gets them from an invite link to their first reading.

Tech: a single-page web app in plain HTML, CSS and JavaScript (no backend). Use dummy data in a JS object, keep state in memory, and make every interaction work. Desktop first, but it must also work on a phone.

Patient: Maria Lopez, 67, retired teacher, uses a smartphone but isn't confident with apps. Clinic: Riverside Heart & Wellness. Care manager: Nurse Daniel Kim.

Steps:
1. Welcome: invite from the clinic, what the program is, what it costs (covered by Medicare, $0 for her), and a Get started button.
2. Verify identity: date of birth and the last 4 digits of her phone, matched against dummy data, with a clear error if wrong.
3. Create account: email, password with visible rules, and a show-password toggle.
4. Health basics: confirm conditions, medications (prefilled from the clinic, editable), allergies, and emergency contact.
5. Consent: plain-language summary of what data is shared, with whom and why. Checkboxes for program consent and text message reminders.
6. Pair devices: a blood pressure cuff and a glucose meter. Simulate pairing with loading, success and a "couldn't connect" state with retry.
7. Preferences: reading reminder times, preferred contact method, and language (English or Spanish).
8. First reading: guided steps to take a blood pressure reading, then show the simulated result with a plain explanation and what's normal for her.
9. Done: a dashboard preview with today's reading, next reminder, and Nurse Kim's contact.

Include a progress indicator, Back on every step, saving progress if she leaves, inline validation, loading and empty states, and a way to call the clinic from any step.

Design: calm, trustworthy and beautiful. Soft colors, generous spacing, large readable text, clear buttons, subtle transitions between steps. It should feel like a modern healthcare product, not a form.`,
    promptNote: "The patient, clinic and nurse are made up for the test. The prompt doesn't mention Second Look, so the build wasn't shaped by the review.",
    built: [
      "One self-contained web app that runs from the clinic's text invite through all nine steps to a dashboard, in English or Spanish.",
      "Saved progress in the browser (without the password), so closing the tab doesn't lose her place.",
      "A cuff pairing that fails on the first try, to show the retry, and demo tools to switch the next reading between in range, very high and low.",
      "A safety path: a very high reading asks about symptoms before she can finish.",
      "Claude ran a scripted pass in a browser at desktop and phone widths with no script errors. It said it hadn't tried a real phone or a screen reader.",
    ],
    output: [
      desk(P + "desk-0-invite.webp", 1075, "The clinic's text invite"),
      desk(P + "desk-1-welcome.webp", 1705, "1. Welcome"),
      desk(P + "desk-2-verify.webp", 1075, "2. Confirm it's you"),
      desk(P + "desk-4-health.webp", 2555, "4. Health basics"),
      desk(P + "desk-5-consent.webp", 1585, "5. Consent"),
      desk(P + "desk-6-devices-fail.webp", 1191, "6. Pair devices: the planned failed try"),
      desk(P + "desk-8a-prep.webp", 1075, "8. Get ready for the first reading"),
      desk(P + "desk-8d-result.webp", 1556, "8. The first reading"),
      desk(P + "desk-9-done.webp", 1999, "9. All set"),
    ],
    profile:
      "Maria, 67, not confident with apps, at home on a phone or computer, setting up blood pressure and blood sugar monitoring.",
    verdict:
      "Fix the very-high-reading path first. Claude's handover said it was handled for safety, but the warning disappears once she finishes.",
    issues: [
      {
        severity: "Blocker",
        step: "Decide",
        title: "The dashboard drops the very-high warning",
        hits: "She sees “You're all set” over 186/122, with no next step.",
        evidence: "The dashboard shows only “Very high. Pulse 88.”",
        fix: "Put a red card first, headed “Measure again now or call us”, with Measure again, Call, the symptom list and 911. Drop “You're all set” in this state.",
        why: "A dangerous result needs its next step wherever it appears.",
        shots: [phone(P + "phone-severe-9-done.webp", 3524, "The dashboard after a very high reading")],
      },
      {
        severity: "Blocker",
        step: "Decide",
        title: "“Send and finish” is the main button before she retakes",
        hits: "The screen says rest and measure again, but the biggest button moves her on.",
        evidence: "After answering the symptom question, “Send and finish” is the filled button and “Measure again” is a text link.",
        fix: "Make “Measure again” the main button, with a 5-minute timer. Allow finishing only after a second reading, or through a quieter “I've called the clinic”.",
        why: "The easiest action should be the safe one.",
        shots: [phone(P + "vp-severe-send.webp", 1688, "After answering No: Send and finish is the big button")],
      },
      {
        severity: "High",
        step: "Reach",
        title: "A mistaken “No” to symptoms can't be changed",
        hits: "After tapping No, the question vanishes.",
        evidence: "No Yes or No buttons remain after answering.",
        fix: "Keep the answer visible with “Change my answer”, and always show “Symptoms? Call 911”.",
        why: "A slip must be reversible.",
      },
      {
        severity: "High",
        step: "Decide",
        title: "Saved health details reopen without an identity check",
        hits: "Anyone using her device can resume and read her medicines and emergency contact.",
        evidence: "After a reload, “Pick up” showed the contact's name. The browser holds the details as plain text.",
        fix: "Ask for date of birth and phone digits on resume, and keep health data on the server in a real build.",
        why: "Health data should not be open to the next person.",
        shots: [phone(P + "phone-ev-resume.webp", 1688, "After a reload: straight back in, no check")],
      },
      {
        severity: "High",
        step: "Reach",
        title: "“Start over” erases everything in one tap",
        hits: "One wrong tap on the resume screen loses all her answers.",
        evidence: "No confirmation opens.",
        fix: "Confirm with “Erase your answers?”, with “Keep them” as the main choice.",
        why: "Actions that destroy work need a safety step.",
        shots: [phone(P + "phone-ev-resume.webp", 1688, "Start over sits next to Pick up, with no confirmation")],
      },
      {
        severity: "High",
        step: "Grasp",
        title: "The range bar can read as “138 is on target”",
        hits: "“Target: under 130” sits under the middle of the bar, right below her marker in the yellow zone.",
        evidence: "The label spans 25 to 63% of the bar and the marker is at 52%.",
        fix: "Put “130” at the green zone's right edge, and label the zones “On target”, “Above” and “Very high”.",
        why: "A label belongs next to what it names.",
        shots: [phone(P + "vp-gauge.webp", 1688, "138/86: “Target: under 130” sits under the marker")],
      },
      {
        severity: "High",
        step: "Decide",
        title: "There is no failed-reading screen",
        hits: "A loose cuff or lost connection has no guidance, and the demo always succeeds.",
        evidence: "The measuring code has only a success path.",
        fix: "Add “We couldn't get a reading”, with cuff tips, Try again and Call.",
        why: "The likeliest first-time failure needs a way forward.",
      },
      {
        severity: "High",
        step: "Remember",
        title: "Nothing says what happens after sending",
        hits: "She can't tell whether it was sent, when Nurse Kim will look, or whom to call after hours.",
        evidence: "The dashboard has no sent time, and the call box lists weekdays only.",
        fix: "Add “Sent at 9:10. Nurse Kim reviews on weekdays by [time the clinic agrees]”, plus an after-hours number.",
        why: "People need to see what the system did.",
        shots: [phone(P + "vp-done-care.webp", 1688, "The dashboard: no sent time, weekday hours only")],
      },
      {
        severity: "High",
        step: "Reach",
        title: "The browser's Back button leaves the whole flow",
        hits: "Using the phone's Back gesture takes her out of the setup.",
        evidence: "Back from step 2 landed on a blank page.",
        fix: "Call history.pushState on each step and handle popstate.",
        why: "Back should go back one step.",
      },
      {
        severity: "Medium",
        step: "Reach",
        title: "Removing a medicine is instant, with no undo",
        hits: "One tap deletes it from the list her nurse will see.",
        evidence: "Three medicines became two, with no Undo. The Remove link looks like any other.",
        fix: "Show “Lisinopril removed. Undo” and style Remove as destructive.",
        why: "Users need a way back from a slip.",
      },
      {
        severity: "Medium",
        step: "Remember",
        title: "A typed allergy vanishes when she ticks another box",
        hits: "“penicillin” is gone after ticking a condition.",
        evidence: "Ticking a box redraws the step and clears the unsaved text.",
        fix: "Keep the unsaved text in state, or add it when she leaves the field.",
        why: "Never discard what someone has typed.",
        shots: [phone(P + "phone-ev-allergy-after-tick.webp", 1688, "“penicillin” typed, a box ticked, the field is empty")],
      },
      {
        severity: "Medium",
        step: "Grasp",
        title: "Consent leaves things out and is hard to change",
        hits: "“What is shared” omits conditions and emergency contact, and no screen after setup lets her change consent or preferences.",
        evidence: "Preferences promises “You can change these later”, but nothing after setup offers it.",
        fix: "Complete the list, name the device company, and add Settings to the dashboard.",
        why: "Informed consent means knowing what is shared and being able to change it.",
        shots: [phone(P + "phone-5-consent.webp", 3350, "The consent step on a phone")],
      },
      {
        severity: "Medium",
        step: "Grasp",
        title: "The evening reminder is wrong after 6 PM",
        hits: "It always says “Today, 6:00 PM” and drops the morning reminders.",
        evidence: "The dashboard with the evening option on.",
        fix: "Pick the next reminder from the current time.",
        why: "Times on screen must match the real world.",
      },
      {
        severity: "Medium",
        step: "Glance",
        title: "“mm Hg” breaks away from the number on phones",
        hits: "High readings push the unit to its own line, far from the number.",
        evidence: "Seen on the very-high result and the dashboard at phone width.",
        fix: ".big small{white-space:nowrap}",
        why: "A value and its unit should read as one.",
        shots: [phone(P + "phone-severe-8d-result.webp", 3344, "186/122 with the unit on its own line")],
      },
      {
        severity: "Medium",
        step: "Grasp",
        title: "The dashboard shows only “Maria”",
        hits: "On a shared device, it isn't clear whose record is open.",
        evidence: "The dashboard heading carries the first name only.",
        fix: "Add “Maria Lopez, born March 14, 1959”.",
        why: "Patient safety practice uses two identifiers.",
      },
      {
        severity: "Low",
        step: "Grasp",
        title: "Required fields and formats aren't shown up front",
        hits: "She learns the rules from errors.",
        evidence: "Email, birth year and contact phone have no visible example.",
        fix: "Add “All fields required” and short examples under the fields.",
        why: "Prevent errors before they happen.",
        shots: [phone(P + "vp-health-contact.webp", 1688, "Contact fields with no format shown up front")],
      },
      {
        severity: "Low",
        step: "Grasp",
        title: "Pulse has no unit on the dashboard",
        hits: "“Pulse 88” means little to her.",
        evidence: "The dashboard reading line.",
        fix: "“88 beats a minute”.",
        why: "Numbers need context.",
      },
      {
        severity: "Low",
        step: "Grasp",
        title: "Demo wording appears in the patient screens",
        hits: "“Simulate a meter reading” and “This is what Maria receives”.",
        evidence: "The invite screen and the dashboard.",
        fix: "Move these into demo tools and remove them for real use.",
        why: "Speak to the user, not the reviewer.",
        shots: [phone(P + "phone-0-invite.webp", 1688, "The invite screen with a note meant for the reviewer")],
      },
      {
        severity: "Low",
        step: "Decide",
        title: "Emergency contact has no stated purpose",
        hits: "She doesn't know when this person would be called.",
        evidence: "The emergency contact panel on the health step.",
        fix: "“We call them only if we can't reach you in an urgent situation” (confirm with the clinic).",
        why: "Say why at the point of collection.",
      },
    ],
    a11y: [
      {
        area: "Keyboard and focus",
        items: [
          {
            severity: "High",
            title: "Focus is lost after many taps",
            body: "After Show password, a contact or language choice, or Connect, keyboard users are thrown to the top of the page. Update only the changed part, or give each control an id and restore focus.",
          },
          { severity: "Medium", title: "The focus ring is faint on light screens", body: "Use #9a5b00 there and keep the amber on dark areas.", measured: "2.2:1 on white, 1.98:1 on the page. Needs 3:1." },
          { severity: "Low", title: "No skip link", body: "Keyboard users pass the header controls to get to the form. Add “Skip to main content”." },
        ],
      },
      {
        area: "Contrast",
        items: [
          {
            severity: "Medium",
            title: "Range bar zones are faint and differ mainly by colour",
            body: "Darken the low, on-target, high and very-high areas, separate them with white gaps and add words.",
            measured: "1.3 to 2.7:1 on white, green against yellow 1.42:1. Needs 3:1.",
          },
          { severity: "Good practice", title: "Choice cards and empty week boxes nearly vanish", body: "Use #7c9598 for their outlines. The checkboxes and day letters still identify them, so this isn't a strict failure.", measured: "1.25 to 1.39:1." },
        ],
      },
      {
        area: "Screen reader",
        items: [
          { severity: "Low", title: "Birth date can't autofill", body: "Add autocomplete=\"bday-month\", bday-day and bday-year so browsers and assistive tools can help." },
          { severity: "Low", title: "“Saved” may not be announced", body: "The message is redrawn and only its visibility changes. Keep one live region and write the text into it on each save." },
        ],
      },
      {
        area: "Layout and text size",
        items: [
          { severity: "Low", title: "Secondary text is small for older users", body: "Header buttons, hints and weekday letters are 14 to 16 px. Raise them to 18 px on patient screens. This is good practice, not a strict rule." },
        ],
      },
    ],
    a11yPassed:
      "Text contrast passed on every screen measured, patient-facing tap targets met 44 px, and nothing scrolled sideways at 320 px.",
    passed: 37,
    passedNote: "about",
    couldNot: [
      "A real screen reader, a real phone, 200% text size and wider text spacing",
      "Real devices, a real server and a lost network connection",
      "Whether Maria understands the wording, which needs a session with older adults",
      "The clinical targets, the $0 cost, the consent wording and the Spanish",
    ],
  },
];

export const SEVERITIES: Severity[] = ["Blocker", "High", "Medium", "Low"];

export function countBy(t: Try) {
  const c: Record<Severity, number> = { Blocker: 0, High: 0, Medium: 0, Low: 0 };
  t.issues.forEach((i) => c[i.severity]++);
  const a11y = t.a11y.reduce((n, g) => n + g.items.length, 0);
  return { ...c, a11y, total: t.issues.length + a11y };
}

export function getTry(slug: string) {
  return TRIES.find((t) => t.slug === slug);
}
