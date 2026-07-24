# B16A adversarial review — WP-13

Review date: 2026-07-24
Reviewer: independent review pass (no authorship role)  
Input: `validatedB16aStagingDossier`, the B16A source registry, the WP-10
visual handoff, and the current calculation/read-model contracts.

## Verdict

**Return for targeted research. Do not move this dossier to owner release yet.**

The core mechanism explanation is supported by two Honda-language pages and is
safe to keep as a simplified, original diagram. The 1989 Japanese launch
specification is also directly reopened. However, one material specification
conflict (compression ratio), the unresolved US-market path, and rights-gated
technical/media sources still prevent a clean release packet.

## Findings

### F-01 — Compression ratio is context-conflicted (major / release blocker)

The Japanese Honda B16A application page lists **10.2:1** for the 1989 Integra
XSi launch table. A period *Automotive Engineering* reprint also reports
10.2:1 in the same launch context, strengthening that value as a scoped
corroboration. Honda's newer global B16A history page describes the B16A as
having a **10.5:1** compression ratio in its later technology/specification
discussion. The staging dossier preserves both values, but the family-level
scope of the 10.5 summary is still unresolved.

**Proposed correction:** retain `10.2:1` only as a Japan, 1989, Integra XSi
claim with the period article as a lead corroboration; disclose the 10.5:1
global value as a separate context; do not display an unqualified B16A-family
compression ratio until the revision/application scope is resolved.

**Release effect:** blocker for any public paragraph that generalizes the
compression ratio without context; scoped 10.2:1 launch prose can remain
disclosed in research assembly.

### F-02 — Civic application dates are grouping-dependent (moderate / disclosed)

Honda's Japanese Sports Drive page lists the principal applications as 1989
Integra, 1991 Civic, and 1992 CR-X del sol. Honda's global B16A page instead
describes Integra adoption in April 1989 and CR-X/Civic models launched on
September 21, 1989. These are different market/model-grouping statements, not
proof of two different engine identities.

**Proposed correction:** keep the existing conflict and label the Civic record
as a market- and trim-qualified application gap. Do not collapse the two dates
into a single universal “first Civic B16A” claim.

**Release effect:** non-blocking if the public page keeps the dispute visible;
blocking if a precise trim/model-year claim is asserted without a vehicle-level
source.

### F-03 — VTEC switch range needs operating-condition qualifiers (moderate)

The current claim records an approximate 4,800–5,200 rpm range. Honda's global
explanation says the ECU senses operating conditions including engine speed,
engine load, and vehicle speed before switching. The range is therefore not a
universal rpm-only trigger.

**Proposed correction:** add a control-condition qualifier to the claim and
retain the public wording “reported operating range,” not “the VTEC point.” The
WP-10 visual already labels the range approximate and should keep that label.

### F-04 — Mechanism visual passes the mechanical cross-check (no correction)

Honda's English and Japanese explanations agree on the important state change:
outer low-lift profiles operate the valves while the center high-lift profile
rotates in lost motion; hydraulic pins join the three rocker arms so the center
profile controls the group. The visual's declared simplifications match that
scope and do not reproduce a Honda figure.

The contemporaneous J-STAGE paper is a valid corroborating lead: it is a 1989
paper titled *Honda Variable Valve Timing & Lift Mechanism*, authored by Takeshi
Maruyama and Tsutomu Saka, published in volume 55 issue 5, pages 798–801. The
article and its figures remain rights-gated for reuse.

### F-05 — Launch ratings retain original units but standards remain unknown

The reopened Japanese page reports `160 PS / 7,600 rpm` and `15.5 kgm /
7,000 rpm`; Honda's global page repeats the same launch values and specifies the
torque context as manual transmission. Neither reopened page supplies enough
rating-standard detail to silently convert PS to an unqualified “hp” or merge
the value with another market.

**Proposed correction:** keep the current original-unit display and unknown
rating-standard entry. Add the manual-transmission qualifier to the public
claim context when the narrative is promoted beyond preview status.

### F-06 — US B16A3 remains unresolved (major / release blocker for US coverage)

The EPA page confirms that its compliance site provides annual certification and
fuel-economy datasets, but the registered page is a discovery portal rather than
a reopened B16A3 vehicle record. The vPIC API documentation also shows endpoint
limitations for older model-year queries. The staging dossier is correct to
leave the US application and output unknown rather than infer them from a
secondary database or brochure mirror.

**Proposed correction:** keep US B16A3 out of verified public applications until
an authenticated period specification or a directly matched government record
is reopened with model, trim, year, and rating context.

### F-07 — Documentary media is not release-cleared (major / conditional)

The J-STAGE technical paper is marked permission-required for media reuse. The
period del Sol brochure scan is also permission-required, and Wikimedia Commons
is only a repository-level lead until each file's license and depicted identity
are checked. The original MotorLover diagram can remain as an illustrative
simplified visual, but no required documentary asset should be added until its
creator, license, attribution, and permitted uses are recorded per asset.

## Reopened-source log

| Source | Reopened material | Result |
| --- | --- | --- |
| `source-honda-sports-drive-b16a-jp` — Honda Japan B16A page | 1989 Integra XSi table; application list; development and material paragraphs | Directly supports architecture, 1,595 cm³, 81.0 × 77.4 mm, 10.2:1, PGM-FI, 160 PS/7,600 rpm, 15.5 kgm/7,000 rpm, 8,000 rpm red zone, and the listed 1989/1991/1992 application grouping. |
| `source-honda-b16a-en` — Honda Global B16A page | Launch context; VTEC mechanism; ECU conditions; ratings; later technology discussion | Directly supports the mechanism, approximate 4,800–5,200 rpm range, manual-transmission torque context, and the 10.5:1 value that creates F-01. |
| `source-honda-b16a-ja` — Honda Global Japanese page | Japanese mechanism and launch/application sections | Corroborates the low/high states, three-lobe arrangement, and 1989 CR-X/Civic launch grouping. |
| `source-honda-vtec-1989` — Honda Heritage | Development history and target-setting chapters | Supports the low/high-rpm problem, switchable cam-follower concept, hydraulic selector pin, 160 PS/8,000 rpm development target, and 40% inertial-force concern. |
| `source-jstage-vtec-mechanism-1989` — J-STAGE | Article metadata and publication details | Confirms a contemporaneous professional mechanism paper; full text/figures remain rights-gated and were not copied into the dossier. |
| `source-automotive-engineering-b16a-1989` — *Automotive Engineering* period reprint | Opening B16A specification paragraphs | Corroborates 10.2:1 and 120 kW JIS net in the 1989 launch context; the original issue/publication chain and reuse terms remain unresolved. |
| `source-epa-compliance-data` — US EPA | Compliance and fuel-economy portal | Confirms the correct government data entry point; no B16A3 record was treated as reopened evidence in this pass. |
| `source-nhtsa-vpic-api` — NHTSA vPIC | API documentation | Useful for vehicle identity discovery, but not sufficient by itself for the staged pre-1995 B16A3 claims. |

## Contradictory-evidence search log

1. Compared the home-market Japanese specification table with Honda's newer
   global technology history and a period *Automotive Engineering* reprint: the
   period source corroborates 10.2:1 in the launch context, but the material
   family-level conflict remains 10.2:1 versus 10.5:1 (F-01).
2. Compared the two Honda application histories: Civic/CR-X introduction dates
   differ because the pages use different market and grouping scopes (F-02).
3. Rechecked the mechanism wording in both Honda-language pages: no
   contradiction was found for three rocker arms, lost motion, hydraulic pin
   joining, or high-lift control (F-04).
4. Rechecked the launch output and torque values: 160 PS at 7,600 rpm and 15.5
   kgm at 7,000 rpm agree, with the manual-transmission qualifier visible on
   the global page (F-05).
5. Checked the government portals rather than treating a search result or
   secondary database as a US application record; no reopened B16A3 evidence was
   found (F-06).

## Correction queue for WP-12

- Preserve the compression-ratio conflict with both original values and their
  source/application contexts (applied in the staging dossier and release
  packet).
- Add control-condition qualifiers to the VTEC switch-range claim (applied in
  the staging claim, read model, and public mechanism note).
- Add the manual-transmission qualifier to the launch torque display.
- Keep US B16A3 applications and output in `Unknown` until a matched primary
  record is reopened.
- Keep documentary media out of the release packet until per-asset rights pass.

## Remaining blockers

- Unqualified family-level compression-ratio prose must not publish; the
  10.2:1 value remains scoped to the 1989 Japanese Integra XSi launch context.
- US B16A3 application/output remains unverified.
- Any required documentary image still needs per-asset rights clearance.

## Sources reopened

- https://www.honda.co.jp/sportscar/vtec_history/B16A/
- https://global.honda/en/tech/engine/car/B16A_integra_vtec/
- https://global.honda/jp/tech/engine/car/B16A_integra_vtec/
- https://global.honda/en/heritage/episodes/1989vtecengine.html
- https://www.jstage.jst.go.jp/article/jjspe1986/55/5/55_5_798/_article/-char/en
- https://dwolsten.tripod.com/articles/aug89.html
- https://www.epa.gov/compliance-and-fuel-economy-data
- https://vpic.nhtsa.dot.gov/api/
