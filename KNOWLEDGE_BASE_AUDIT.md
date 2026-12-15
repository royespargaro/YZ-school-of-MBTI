# YZ School of MBTI — Knowledge Base Audit

**Audit date:** 2026-12-15  
**Scope:** `src/data/mbtiData.ts`, `src/utils/scoring.ts`, and the type-profile / compatibility presentation.  
**Purpose:** establish what the product currently teaches, what is derived by code, and what must not be represented as empirically established.

## Executive finding

The repository contains a coherent introductory typology catalogue, but it is **not yet a research-validated psychological knowledge base**. It combines several distinct layers that should be kept explicit:

1. The four MBTI-style preference dichotomies (E–I, S–N, T–F, J–P).
2. A Jungian / post-Jungian cognitive-function interpretation and four-position stack.
3. YZ's own short-form questionnaire and scoring implementation.
4. An exploratory compatibility matrix.
5. Editorial examples of public figures associated with types.

These layers are related in the product, but they are not interchangeable and do not share the same evidence base.

## Current implementation

### Assessment

- The app has 16 core items, with conditional tie-breaker items when a dichotomy is exactly tied.
- `computeScores` derives four letter preferences from mean response offsets.
- The app's questions are a custom short-form instrument. They are **not** the official Myers-Briggs Type Indicator (MBTI) questionnaire and must not be marketed as an official or equivalent MBTI assessment.
- The result is a four-letter preference indicator for reflection. It is not a clinical assessment, diagnosis, or comprehensive personality measurement.
- The current questions use broad, everyday statements. They should be treated as a lightweight introduction, not as a validated measure of stable personality traits.

### Cognitive functions

- The eight function descriptions are educational summaries of Jungian / post-Jungian concepts.
- `deriveStack` algorithmically derives a conventional four-function stack from the four-letter code.
- The questionnaire does **not** directly measure Ni, Ne, Si, Se, Ti, Te, Fi, or Fe. The UI already says the stack is derived rather than directly measured; retain and strengthen this distinction.
- The function descriptions are interpretive models, not directly observable neurological modules or established diagnostic categories. Avoid wording that makes them sound like independently measured cognitive mechanisms.

### Type profiles

- Strengths, growth edges, summaries, and type titles are editorial archetypes.
- Present them as possible tendencies or reflection prompts, never as universal traits, guarantees, or limitations of every person with that type.
- Avoid claims that a type is naturally better suited to a profession, leadership role, relationship, or level of intelligence.

### Famous people

- The five examples now listed for each type are editorial/community associations selected for recognizability and variety across philosophy, science, politics, military history, arts, and contemporary public life.
- No public figure should be presented as having a confirmed type unless they have disclosed a credible assessment themselves.
- For historical figures, retrospective typing is inherently speculative. Biographies do not provide a valid substitute for a personality assessment.
- The in-product disclaimer explicitly says these are speculative community attributions, not verified test results.

### Compatibility

- `COMPAT_MATRIX` is a fixed, hand-authored heuristic matrix. It is not generated from observed relationship outcomes or a validated psychometric model.
- `SCORING_MODEL.formula` describes an intended future scoring architecture. The matrix entries are not calculated from calibrated Similarity, Complementarity, and Friction dimension values.
- The UI now calls this an exploratory compatibility index and explicitly says it is not a validated measure or predictor of relationship success.
- Do not call the percentages probabilities, scientific compatibility scores, match success rates, or evidence-based relationship predictions.
- The matrix and its rankings should remain entertainment / reflection content until the dimensions are operationally defined, measured, tested, and calibrated against appropriate data.
- No pairing guarantees a successful relationship; communication, context, maturity, values, and behavior matter more than a type pairing.

### Population statistics

- `TYPE_POPULATION` contains a rank and percentage for each type, but the source, sample, date, country, instrument version, and methodology are not documented in the data file.
- These figures are **not approved for factual display** until a primary source and population definition are recorded. Do not describe them as current global prevalence.
- If the source cannot be recovered, remove the percentages and ranks from the user-facing product rather than inventing provenance.

## Evidence and interpretation notes

A 2025 psychometric synthesis of 193 studies of the official MBTI Form M reported internal-consistency estimates of 0.845–0.921 and convergent evidence across six instruments. The authors also noted that structural-validity and test–retest studies were absent from the 25-year literature sample they reviewed; their discussion cites earlier manual retest data and notes that only 65% of participants retained the same four-letter code after four weeks. These findings concern the official Form M, **not YZ's custom 16-item questionnaire**.

There is also peer-reviewed criticism of the theoretical assumptions behind categorical types and their operationalization. A 2019 review argues that the theory of fixed true types has conceptual and empirical shortcomings. The responsible editorial position is therefore neither “MBTI is proven science” nor “all MBTI research is worthless”: explain what a particular instrument measures, cite the version and evidence, and keep stronger claims proportionate to the evidence.

## References

1. Erford, B. T. et al. (2025). *A 25-Year Review and Psychometric Synthesis of the Myers–Briggs Type Indicator (MBTI) – Form M*. Journal of Counseling & Development, 103(4), 403–417. https://doi.org/10.1002/jcad.70006
2. Stein, R. & Swan, A. B. (2019). *Evaluating the validity of Myers-Briggs Type Indicator theory: A teaching tool and window into intuitive psychology*. Social and Personality Psychology Compass, 13(2), e12434. https://doi.org/10.1111/spc3.12434
3. McCrae, R. R. & Costa, P. T. (1989). *Reinterpreting the Myers-Briggs Type Indicator from the perspective of the five-factor model of personality*. Journal of Personality, 57(1), 17–40. https://doi.org/10.1111/j.1467-6494.1989.tb00759.x
4. Myers & Briggs Foundation. *Validity and Reliability*. This is the publisher/foundation perspective and should be read alongside independent research and critiques. https://www.myersbriggs.org/research-and-library/validity-reliability/

## Release checklist for future knowledge edits

- [ ] Cite primary sources for historical and theoretical claims.
- [ ] Distinguish Jung's original writing, later function-stack interpretations, and YZ editorial explanations.
- [ ] Keep the custom assessment clearly separate from the official MBTI instrument.
- [ ] Validate the custom questionnaire before making reliability, validity, or population claims.
- [ ] Source or remove the population percentages.
- [ ] Keep famous-person type assignments explicitly speculative.
- [ ] Rebuild compatibility only after defining measurable dimensions and collecting appropriate validation data.
- [ ] Preserve bilingual parity (English and Indonesian) for every user-facing caveat.
- [ ] Do not alter question wording or scoring without an explicit, separately reviewed assessment-design change.
