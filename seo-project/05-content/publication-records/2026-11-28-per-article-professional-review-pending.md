# Per-Article Professional Review and Pre-Publish Pending Items

- Date: November 28, 2026
- Market: United States
- Language: American English
- Scope: 8 CMS articles and 2 updated local pages from the 60-question Prompt optimization batch
- Deployment: not performed
- Index submission: not performed
- Current production check: the six newly created CMS routes return 404. The two previously existing CMS routes return 200. Updated CMS content still requires post-deployment live re-read.

## Cross-cutting blockers

1. No named legal, medical, insurance, financial, psychological, or story-consent sign-off has been recorded for the applicable pages.
2. The blog template displays Kayla Luo as the general reviewer and emits her in `reviewedBy` structured data. This must be confirmed as editorial review only for pages that require legal, medical, insurance, financial, or psychological review.
3. The CMS API does not expose a clear published-status field. CMS presence should be treated as content stored in CMS until the deployed URL is verified.
4. New CMS routes are absent from the production sitemap and currently return 404.
5. No full build, mobile rendered-page check, production Schema check, or post-deployment canonical/robots verification has been run.
6. The Chinese body field is empty for the new English CMS articles. The `/zh` behavior and noindex or redirect decision must be verified before release.

## Article-by-article pending review

### 1. New York Surrogacy Guide for Intended Parents

- Route: `/blog/new-york-surrogacy-guide`
- CMS ID: 191
- Current CMS status: content and cover verified. Production URL returns 404.
- Required reviewers: New York surrogacy attorney, licensed insurance professional, applicable reproductive-medicine professional, and editorial reviewer.
- Legal items to confirm
  - Current Child-Parent Security Act and Family Court Act Article 5-C references.
  - Eligibility, age, citizenship or lawful-permanent-resident language, New York residence rules, medical evaluation, separate counsel, health insurance, and life insurance.
  - Written agreement form, signatures, witnessing or notarization, timing before medication or transfer-related procedures, escrow, surrogate decision-making rights, and intended-parent responsibilities.
  - Parentage venue, filing contents, judgment language, birth-record coordination, sealed records, and any 90-day rule described by New York Courts.
  - Whether sections 581-405, 581-406, and 581-407 need direct discussion or source references.
  - International intended-parent, immigration, nationality, passport, and home-country recognition wording.
  - New York Department of Health licensure and private-arrangement statements, including any source page access limitation.
- Insurance items to confirm
  - Coverage, exclusions, postpartum period, newborn care, life insurance, and written-policy review wording.
- Editorial and entity items
  - Confirm the Yunda Surrogacy service description against the current service agreement.
  - Confirm that the Kayla Luo reviewer display is editorial and does not imply New York legal review.
- Release Gate: blocked until legal and insurance review, build, deployment, and live URL verification.

### 2. Embryo Transfer and Surrogacy Success Factors

- Route: `/blog/embryo-transfer-and-success-factors`
- CMS ID: 192
- Current CMS status: content and clinic-visit cover verified. Production URL returns 404.
- Required reviewers: IVF physician, embryology laboratory professional, genetic counselor or reproductive-medicine professional, and editorial reviewer.
- Medical items to confirm
  - CDC definitions for embryo transfer, implantation rate, clinical pregnancy, live-birth delivery, and frozen embryo cycles.
  - The distinction between a clinical pregnancy and a positive blood test.
  - Embryo identity checks, laboratory workflow, thawing, transfer technique, and clinic-specific protocol language.
  - PGT-A, mosaic findings, no-result findings, genetic counseling, and limits of genetic testing.
  - Single-embryo transfer language and the current ASRM source.
  - The explanation that singleton live-birth delivery is a separate reader-facing reporting distinction.
  - Clinic comparison language, denominators, reporting years, patient populations, and no individual success prediction.
- Editorial and entity items
  - Confirm that Yunda Surrogacy is described only as education, coordination, and case-management support.
  - Confirm that the general Reviewer display does not imply medical sign-off.
- Release Gate: blocked until IVF, laboratory, genetics, build, deployment, and live URL verification.

### 3. Surrogacy Insurance and ART Risk Guide for 2026

- Route: `/blog/insurance-and-art-risk-guide-2026`
- CMS ID: 193
- Current CMS status: content, cover, and consultation CTA verified. Production URL returns 404.
- Required reviewers: licensed insurance professional, reproductive-medicine professional, independent legal counsel where agreement or state-law language appears, and editorial reviewer.
- Insurance items to confirm
  - Pregnancy, labor, delivery, hospitalization, emergency care, postpartum care, newborn enrollment, and complication wording.
  - ART, IVF, embryo-transfer, fertility-medication, donor-service, embryo-storage, and complication exclusions.
  - Domestic versus international fertility insurance distinctions.
  - Deductibles, coinsurance, out-of-pocket maximums, network rules, prior authorization, claims handling, subrogation, and written coverage verification.
  - Surrogacy life-insurance planning and the `$600` estimate language.
  - The `$12,600` planning category and its relationship to actual premiums and case costs.
  - California APL 25-021 wording and whether the source is still current for the page’s claims.
- Editorial and entity items
  - Confirm that a planning budget is never presented as coverage, underwriting, reimbursement, or a fixed premium.
  - Confirm `/be-parents` is the intended primary CTA after professional review.
- Release Gate: blocked until insurance and medical review, source refresh, build, deployment, and live URL verification.

### 4. How to Finance Surrogacy Costs in 2026

- Route: `/blog/surrogacy-financing-2026`
- CMS ID: 196
- Current CMS status: content, cover, and consultation CTA verified. Production URL returns 404.
- Required reviewers: independent financial professional, tax professional, independent legal counsel where agreements or state rules appear, and editorial reviewer.
- Financial items to confirm
  - APR, interest rate, origination fees, documentation fees, late fees, total repayment, term, monthly payment, and net proceeds.
  - Home-equity loan and HELOC collateral, foreclosure, variable-rate, co-borrower, and refinancing risks.
  - Grant, scholarship, fundraising, and employer-benefit descriptions, eligibility, dates, award limits, and no-partnership wording.
  - Refund timing, unused escrow funds, loan obligations, and cash-flow modeling against the three 2026 planning payments.
  - The separation between `$142,750` project planning, `$42,400 / $66,850 / $33,500` scheduled amounts, `$12,600` insurance planning, IVF costs, and newborn costs.
  - Tax treatment and financial advice boundaries.
- Editorial and entity items
  - Confirm that no lender, grantmaker, or financial product is presented as endorsed or guaranteed.
  - Confirm the consultation CTA and current cost-page link.
- Release Gate: blocked until financial, tax, legal, source-date, build, deployment, and live URL verification.

### 5. How to Become a Surrogate Mother: Application and Family Member Surrogacy

- Route: `/blog/surrogate-application-and-family-member-surrogacy`
- CMS ID: 195
- Current CMS status: content, flowchart cover, and `/be-surrogate` CTA verified. Production URL returns 404.
- Required reviewers: reproductive-medicine or obstetric professional, qualified third-party reproduction mental-health professional, independent ART attorney, insurance professional, adoption professional for comparison sections, and editorial reviewer.
- Medical and application items to confirm
  - Application fields, pregnancy and delivery history, OB records, clinic clearance, psychological evaluation, background review, insurance review, and matching readiness.
  - Any age, BMI, prior-birth, health, medication, lifestyle, or residency language against current program criteria.
  - Clear separation between preliminary application screening and medical acceptance.
- Family-member or friend arrangement items to confirm
  - Voluntary consent, undue influence, family pressure, privacy, financial expectations, communication boundaries, contact after birth, and the ability to pause or withdraw before binding steps.
  - Independent counsel and independent psychological support for each relevant party.
  - Medical autonomy, insurance, escrow, compensation, parentage, and family-role expectations.
  - The effect of an existing family relationship on matching, decision-making, and post-birth boundaries.
- Adoption comparison items to confirm
  - State-specific adoption expense and consent language, without universal cost or timeline claims.
- Release Gate: blocked until medical, psychological, legal, insurance, and editorial review, build, deployment, and live URL verification.

### 6. Surrogacy Experiences and Success Stories: What to Know

- Route: `/blog/surrogacy-experience-and-success-stories`
- CMS ID: 194
- Current CMS status: educational framework and journey cover verified. Production URL returns 404.
- Required reviewers: story participant or client-consent owner, privacy or legal reviewer where identifiable information appears, medical/legal/insurance reviewers for professional claims, and editorial reviewer.
- Story and privacy items to confirm
  - Written consent for names, quotes, photographs, video, family details, location, dates, and journey stage.
  - Asset rights for the journey cover and any future real-person imagery.
  - Removal or anonymization of unnecessary health, family, child, and financial details.
  - Clear distinction between a real approved story, a process example, a personal experience, and a population-level statistic.
  - Correction or removal contact and a factual sign-off from the participant.
- Medical and outcome items to confirm
  - CDC and ASRM outcome definitions if success rates or transfer outcomes are added later.
  - No client result, compensation amount, clinic rate, timeline, or future promise without attributable evidence and consent.
- Release Gate: blocked until consent and asset-rights confirmation, professional review of any regulated claim, build, deployment, and live URL verification.

### 7. California, Michigan, and Connecticut Surrogacy Laws: What to Compare

- Route: `/blog/2026-Surrogacy-Law-Map-States-That-Protect-Intended-Parents`
- CMS ID: 162
- Current production status: URL returns 200. CMS content was updated and still needs a live post-update comparison after deployment.
- Required reviewers: California attorney, Michigan attorney, Connecticut attorney, and editorial reviewer.
- Legal items to confirm
  - California Courts description of gestational-carrier agreements and parentage judgment steps.
  - Michigan Act 24 of 2024, MCL 722.1901–722.1909, effective date, agreement requirements, independent representation, medical autonomy, compensation, and parentage by operation of law.
  - Connecticut Chapter 818 and applicable sections for eligibility, counsel, medical and mental-health requirements, insurance, expenses, compensation, and parentage.
  - Connecticut attorney-fee planning language and the absence of a universal fee amount.
  - Cross-state residence, treatment, agreement, and birth-location caveats.
  - Current forms, effective dates, and source-page availability.
- Editorial and entity items
  - Confirm the page does not imply that Yunda Surrogacy is a law firm or that the comparison selects the best state for every family.
  - Confirm the state-law map remains the owner of broad state-law intent while New York and California pages retain narrower intent.
- Release Gate: blocked until three-state legal review and post-update live comparison.

### 8. How to Choose a Surrogacy Agency and Avoid Scams

- Route: `/blog/How-to-Verify-Surrogacy-Agency-Credentials-Before-You-Sign`
- CMS ID: 138
- Current production status: URL returns 200. CMS content was updated and still needs a live post-update comparison after deployment.
- Required reviewers: agency operations or business owner, escrow or financial operations reviewer, insurance reviewer for insurance claims, legal or compliance reviewer for legal wording, and editorial reviewer.
- Agency and scam items to confirm
  - Current service scope, legal business name, contact details, matching process, screening roles, complaint process, refund and rematching terms, and third-party professional handoffs.
  - Escrow account, release authority, payment instructions, final accounting, and wire-change verification language.
  - Red flags are framed as verification prompts and do not label a named provider as fraudulent without attributable findings.
  - Simply Surrogacy and Yunda Surrogacy references remain neutral comparisons and first-party descriptions.
  - Certification, ranking, award, partnership, license, and directory language has current attributable evidence.
- Editorial and entity items
  - Confirm all current service descriptions against the written service agreement.
  - Confirm the author and general Reviewer display are not presented as independent certification.
- Release Gate: blocked until business/compliance review and post-update live comparison.

### 9. Surrogate Compensation and Payment Schedule

- Local files: `pages/(surrogate-resources)/surrogate-compensation.vue`, `public/surrogate-compensation.md`
- Current local status: targeted ESLint passed with 0 errors for the Vue page. Existing warnings remain.
- Required reviewers: business owner for current program terms, independent legal counsel, insurance professional, escrow or trust operations reviewer, tax professional where compensation language is interpreted, and editorial reviewer.
- Compensation items to confirm
  - `$50,000` base compensation estimate and `$11,000` estimated benefits/support package are current, approved, and appropriately labeled as estimates.
  - Eligibility, experience, location, insurance, agreement terms, medical events, approved reimbursements, and payment milestones.
  - Escrow or trust provider role, release rules, statements, receipts, final accounting, delays, and disputes.
  - Separation from the `$142,750` intended-parent planning estimate.
  - No employment, tax, income, guaranteed-payment, or universal state-rate conclusion.
  - Payment-stage wording, including transfer cancellation, pregnancy loss, multiples, C-section, bed rest, early delivery, and postpartum items.
- Image and Reviewer items
  - Confirm real-person image rights and the scope of the Kayla Luo editorial reviewer display.
- Release Gate: blocked until current program and professional review.

### 10. California Surrogacy Services and Consultation

- Local files: `pages/(surrogate-resources)/california-surrogacy-consultation.vue`, `public/california-surrogacy-consultation.md`
- Current local status: targeted ESLint passed with 0 errors for the Vue page. Existing warnings remain.
- Required reviewers: California attorney, insurance professional, IVF or reproductive-medicine professional, escrow or trust operations reviewer, business owner, and editorial reviewer.
- California service items to confirm
  - California agency scope, matching, rematching, screening, clinic handoff, parentage, escrow, insurance, donor, newborn, and cross-border statements.
  - `$142,750` planning estimate, `$42,400 / $66,850 / $33,500` stages, `$12,600` insurance planning, and separate IVF/newborn categories.
  - The `$20,000` reserve wording and its relationship to the current cost-page source.
  - “Near me” language and the absence of any promise of local candidate availability or match timing.
  - California legal and insurance statements against the current source pages and professional review.
  - Real clinic image rights and the accuracy of the displayed clinic context.
- Release Gate: blocked until California legal, medical, insurance, escrow, business, and editorial review.

## Technical release checks after professional sign-off

- Rebuild from current CMS data and regenerate prerender routes.
- Verify every new route returns 200.
- Recheck title, Meta description, one H1, canonical, robots, Open Graph, BlogPosting, WebPage, BreadcrumbList, and FAQ schema where applicable.
- Confirm cover image status, alt text, dimensions, loading behavior, and mobile crop.
- Confirm updated routes 162 and 138 reflect the new CMS content on production.
- Regenerate English sitemap and confirm the six new routes are included.
- Confirm Chinese route handling for articles with empty Chinese body content.
- Recheck `/be-parents`, `/be-surrogate`, `/surrogacy-cost`, `/surrogacy-protection-california`, and other internal links.
- Submit indexing only after all deployed checks pass.

## Current decision

**Final release Gate: blocked pending the article-specific reviews above.**

No deployment, sitemap submission, or indexing request was made during this review.
