# AASHTO LRFD and wind on long-span bridges — what this repo actually says

**Answer, short:** almost nothing specific. The repository holds a *summary/index* of
AASHTO LRFD, not the standard text. It places wind among Section 3 loads and gives one
article pointer. It contains no long-span, span-dependent, or site-specific wind
criteria — so the reference stops short of a site-specific study everywhere, because it
never reaches the detail level where such criteria live.

## 1. What the reference says about wind

- Wind is listed as a Section 3 ("Loads and load factors") topic, alongside HL-93 live
  load, thermal, braking, and centrifugal effects
  (`skills/standards-lookup/references/aashto-lrfd.md:27`).
- The only article-level pointer is in the civil skill: for bridge loads, "wind: Art.
  3.8", with the warning not to assume ASCE 7 governs a bridge and to keep units and
  direction explicit (`skills/civil/SKILL.md:44-45`).
- That is the entire wind content. No load factors, exposure categories, gust/mean-speed
  method, drag coefficients, or vortex-shedding/flutter discussion appears in either file.

## 2. What it says about long-span bridges

Nothing. The reference names steel "girder, truss, arch, and cable bridges" only as the
scope of Section 6 (`aashto-lrfd.md:30`); no span threshold, no long-span wind clause,
and no ordinary-versus-long-span distinction is stated anywhere in lines 1-86. The
civil skill's load criteria are generic to bridges (`skills/civil/SKILL.md:42-45`).

## 3. Where the provisions stop short of a site-specific study

Three gaps, visible from the reference's own structure:

- **It is an index, not a provision.** The standard is paywalled with no API, and the
  file's own instruction is to "cite by section + edition" (`aashto-lrfd.md:14-19`). A
  section title cannot carry a design criterion.
- **No span-dependent branch is documented.** Nothing here states at what span, terrain,
  or wind climate a generic provision must give way to a site-specific study.
- **Verification rules forbid filling the gap from memory.** The civil skill requires
  reading the actual provision and citing section + edition before a provision counts as
  verified (`skills/civil/SKILL.md:39-41`), so the gap cannot be closed from these files.

## What was not verified

Art. 3.8 itself was never read — the standard is paywalled and absent from the repository
(`aashto-lrfd.md:14-16`) — so its actual wind provisions, any long-span clause, and any
site-specific-study trigger are **unread and unquoted**. Also unverified: which edition a
jurisdiction adopted (`skills/civil/SKILL.md:28-30`), and any state-DOT modification,
which the reference warns can govern (`aashto-lrfd.md:67`, `:73-74`).
