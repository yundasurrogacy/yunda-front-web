# Stage 10 Professional Review Pending Final

- Date: November 29, 2026 Asia/Singapore
- Scope: 8 CMS articles and 2 updated local pages from the 60-question Prompt optimization batch
- CMS cleanup: completed
- FAQ additions: completed for surrogate application, success stories, and agency selection
- Generic Kayla Luo reviewer display and `reviewedBy` schema: removed from blog templates
- Deployment: not performed
- Index submission: not performed

## Completed in this review pass

- Removed CMS `Professional review field` and `Professional review required before publication` paragraphs.
- Removed CMS wording that described a page as a draft or as prepared for publication review.
- Converted source headings into public-facing source or guidance headings.
- Removed the success-story publication checklist and internal review notes from the public CMS body.
- Added visible FAQ sections to the application, success-story, and agency-selection articles.
- Shortened the surrogate-application Meta description to 145 characters.
- Removed Kayla Luo from the blog detail header, trust card, blog index trust note, and BlogPosting/WebPage `reviewedBy` structured data.
- Preserved real author metadata as `Yunda Surrogacy`.

## Remaining article-level review items

| Article | Remaining professional review | Current release blocker |
|---|---|---|
| New York Surrogacy Guide | New York surrogacy attorney, insurance professional, and applicable reproductive-medicine review of Article 5-C, parentage, eligibility, agency licensing, international cases, and insurance wording | New route returns 404 |
| Embryo Transfer | IVF physician, embryology professional, genetic counselor, and reproductive-medicine review of CDC/ASRM definitions, PGT-A, transfer protocol, and clinic comparison language | New route returns 404 |
| Insurance and ART Risk | Licensed insurance professional, reproductive-medicine professional, and applicable legal review of coverage, exclusions, APL 25-021, life insurance, and `$12,600` planning budget | New route returns 404 |
| Surrogacy Financing | Independent financial professional, tax professional, and applicable legal review of APR, HELOC, grants, refunds, and current cost-page figures | New route returns 404 |
| Application and Family Member Surrogacy | Reproductive medicine, mental-health, ART legal, insurance, and family-member ethics review of requirements, consent, withdrawal, boundaries, and adoption comparison | New route returns 404 |
| Surrogacy Experiences and Success Stories | Consent owner, privacy/editorial reviewer, and relevant medical, psychological, legal, insurance, or financial review for any later real story | New route returns 404 |
| California/Michigan/Connecticut Law Comparison | Separate or multi-state review by attorneys licensed in California, Michigan, and Connecticut, including statutory sections and current forms | CMS updated, production page requires post-update verification |
| Agency Selection and Scam Prevention | Agency operations, compliance/legal, insurance, and escrow review of licensing, complaints, funds, red flags, and provider-scope wording | CMS updated, production page requires post-update verification |
| Surrogate Compensation | Business owner, legal, insurance, escrow, and tax review of `$50,000` base, `$11,000` estimated benefits/support, milestones, and case-dependent terms | Local page requires release validation |
| California Consultation | California legal, medical, insurance, escrow, and business review of `$142,750`, three payments, `$12,600`, reserve wording, and near-me language | Local page requires release validation |

## Technical status

- Six new CMS routes return 404 in production and are absent from the production sitemap.
- The two existing routes return 200 but still need a live post-update comparison after deployment.
- The updated local pages pass `git diff --check`.
- Blog template cleanup passes `git diff --check`.
- Direct local ESLint still reports pre-existing blog-template errors and warnings unrelated to the removed reviewer block. The pnpm wrapper also stopped at its postinstall dependency-script policy check.
- No full build, mobile render, production Schema check, or Core Web Vitals measurement was run.
- Chinese body content is empty for the new English CMS routes. The `/zh` routing and noindex/redirect behavior must be verified after deployment.

## Final release Gate

**Blocked.** The remaining blockers are professional sign-off, six new-route 404s, sitemap/prerender synchronization, live re-read of updated existing routes, image-rights records, and the final technical checks listed above.

No deployment, sitemap submission, IndexNow request, or search-engine indexing request was made.
