Fall 2026 Final Artifact and Paper 

## Overview

The MERQ Proxy Edition is a single-page web questionnaire. It asks the environmental and lifestyle questions of the Mini Environmental Risk Questionnaire (MERQ) but asks no sex, gender or race questions. In their place it asks about the exposures, histories and conditions those categories usually stand in for. It is the artifact for the final project in a course on data and the body, and a paper goes with it.

**The argument it makes.** Sex and race work as research infrastructure: defaults that are built in, rarely questioned, and hard to remove. Deleting them does not make an instrument neutral, because the default just goes underground. A "neutral" avatar still reads as male. So this instrument does not just delete them. It *unpacks* them into named proxies (occupational exposure, where you lived, water and food access) that are visible, can be questioned and can be revised. Krieger (2012, p. 660) gives the grounding: markers of structural determinants "should be expected to vary by time and place," and health is better read as "embodied phenotypes."

**The honest caveat.** Proxies are infrastructure too, and some can rebuild the category they replace (zip code is a well-known proxy for race). That argument lives in the paper and the analysis, not in the app. Participants only ever see their own answers.

**Lineage.** This continues earlier design work: Lotus Guardian (gamified chronic pain, sexed avatars), Sano (an untargeted tracker used mostly by women), PD Screen (a video-based evidence repository) and the original MERQ. The paper covers those as case studies. This PRD covers only the questionnaire app.

## Decisions and trade-offs


| Decision                                              | What we chose (or the options)                                                                                                                                              | Trade-off                                                                                                                                                                                                                                                  | Status  |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| Whether to ask about race                             | An optional self-identified question at the end, used as a background metric<br>-> opt for parental origin: <br>Where were your parents born? <br>                          | Likely have missing data leading to gaps in the analysis if this is something we want to analyze statistically, closed categories are difficult to regionalize for international use and parental origin will not capture participant's actual birth place | decided |
| Primary lens for the analysis                         | Place (Tables 4 to 6)                                                                                                                                                       | Place fits the argument better, but it is also a proxy and can rebuild race and class - use place                                                                                                                                                          | decided |
| How the survey is presented                           | two alternatives for A/B testing: A: card deck by topic. B: life timeline by life stage.                                                                                    | A is simplest to build. and B fits the life-course tables.                                                                                                                                                                                                 | decided |
| About page                                            | Keep a short optional note linking to the paper                                                                                                                             | Keeping it gives curious readers context. Cutting it keeps the app purely about the participant's own answers.                                                                                                                                             | decoded |
| Collecting responses                                  | Keep answers on the device                                                                                                                                                  | Keep as a proof of concept, responses will not be saved or used for analysis                                                                                                                                                                               | decided |
| Unpack the categories rather than delete them         | Ask about the exposures sex and race usually stand in for                                                                                                                   | Proxies are infrastructure too. Some, like place, can rebuild the category they replace.                                                                                                                                                                   | Decided |
| Stay close to the original MERQ                       | Cut body history (hormones, surgery, pregnancy), caregiving, contact sports and the access-and-discrimination module. Kept head injury (D6) and added adult residence (A2). | No sex proxies remain, and access to care isn't measured. Confirm D6 and A2.                                                                                                                                                                               | Decided |
| Add a Food and water module, with closed answer lists | Water-source and area-type lists instead of exact locations                                                                                                                 | More private and works across countries, but categories are coarse and self-rated                                                                                                                                                                          | Decided |
| Military service as its own work question             | Contact sports dropped                                                                                                                                                      | Portable across countries, but fewer routes to head injury are captured                                                                                                                                                                                    | Decided |
| Alcohol and vaping replace dairy                      | D4 and D5 in Habits and health                                                                                                                                              | Vaping has little PD evidence yet, so D5 is exploratory                                                                                                                                                                                                    | Decided |
| Tags are internal only                                | Core, gender, race and ancestry tags used for analysis and the paper                                                                                                        | The app can't make the argument on its own, so the paper must carry it                                                                                                                                                                                     | Decided |
| The end screen shows only the participant's answers   | No tags, counts or "you weren't asked" framing                                                                                                                              | Respectful and neutral, but the point about infrastructure is invisible to participants                                                                                                                                                                    | Decided |
| "Prefer not to say" is a visible answer               | Its own stored value, separate from a skip, analyzed with the other answers                                                                                                 | One more option on every card                                                                                                                                                                                                                              | Decided |

## Goals and non-goals

The app succeeds if a classmate can finish it in under 8 minutes, enjoy it, and see their own answers reflected back, plainly.

**Goals**

1. A complete, working questionnaire with no sex, gender or race items anywhere.
2. Every proxy item is traceable: each one is tagged with the category it stands in for, and that tag is used in the analysis and the paper, never shown to participants.
3. It feels light: one question per card, playful micro-interactions, plain language, visible progress.
4. It ends with a plain summary of the participant's own answers, with no tags, counts or interpretation.
5. It runs as one shareable HTML link with no backend and no account.

**Non-goals**

- Not a validated research instrument, and no risk score or diagnosis. The app must never say "your PD risk is X."
- No data collection by default. Answers stay in the browser (see Technical spec).
- No claim that proxies beat categories. The claim is that proxies are *visible* infrastructure.
- Not a replica of the original MERQ's wording. Items are adapted, and the mapping lives in the crosswalk.

**Success criteria**

| Measure                                                 | Target         |
| ------------------------------------------------------- | -------------- |
| Median completion time                                  | 5 to 8 minutes |
| Items per session                                       | 20 to 26       |
| Sex, gender or race questions                           | All optional   |
| Tags, counts or interpretive text shown to participants | None           |
| Works on a phone (375 px wide) and a laptop             | Yes            |
| Accessible: keyboard-only completion, WCAG AA contrast  | Yes            |

## Users and context

The main audience is the instructor and classmates opening a link alongside the paper. The imagined audience is any adult, with or without Parkinson's, which is the broadening the project argues for.

| User | Context | What they need |
| --- | --- | --- |
| Instructor or grader | Laptop, reading the paper, clicks the link | Gets the argument in one pass; finds the crosswalk in the paper |
| Classmate or demo participant | Phone, a few minutes, curious | Fun and quick; doesn't feel like a clinical intake form |
| Imagined general participant | Any adult, any body | Never asked to sort themselves into a sex or race box; can skip anything |
| Researcher (speculative) | Considering the instrument | Sees each removed variable, what replaced it, and what's lost |

The language assumes no diagnosis. The original MERQ is for people with PD. This edition speaks to everyone ("Have you ever…"), and diagnosis status is one optional question near the end.

## Experience principles

It should feel like a thoughtful personality quiz: light, curious and respectful from start to finish.

1. **One question per card.** Big type, one decision at a time. Selecting an answer only selects it; the participant confirms with Next. Nothing advances on its own.
2. **Ask about a life, not a body type.** Phrase items as stories about places, jobs and habits ("Where did you grow up?"), never as classification ("What are you?").
3. **Every question can be skipped.** Each card has a visible "Skip" and a "Prefer not to say." Neither is ever penalized.
4. **Small delights.** A short line of context on each section intro card, soft transitions, a progress bar shaped like a path or a growing plant, and a confetti-free celebration at the end (calm, not childish).
5. **No body diagram.** There's no avatar or silhouette anywhere. Instead keep warm nature graphics to convey peaceful and environmental incentive. This is deliberate and links to the Lotus Guardian finding: any default body gets gendered.
6. **The end is a mirror.** The last screen shows what the participant shared, as they answered it, and nothing more. No tags, counts or commentary about sex or race.
7. **Calm, not clinical.** Warm neutrals, no hospital blue, no red warnings, and no risk language.

## Questionnaire content

The bank has 23 items in four modules, a short optional close and two optional questions at the end. It now stays closer to the original MERQ. Each item carries one or more tags: **core** (a known PD environmental factor kept from the MERQ's domains), **sex** (stands in for sex; no items carry it now), gender (stands in for gendered social roles), ancestry (stands in for inherited risk) and **race** (stands in for race or ethnicity). Tags are never shown to participants. They exist only for the analysis and the paper.

### Crosswalk: what was removed and what replaced it

| Removed variable | What it usually stands in for | Replacement items | What's lost or newly at risk |
| --- | --- | --- | --- |
| Sex (assigned) | Hormone exposure, reproductive history, body size | None in the questionnaire. Optionally asked directly at the end (G2), for analysis only. | Body-history proxies were cut to stay close to the MERQ, so sex differences can only be tested if G2 is asked. |
| Gender (social) | Gendered work, military service, smoking and drinking norms, routes to head injury | B1 to B5, D1, D4, D6 | Comparability with decades of sex-stratified PD literature |
| Race or ethnicity | Where you lived, water and food access, industrial siting, kind of work | A1 to A4, B4, C1 to C5, D1 | Access-to-care and discrimination items were cut. Geography can rebuild race (proxy discrimination). Without a race question, there's no way to check whose communities were reached. |
| Ancestry (often merged with race) | Inherited risk variants | F2 (family history) | Ancestry-linked genetic variants aren't captured. Family history is a weak stand-in. |

### Item bank

| ID                                                                        | Question (card text)                                                                                           | Answer type                                                                                                                                                                       | "Why we ask" line                                                                                          | Tags               |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------ |
| **A · Places**                                                            |                                                                                                                |                                                                                                                                                                                   |                                                                                                            |                    |
| A1                                                                        | Where did you spend most of your childhood?                                                                    | Single: city or large metropolitan area, suburb, large town, small town, village, rural, mostly uninhabited area, other, not sure                                                 | Places carry exposures, so where you grew up matters.                                                      | core, race         |
| A2                                                                        | Where have you lived longest as an adult?                                                                      | Single: same list as A1                                                                                                                                                           | Exposures add up over decades.                                                                             | core, race         |
| A3                                                                        | Have you ever lived within about a mile of any of these?                                                       | Multi: farm fields, factory or plant, major highway, golf course, landfill, none of the above, not sure                                                                                                  | What's nearby is rarely chosen, and siting isn't random.                                                   | core, race         |
| A4 | Over your lifetime, did you have access to open, natural areas? (Help line: for example, parks, nature preserves or other recreational areas: places that would appear green if you looked at them on a map. Shown with a simple green-map graphic.) | Multi: yes, growing up; yes, as an adult; yes, where I live now; no, not at any point; not sure | Your environment is about more than chemicals. | race |
| **B · Work**                                                              |                                                                                                                |                                                                                                                                                                                   |                                                                                                            |                    |
| B1 | Have you ever had a job where you used pesticides, herbicides, fungicides or fumigants? (Help line: Pesticides are chemicals used to kill weeds, fungi or mold, or other pests.) | Single: yes, no, not sure, prefer not to answer | Exposure to pesticides at work has been linked to a higher risk of diseases that affect the brain and movement, including Parkinson's disease and ALS. Source: Gunnarsson & Bodin, 2019 (linked to PubMed) | core, gender |
| B2                                                                        | Have you worked with solvents, degreasers, paint thinners or dry-cleaning chemicals?                           | Single: yes, no, not sure, prefer not to answer                                                                                                                                   | Many solvents can affect the brain and nerves, and some, such as trichloroethylene (TCE), have been linked to a higher risk of Parkinson's disease. Source: Goldman et al., 2012 (linked to PubMed) | core, gender       |
| B3                                                                        | Have you worked with metals: welding, mining, smelting, batteries?                                             | Single: yes, no, not sure, prefer not to answer                                                                                                                                   | Some metals, such as lead, have been linked to a higher risk of diseases that affect the brain and movement, including ALS and Parkinson's disease. Other metals have shown no clear link. Source: Gunnarsson & Bodin, 2019 (linked to PubMed) | core, gender       |
| B4                                                                        | What kind of work have you done longest?                                                                       | Single: mostly physical or outdoor, care or service, office or desk, at home or unpaid, mix                                                                                       | (none: no "Why we ask" shown) | gender, race       |
| B5                                                                        | Have you ever served in the military?                                                                          | Single: yes, no, not sure, prefer not to answer                                                                                                                                   | Military service can bring exposures such as pesticides, exhaust, metals, contaminated water and head injuries, which have been linked to brain and movement conditions like ALS and Parkinson's disease. Source: McKay et al., 2021; Goldman et al., 2023 (linked to PubMed) | core, gender       |
| **C · Food and water**                                                    |                                                                                                                |                                                                                                                                                                                   |                                                                                                            |                    |
| C1                                                                        | Growing up, where did your drinking water mostly come from?                                                    | Single: municipal water supply, community well, private well, bottled water, rainwater or cistern, river, lake or pond (not municipal), spring water (unbottled), other, not sure | Well and surface water can carry farm chemicals.                                                           | core, race         |
| C2                                                                        | Where does your drinking water mostly come from today?                                                         | Single: same list as C1                                                                                                                                                           | Your water source can change over a lifetime.                                                              | core, race         |
| C3                                                                        | Have you ever been told your home's water was unsafe to drink, such as a boil notice or contamination warning? | Single: yes, no, not sure, prefer not to answer                                                                                                                                   | Safe water has never been evenly shared.                                                                   | core, race         |
| C4                                                                        | How easy is it to buy fresh fruit and vegetables near where you live?                                          | 5-point slider: very hard to very easy                                                                                                                                            | Food access depends a lot on place.                                                                        | race               |
| C5                                                                        | In the last 12 months, how often did you worry your food would run out before you had money to buy more?       | Single: often, sometimes, rarely, never                                                                                                                                           | Adapted from the Hunger Vital Sign screener.                                                               | race               |
| C6                                                                        | On a typical day, how many servings of fruit and vegetables do you eat?                                        | Stepper: 0 to 5+                                                                                                                                                                  | Plant-rich diets have been linked to lower PD risk.                                                        | core               |
| C7                                                                        | In a typical week, how often do you purchase organic food  (e.g, produce, prepared food, or other products)    | Single: Often, sometimes, rarely, never                                                                                                                                           | Foods not sprayed with pesticides may be neuroprotective                                                   |                    |
| **D · Habits and health**                                                 |                                                                                                                |                                                                                                                                                                                   |                                                                                                            |                    |
| D1                                                                        | Have you ever smoked regularly?                                                                                | Single: never, used to, currently                                                                                                                                                 | Oddly, smoking is linked to lower PD risk. Who smokes has been shaped by marketing.                        | core, gender, race |
| D2                                                                        | On a typical day, how many cups of coffee or caffeinated tea do you drink?                                     | Stepper: 0 to 6+ (cup icons fill as you tap)                                                                                                                                      | Caffeine is one of the more consistent protective associations.                                            | core               |
| D3                                                                        | In a typical week, how often do you exercise enough to break a sweat?                                          | Single: rarely, 1 to 2 days, 3 to 4 days, 5+ days                                                                                                                                 | Exercise is linked to lower risk and better outcomes.                                                      | core               |
| D4                                                                        | In a typical week, how many alcoholic drinks do you have?                                                      | Stepper: 0, 1 to 3, 4 to 7, 8 to 14, 15+ (glass icons fill as you tap)                                                                                                            | The link between alcohol and PD is still debated, and drinking norms differ a lot between groups.          | core, gender       |
| D5                                                                        | Have you ever used e-cigarettes or vapes?                                                                      | Single: never, tried it, used to regularly, currently                                                                                                                             | Nicotine may be part of why smoking is linked to lower PD risk. Vaping is new, so this one is exploratory. | core               |
| D6                                                                        | Have you ever had a head injury that knocked you out or caused a concussion?                                   | Single: never, once, more than once, not sure                                                                                                                                     | Head injury is a known PD risk factor.                                                                     | core, gender       |
| **F · Optional close**                                                    |                                                                                                                |                                                                                                                                                                                   |                                                                                                            |                    |
| F1                                                                        | Have you ever been diagnosed with any of the following neurological conditions? (List from mMERQ-PD v2.2.) | Multi: Parkinson's disease (PD), REM sleep behavior disorder (RBD), dementia with Lewy bodies (DLB), multiple system atrophy (MSA), progressive supranuclear palsy (PSP), corticobasal syndrome (CBS) or degeneration (CBD), essential tremor, Alzheimer's disease, other neurological condition (please specify), none of the above, not sure, prefer not to answer | Optional. Everyone's answers are useful.                                                                   | (none)             |
| F2                                                                        | Has a parent, sibling or child been diagnosed with any of the following neurological conditions? (Same list as F1, from mMERQ-PD v2.2; no age follow-ups.) | Multi: Parkinson's disease (PD), REM sleep behavior disorder (RBD), dementia with Lewy bodies (DLB), multiple system atrophy (MSA), progressive supranuclear palsy (PSP), corticobasal syndrome (CBS) or degeneration (CBD), essential tremor, Alzheimer's disease, other neurological condition (please specify), none of the above, not sure, prefer not to answer | Family history is part of the picture.                                                                     | core, ancestry     |
| **G · At the end (optional - may decide on only using one or the other)** |                                                                                                                |                                                                                                                                                                                   |                                                                                                            |                    |
| G1                                                                        | How would you describe your gender?                                                                            | Single plus free text: woman, man, nonbinary, other (free text), not sure, prefer not to answer                                                                                   | Used only to broadly group the analysis, but not for validating gendered assumptions                       | (category)         |
| G2                                                                        | What sex were you assigned at birth?                                                                           | Single: female, male, intersex, prefer not to answer                                                                                                                              | Optional response, can test whether there are sex differences related to PD risk                           | (category)         |

"Why we ask" lines were removed from the question cards (December 2026): per-question reasons read as noise and some sounded causal. The broad context now lives only in the section intro lines. The drafted lines and their PubMed sources stay in the question bank for the record, not shown to participants.

### Follow-up questions (branching)

Modeled on the mMERQ's branching: when a participant endorses an exposure, follow-up questions ask when it started and how long it lasted. They appear on the same page as the question they follow, as cards that branch off below the answers (a sage line with a node into each card), so participants see the context and the connection, and the questionnaire doesn't feel longer. All of a question's follow-ups appear together on that page. Follow-up answers are optional pills; any left blank are recorded as skipped when the participant presses Next. (For comparison, `?followups=separate` shows each follow-up on its own card instead.) For A3, each place the participant selects gets its own timing card (in the order listed), so every timing answer is tied to one specific source: a requirement for linking exposures to place in epidemiological and GIS analysis. Each follow-up belongs to its parent, inherits the parent's tags, and is skipped entirely if the parent is answered otherwise, skipped or marked Prefer not to say. Unasked follow-ups are stored as `not_asked` in the export and don't appear on the end screen.

| ID | Shown when | Question (card text) | Answer type |
| --- | --- | --- | --- |
| A3_farm_when | A3 includes farm fields | When did you live within about a mile of farm fields? | Multi: growing up, as an adult, where I live now, not sure |
| A3_factory_when | A3 includes factory or plant | When did you live within about a mile of a factory or plant? | Multi: growing up, as an adult, where I live now, not sure |
| A3_highway_when | A3 includes major highway | When did you live within about a mile of a major highway? | Multi: growing up, as an adult, where I live now, not sure |
| A3_golf_when | A3 includes golf course | When did you live within about a mile of a golf course? | Multi: growing up, as an adult, where I live now, not sure |
| A3_landfill_when | A3 includes landfill | When did you live within about a mile of a landfill? | Multi: growing up, as an adult, where I live now, not sure |
| B1_start / B1_years | B1 = yes | How old were you when you first had a job that used pesticides, herbicides, fungicides or fumigants? / Altogether, about how many years did you do that kind of work? | Age band / years band |
| B2_start / B2_years | B2 = yes | How old were you when you first worked with solvents, degreasers, paint thinners or dry-cleaning chemicals? / Altogether, about how many years did you work with them? | Age band / years band |
| B3_start / B3_years | B3 = yes | How old were you when you first worked with metals? / Altogether, about how many years did you work with metals? | Age band / years band |
| B5_start / B5_years | B5 = yes | How old were you when you began military service? / Altogether, about how many years did you serve? | Age band / years band |
| C3_when | C3 = yes | When were you told your home's water was unsafe? | Multi: growing up, as an adult, where I live now, not sure |
| D1_start / D1_years | D1 = used to or currently | How old were you when you started smoking regularly? / Altogether, about how many years have you smoked regularly? | Age band / years band |
| D5_start / D5_years | D5 = used to regularly or currently | How old were you when you started vaping regularly? / Altogether, about how many years have you vaped regularly? | Age band / years band |
| D6_age | D6 = once or more than once | How old were you when you had your first head injury that knocked you out or caused a concussion? | Age band |
| F1_<condition>_age | F1 includes that condition (one card per condition selected) | How old were you when you were diagnosed with [condition]? | Age band |

Age bands: under 15, 15 to 17, 18 to 24, 25 to 34, 35 to 44, 45 to 54, 55 to 64, 65 or older, not sure. Years bands: less than 1, 1 to 4, 5 to 9, 10 to 19, 20 or more, not sure. Every follow-up also has Prefer not to say and Skip.

Also asked, on the first card: **birth decade** (1940s to 2000s). Age isn't one of the removed categories and is a strong PD factor. The project could later revisit age as infrastructure (see Cozza's "Hacking age").

## User flow and screens

The flow is a straight line through seven screens. The only branches are Skip, Back, and jumping from the welcome screen straight to the About page.

1. **Welcome.** Title: "A questionnaire about your life." One sentence of framing, an estimated time (about 6 minutes), a note that answers stay on this device, and two buttons: "Begin" and "Start later" (jumps to screen 7).
2. **Warm-up.** Birth decade on a horizontal chip row. This teaches the card pattern with an easy question.
3. **Module intro cards (x4).** Before each module there's one breather card with a module name, an icon and a one-line reason ("Places hold exposures we never chose"). They wait for the participant to press Continue.
4. **Question cards (23).** Follow-ups branch below their question on the same card (up to 28 in total, including 9 age-at-diagnosis cards). One question, its answer control, Skip and Back. Progress shows as a path with four stops, one per module.
5. **Almost done.** "A couple of last, optional questions…" Here the F1 and F2 optional items sit as a pair.
6. **Your answers.** The heading reads: "Thank you. Here's what you shared." Below it are the participant's answers grouped by module, shown exactly as given, including "Prefer not to say." No tags, counts or commentary. Buttons: Done and Download my answers.
7. **About this project.** Optional, reached from the welcome and end screens: a short, plain-language note about the project with a link to the paper. It doesn't show the tags or the crosswalk, which live in the paper.

| Screen | Key components | Exit |
| --- | --- | --- |
| Welcome | Hero text, privacy note, 2 buttons | Begin, or open About |
| Warm-up | Chip row | Pick, then Next |
| Module intro | Icon, title, one line | Continue (or Back) |
| Question card | Prompt, control, Skip, Back, progress path | Answer, Skip or Back |
| Almost done | Two optional items | Continue |
| Your answers | Answers grouped by module, as given | "Done or Download my answers" |
| About | Short note, link to the paper | Back |

## Visual and interaction design

The look is warm, editorial and slightly playful: a well-designed paper zine, not a hospital portal.

| Element    | Spec                                                                                                                                                                                         |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Palette    | Warm off-white background (#F7F3EC), ink text (#1F1D1A), one sage accent (#6E8B74), one clay accent (#C97B5A) for selections. No blue or pink, so color never infer gender-based assumptions |
| Type       | Headings in a serif with character (e.g. Fraunces), body in a clean sans (e.g. Inter). Question text at 28 to 32 px on desktop, 22 to 24 px on mobile.                                       |
| Cards      | Centered, max width 560 px, radius 20 px, soft 1 px border, no heavy shadow                                                                                                                  |
| Motion     | Cards slide and fade (about 250 ms, ease-out). Selections get a small 1.05 scale bounce. Coffee cups and steppers fill one by one. Respect `prefers-reduced-motion`.                         |
| Progress   | A thin path with 4 dots, one per module. The current dot pulses gently and finished dots fill sage.                                                                                          |
| Icons      | Simple line icons per module: house (Places), wrench (Work), water drop (Food and water), cup (Habits and health). No human figures.                                                         |
| End screen | Answer groups fade in one after another.                                                                                                                                                     |

**Interaction rules**

- No auto-advance anywhere. Every answer type is select, then "Next": participants see their choice before moving on. Module intro cards wait for "Continue."
- Keyboard: number keys pick options, Enter goes Next, Backspace goes Back, and S skips.
- Every control has at least a 44 px tap target, and all text meets WCAG AA contrast.
- Never show the words "sex," "gender" or "race" anywhere except the optional G1 and G2 questions, including in alt text, aria labels and the page title.

## Technical spec for Claude Code

Build a static, client-only single-page app that deploys to one public URL. There's no backend, no login and no analytics.

| Decision | Choice | Why |
| --- | --- | --- |
| Stack | Vite + React + TypeScript + Tailwind CSS | Fast to vibe-code, and easy to restyle |
| Animation | Framer Motion | Card transitions and the end-screen fade |
| Output | `vite build` with `vite-plugin-singlefile`, so there's one self-contained `index.html` | Works as a link and as a file attached to the submission |
| Hosting | GitHub Pages or Netlify drop | Free, one URL |
| Content | All items in `src/data/questions.json`; crosswalk in `src/data/crosswalk.json` | Edit wording without touching components |
| State | React state. Optional `localStorage` resume, wrapped in try/catch | No data leaves the device |
| Export | "Download my answers" writes a JSON blob client-side | Lets demo participants keep or share their own data |

**Question schema**

```json
{
  "id": "B1",
  "module": "work",
  "prompt": "Have you ever had a job where you used pesticides, herbicides, fungicides or fumigants?",
  "type": "single",
  "options": [
    {"value": "yes", "label": "Yes"},
    {"value": "no", "label": "No"},
    {"value": "unsure", "label": "Not sure"}
  ],
  "why": "Adapted from the MERQ. Pesticides are among the best-studied PD exposures.",
  "tags": ["core", "gender"],
  "standsInFor": "Gendered occupations: farm and pesticide work has been mostly done by men",
  "optional": false
}
```

- `type` is one of `single`, `multi`, `slider5`, `stepper`, `chips` or `singleWithOther`.
- `standsInFor` is a one-line note for the analysis and the paper. It is never shown to participants.
- Every card shows "Prefer not to say" as a visible answer button, stored as its own value (declined) and analyzed alongside the other answers. Skip is a separate action, stored as skipped. Neither is added as hidden text.

**Components:** `Welcome`, `ModuleIntro`, `QuestionCard` (which renders a control by `type`), `ProgressPath`, `AlmostDone`, `Summary` (with `AnswerGroup` and `AnswerRow`), `About` and `Footer`.

**End-screen logic:** group the answered items by module and show each one's short label and the answer exactly as given, including "Prefer not to say." Show no tags, counts or `standsInFor` text. Skipped items are left out, and a "See all 23 answers" link opens the full list.

## Acceptance criteria, open questions and build prompt

The build is done when every box below is ticked on both a phone and a laptop.

**Acceptance criteria**

- [ ] All 23 items plus birth decade and the optional G1 and G2 render from `questions.json`, in module order
- [ ] No occurrence of "sex," "gender" or "race" in the DOM outside the optional G1 and G2 questions
- [ ] Every item can be skipped, and Back keeps earlier answers
- [ ] The end screen lists every answered item as given, including Prefer not to say, with no tags or counts
- [ ] Prefer not to say is a visible button on every card, stored as declined, separate from skipped
- [ ] "Just show me the idea" jumps from Welcome to the About page
- [ ] Keyboard-only completion works, and `prefers-reduced-motion` turns off the slides
- [ ] One `index.html` builds and opens from a file and from a hosted URL
- [ ] No network requests after load, apart from fonts (or fonts are self-hosted)

**Open questions**

- [ ] Reconcile item wording with the original MERQ (MERQ-PD-B) items: which to keep verbatim and which to adapt? 
- [ ] Collect responses for the paper's demo, or keep it purely local? Keep purely local as a proof of concept
- [ ] Figma as well? Yes - let's build on figma too for a mobile prototype 
- [ ] Should the About page exist at all, or should the paper carry the whole argument? About page should be a short summary as a warm user-friendly introduction: 
	- [ ] `This questionnaire asks about various aspects of your life, including your background and health history, daily habits, where you have lived, the work you have done, and other life experiences. All responses that you provide will help broaden our understanding of brain health and prevention.`
	- [ ] `All responses are optional and will not be linked to your personal identity`
	- [ ] `Your data will remain de-identified and may be used in [insert correct descriptor] modeling to gain broader insights of individuals with similar responses as yours`

**Prompt to paste into Claude Code**

```markdown
Build the app described in the attached PRD ("PRD: MERQ Proxy Edition").

1. Scaffold Vite + React + TypeScript + Tailwind + Framer Motion, with vite-plugin-singlefile.
2. Create src/data/questions.json from the Item bank table (all 23 items + birth decade + G1 and G2), following the Question schema exactly. Write a standsInFor line for each item.
3. Keep tags and standsInFor in questions.json for the data export only. Never render them.
4. Build the screens in the User flow section, in order, using the Visual and interaction design specs (palette, type, motion, progress path, no human figures).
5. Implement the end-screen summary (answers only, no tags or counts).
6. Check every Acceptance criteria item, including a DOM search for the banned words outside G1 and G2.
7. Run `npm run build`, confirm dist/index.html opens standalone, and add a GitHub Pages deploy workflow.
Ask me before changing any question wording.
```

## Analysis framework (skeleton tables)

The analysis asks one question: how much of the difference in PD between groups can the proxy questions explain? These tables are empty shells, set up before any data comes in, so the analysis can't drift toward whatever turns up. A class demo won't have enough PD cases to fill Table 3 meaningfully, so present the tables as the framework the instrument is built for.

### The grouping question: who goes in the columns?

The categories never drive the questionnaire. They come back only as optional questions at the end of the questionnaire, used to group the tables and check who was reached, never to explain anyone's health. That's the split between explanation and accountability.

| Option | Asked at the end | What it allows | What it costs |
| --- | --- | --- | --- |
| Gender identity only | G1 | Respects self-identification and lines up with the gender proxies | Can't be compared with PD literature, which reports by sex. Table 3 becomes a gender gap, not a sex gap. |
| Two-step: gender identity plus sex assigned at birth | G1 and G2 | Both comparisons. A widely used way to ask both respectfully. | Brings sex back, even if only in the background. More intrusive. |
| Neither | Nothing | The purest version of the argument | No way to test whether the proxies explain the gap, and no way to check who was reached |

Race isn't collected in any option. That keeps race out of the analysis, but it also means you can't check whether the instrument reached people of color, which is the accountability concern you raised. An optional self-identified race question at the end, used only for Table 1, would restore that check.

### Table 1. Who took part

| Characteristic | Total | Women | Men | Another identity | Not answered |
| --- | --- | --- | --- | --- | --- |
| Participants, n |  |  |  |  |  |
| Birth decade, n (%) |  |  |  |  |  |
| Childhood area: rural, village or uninhabited (A1), n (%) |  |  |  |  |  |
| Diagnosed with PD (F1), n (%) |  |  |  |  |  |
| Family history of PD (F2), n (%) |  |  |  |  |  |

### Table 2. How common each exposure is, by group

| Exposure (item) | Total | Women | Men | Another identity | Not answered |
| --- | --- | --- | --- | --- | --- |
| Pesticide job (B1), n (%) |  |  |  |  |  |
| Solvent work (B2), n (%) |  |  |  |  |  |
| Metal work (B3), n (%) |  |  |  |  |  |
| Longest work mostly physical or outdoor (B4), n (%) |  |  |  |  |  |
| Military service (B5), n (%) |  |  |  |  |  |
| Well or surface water growing up (C1), n (%) |  |  |  |  |  |
| Ever told water was unsafe (C3), n (%) |  |  |  |  |  |
| Worried food would run out (C5), n (%) |  |  |  |  |  |
| Ever smoked regularly (D1), n (%) |  |  |  |  |  |
| 2+ cups of coffee a day (D2), n (%) |  |  |  |  |  |
| 8+ drinks a week (D4), n (%) |  |  |  |  |  |
| Head injury (D6), n (%) |  |  |  |  |  |

### Table 3. Does the gap shrink as proxies are added?

This is the core test. Each model adds a block of proxies. If the odds ratio moves toward 1.0, the proxies are capturing what the category stood in for. If it doesn't move, something is left over: biology, or exposures the questionnaire missed.

| Model | Adjusted for | Odds ratio for PD, men vs women (95% CI) | Change from Model 1 (%) |
| --- | --- | --- | --- |
| 1 | Group and birth decade only |  | (reference) |
| 2 | + work (B1 to B5) |  |  |
| 3 | + habits and health (D1, D2, D4, D6) |  |  |
| 4 | + places, food and water (A1 to A4, C1 to C6) |  |  |

With the two-step option, run Table 3 by sex assigned at birth (to match the literature), then repeat it by gender identity.

### An alternative lens: grouping by place

Instead of grouping people by body or identity, Tables 4 to 6 group them by where they lived (A1 and A2). This fits the project's argument: the columns describe conditions people lived in, not categories they were sorted into. It echoes Krieger's point that populations are defined by their relationships, including to place.

To keep groups large enough, the nine area answers collapse into three:

| Group | A1 and A2 answers it includes |
| --- | --- |
| Urban | City or large metropolitan area, suburb |
| Town | Large town, small town, village |
| Rural | Rural, mostly uninhabited area |
| (left out of comparisons) | Other, not sure, skipped |

**Caveats.** Place is also a proxy: it can rebuild race and class, so it isn't a neutral grouping either. Area type is self-rated, and a "small town" means different things in different countries. That's good for international use, but it makes the groups less consistent.

### Table 4. Exposures by childhood area

This shows whether place bundles exposures together, for example whether rural childhoods come with well water, farm fields and pesticide work at the same time.

| Exposure (item) | Urban | Town | Rural |
| --- | --- | --- | --- |
| Well or surface water growing up (C1), n (%) |  |  |  |
| Lived near farm fields (A3), n (%) |  |  |  |
| Lived near a factory, highway or landfill (A3), n (%) |  |  |  |
| Ever told water was unsafe (C3), n (%) |  |  |  |
| Pesticide job (B1), n (%) |  |  |  |
| Longest work mostly physical or outdoor (B4), n (%) |  |  |  |
| Hard to buy fresh produce (C4), n (%) |  |  |  |
| Worried food would run out (C5), n (%) |  |  |  |

### Table 5. Where people moved: childhood area by adult area

Each cell counts the people who grew up in the row's area and have lived longest as adults in the column's area. The diagonal is people who stayed in the same kind of place.

| Childhood (A1) ↓ / Adult (A2) → | Urban | Town | Rural |
| --- | --- | --- | --- |
| Urban |  |  |  |
| Town |  |  |  |
| Rural |  |  |  |

### Table 6. PD by life-course place, and whether exposures explain it

This is the same test as Table 3, with place replacing sex. If the rural odds ratio moves toward 1.0 once water and work are added, those exposures explain what "rural" stood in for.

| Trajectory | n | PD, n (%) | OR, Model 1: birth decade only (95% CI) | OR, Model 2: + water (C1, C3) | OR, Model 3: + work (B1 to B5) |
| --- | --- | --- | --- | --- | --- |
| Stayed urban or town |  |  | (reference) | (reference) | (reference) |
| Grew up rural, moved to urban or town |  |  |  |  |  |
| Grew up urban or town, moved rural |  |  |  |  |  |
| Stayed rural |  |  |  |  |  |

Comparing the two "moved" rows hints at timing: whether childhood or adult place matters more.

### Table 7. What people skipped

| Item | Skipped (%) | Prefer not to say (%) |
| --- | --- | --- |
| Each item, A1 to G2 |  |  |

Skips are data too: they show which questions feel intrusive, and whether G1 and G2 are declined more than the proxy questions.

## Sources

- Krieger, N. (2012). Who and what is a "population"? *Milbank Quarterly*. Table 4, p. 660 (project reading).
- Gunnarsson, L.-G., & Bodin, L. (2017). Parkinson's disease and occupational exposures: a systematic literature review and meta-analyses. *Scandinavian Journal of Work, Environment & Health*, 43(3), 197–209. https://doi.org/10.5271/sjweh.3641 ([PubMed 28379585](https://pubmed.ncbi.nlm.nih.gov/28379585/)). Earlier version of the 2019 review (Parkinson's only): work exposure to pesticides, weighted RR 1.67 (95% CI 1.42–1.97).
- Goldman, S. M., et al. (2012). Solvent exposures and Parkinson disease risk in twins. *Annals of Neurology*, 71(6), 776–784. https://doi.org/10.1002/ana.22629 ([PubMed 22083847](https://pubmed.ncbi.nlm.nih.gov/22083847/)). Cited in B2: TCE exposure OR 6.1 (95% CI 1.2–33).
- Gunnarsson, L.-G., & Bodin, L. (2019). Occupational exposures and neurodegenerative diseases: a systematic literature review and meta-analyses. *International Journal of Environmental Research and Public Health*, 16(3), 337. https://doi.org/10.3390/ijerph16030337 ([PubMed 30691095](https://pubmed.ncbi.nlm.nih.gov/30691095/)). Cited in B1 and B3: occupational pesticides RR 1.35 (1.02–1.79) for ALS and 1.66 (1.42–1.94) for Parkinson's (Alzheimer's 1.50, 0.98–2.29, not significant); lead RR 1.57 (1.11–2.20) for ALS or Parkinson's; other metals 0.97 (0.88–1.06).
- McKay, K. A., et al. (2021). Military service and related risk factors for amyotrophic lateral sclerosis. *Acta Neurologica Scandinavica*, 143(1), 39–50. https://doi.org/10.1111/ane.13345 ([PubMed 32905613](https://pubmed.ncbi.nlm.nih.gov/32905613/)). Cited in B5: possible association between military service and ALS (limited evidence), with pesticides, exhaust, heavy metals and head trauma as candidate exposures.
- Goldman, S. M., et al. (2023). Risk of Parkinson disease among service members at Marine Corps Base Camp Lejeune. *JAMA Neurology*, 80(7), 673–681. https://doi.org/10.1001/jamaneurol.2023.1168 ([PubMed 37184848](https://pubmed.ncbi.nlm.nih.gov/37184848/)). Cited in B5: OR 1.70 (1.39–2.07) vs. Camp Pendleton, attributed to TCE and other VOCs in base water.
- [MERQ-PD-B Environmental Questionnaire, GP2](https://monogenic.gp2.org/testing/ecrf4): the original pesticide item that B1 adapts.
