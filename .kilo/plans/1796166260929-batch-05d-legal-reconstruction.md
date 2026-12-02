# Batch 05D Plan — Tunisian Legal Baseline Reconstruction (Loi 2004-63 + Décret 2007-3004)

## Goal
Complete Batch 05D: correct legal deficiencies from Batch 05C by producing a defensible, article-level Tunisian legal baseline for SANAD's three deployment scenarios (A: academic prototype synthetic offline, B: PFE research evaluation, C: future institutional deployment). Save final report to `docs/SANAD_WHOLE_APP_RESEARCH_BATCH_05D_DATA_PROTECTION_AND_ANCS_APPLICABILITY_RECONSTRUCTION.md`.

## Constraints
- Read-only research only; no code, DB, migrations, builds, git, or dependency changes.
- Preserve Batch 05B/05C reports and dirty-worktree changes.
- Do not expand into the 12 remaining legal texts.
- Do not treat Loi 2004-63 local PDF extraction failure as proof provisions are unverifiable — use alternative rendering (JORT HTML page) for direct article-level verification, recording method and page references.
- Authority terminology: INPDP = personal-data protection; ANCS = cybersecurity. Do NOT use CNIL for Tunisian data-protection authority.

## Verified Source Material (already fetched)
1. **Loi organique 2004-63** — JORT N° 61 du 30 juillet 2004, p. 1988–1996+ (full readable article text via JORT HTML page)
   - Art. 1–6: Definitions and scope
   - Art. 7–8: Declaration (Art. 7) and authorization (Art. 8) procedures; 1-month silence = acceptance for declaration
   - Art. 9–18: Processing obligations (dignity, purpose limitation, data minimization, accuracy, security precautions)
   - **Art. 14**: Prohibits processing sensitive data including santé (health)
   - **Art. 15**: Art. 14 data requires INPDP authorization **except santé data**
   - **Art. 18–19**: Security precautions (physical access control, data media protection, unauthorized access prevention, audit trail, secure transport, backup copies)
   - **Art. 20–22**: Subcontractor selection/responsibility; personnel conditions (Tunisian nationality, residence, no criminal record)
   - **Art. 27–31**: Consent (express, written); information notification to persons concerned within 1 month before processing
   - **Art. 32–43**: Right of access, rectification, opposition
   - **Art. 44–46**: Destruction of data upon expiration of retention period or purpose fulfillment
   - **Art. 47–52**: Communication to third parties; transfer abroad (adequacy required; INPDP authorization mandatory — Art. 52)
   - **Art. 53–61**: Public authorities processing (exemptions from Arts. 7, 8, 13, 27, 28, 37, 44, 49; also 14, 15, 42 for certain categories)
   - **Art. 62–65**: Health data processing (6 lawful conditions; medical professionals only; INPDP authorization for research communication)
   - **Art. 66–68**: Scientific research data processing (purpose limitation, anonymization/identifiability separation, consent for dissemination)
   - **Art. 69–74**: Video-surveillance (INPDP authorization required; locations; no audio; destruction)
   - **Art. 75–82**: INPDP creation, missions, composition, decisions, appeals
2. **Décret 2007-3004** — legislation-securite.tn (all 15 articles readable)
   - **Art. 2**: Declaration or authorization required per Loi 2004-63
   - **Art. 8**: Declaration form contents (mirrors Loi Art. 8 + personnel conditions declaration)
   - **Art. 9**: Instance examines declaration within 1 month; silence = acceptance
   - **Art. 10**: Video-surveillance authorization form
   - **Art. 11**: Authorization required for: (a) communication to third parties without consent, (b) transfer abroad, (c) communication of health data to research entities, (d) processing of sensitive data including health
   - **Art. 12**: Instance rules on authorization within 1 month; silence = implicit refusal; authorization granted only after signed legalized commitment to take precautions
   - **Art. 13–14**: Withdrawal/prohibition procedures
   - **Art. 15**: Minister of Justice executes
   - JORT N° 96, 30 novembre 2007, pp. 4039–4041
3. **Décret-loi 2023-17** — ancs.tn PDF (full readable text, verified earlier)
   - Art. 1–3: Purpose, definitions (vital digital infrastructure, cybersecurity, G-Cloud/N-Cloud/RNIA)
   - Art. 4–5: ANCS creation (under Ministry of Communications), missions
   - Art. 6: Mandatory audit categories (telecom/ISPs, interconnected networks, hosting/cloud providers, automated personal-data processing via telecom, vital digital infrastructure)
   - Art. 7: Audit ≥ once/12 months; authorized experts list
   - Art. 8: Audit report to ANCS within 10 days + implement recommendations
   - Art. 9–11: « sécurisé » label (3-year renewal)
   - Art. 12–13: G-Cloud/N-Cloud labels (annual renewal)
   - Art. 14: Hosting of government systems by Art. 6 organisations with labeled providers
   - Art. 15–16: 3-level classification; level-3 mise en demeure (1 year)
   - Art. 17: Incident warning/30-day fix + possible isolation
   - Art. 18–20: Emergency response/CERT/immediate notification
   - Art. 21–22: Vital infrastructure (labeled equipment, primary + labeled-cloud backup, continuity manual)
   - Art. 23–25: Offenses/sanctions (50,000–100,000 TND for level-3 non-compliance)
   - Art. 27–28: ANCS replaces ANSSI; loi 2004-05 abrogated
   - Art. 30: Entry into force 6 months after JOT

## Remaining Work
1. **Article-level reconstruction of Loi 2004-63** relevant to SANAD (Arts. 1–6, 7–8, 9–18, 14–15, 18–19, 20–22, 27–31, 32–43, 44–46, 47–52, 53–61, 62–65, 66–68, 69–74, 75–82) with exact article numbers, French summaries, page references (JORT pp. 1988–1996+), applicability, and SANAD requirement vs interpretation status.
2. **Décret 2007-3004 article-level confirmation** (Arts. 1–15, esp. Art. 11 health data authorization) with page references (JORT pp. 4039–4041).
3. **Health-data authorization analysis**: Reconcile Loi 2004-63 Art. 15 (Art. 14 data needs authorization except santé), Arts. 62–65 (health data conditions + INPDP authorization for research communication), Décret 2007-3004 Art. 11 (health data processing needs authorization).
4. **Scenario analyses**:
   - Scenario A (academic prototype synthetic offline): LDR register impact
   - Scenario B (PFE research data): Health data + research data rules (Arts. 62–68)
   - Scenario C (future institutional deployment): Public authority rules (Art. 53), transfer abroad (Art. 52), audit obligations
5. **Corrected ANCS applicability matrix**: Distinguish ANCS (cybersecurity/audit/labeling) from INPDP (data protection/authorization/declaration).
6. **LDR-001–012 register corrections**: MANDATORY / CONDITIONAL / INSTITUTIONAL VALIDATION REQUIRED / RECOMMENDED PRACTICE / NOT ESTABLISHED / REJECTED.
7. **Comparison vs Batch 05C**: Identify and document corrected claims.
8. **Save Batch 05D report** to `docs/SANAD_WHOLE_APP_RESEARCH_BATCH_05D_DATA_PROTECTION_AND_ANCS_APPLICABILITY_RECONSTRUCTION.md`.

## Deliverable
Batch 05D report (Markdown) with:
- Source verification table (text, source URL, pages, verification method, status)
- Article-level reconstruction of Loi 2004-63 (relevant articles)
- Article-level reconstruction of Décret 2007-3004 (all 15 articles)
- Health-data authorization analysis (Loi Art. 15 vs Arts. 62–65 vs Décret Art. 11)
- Scenario A/B/C analyses
- Corrected ANCS applicability matrix
- LDR-001–012 register with corrected classifications
- Batch 05C vs 05D comparison table of corrected claims
- Final disposition: PASS / PASS WITH LIMITATIONS / FAIL

## Estimated Output
Single Markdown report (~40–60 pages equivalent), article-level detail with page references, scenario-specific guidance, and corrected register.