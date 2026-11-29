# Stage 10 Professional Review and Pre-Publish Check

- Date: November 28, 2026
- Market: United States
- Language: English
- Scope: `new-york-surrogacy-guide`, `embryo-transfer-and-success-factors`
- CMS source: `https://yunda-admin-system.yundasurrogacy.com/api/blog`
- Execution boundary: CMS content cleanup and read-only pre-publish validation only
- Deployment: not performed
- Index submission: not performed

## Content changes completed

| Route | CMS ID | Completed change | Read-back |
|---|---:|---|---|
| `/blog/new-york-surrogacy-guide` | 191 | Removed the visible internal linking suggestions table. Preserved the public internal links and New York source table. | Passed |
| `/blog/embryo-transfer-and-success-factors` | 192 | Replaced the generic outcome lead with a direct answer. Clarified that singleton live-birth delivery is a separate reporting distinction rather than a CDC glossary definition. | Passed |

Record: `2026-11-28-stage10-cms-content-cleanup-after.json`

## Professional review status

| Review area | New York guide | Embryo transfer guide | Status |
|---|---|---|---|
| Legal accuracy | New York surrogacy attorney must review Article 5-C, eligibility, agreement enforceability, parentage, venue, international cases, and current statutory wording. | Not applicable to the main legal scope. | Pending |
| Medical accuracy | Insurance and medical coverage statements require review by the relevant insurance and medical professionals. | IVF physician or qualified reproductive-medicine professional must review treatment, transfer, laboratory, medication, and outcome language. | Pending |
| Genetics | Review any PGT-A, mosaic, no-result, and counseling language when retained for publication. | Genetic counselor or IVF physician should confirm the PGT-A explanation and testing limitations. | Pending |
| Editorial and GEO | Direct answers, FAQ structure, sources, CTA, role boundaries, and citation-ready passages checked. | Direct answers, FAQ structure, sources, CTA, role boundaries, and citation-ready passages checked. | Passed with professional review pending |

The CMS `reference_author` remains `Yunda Surrogacy`. The blog template displays Kayla Luo as the general reviewer and emits her in `reviewedBy` structured data. This record does not treat that general editorial display as a New York legal review or medical review.

## Page-level checks

| Check | New York guide | Embryo transfer guide |
|---|---|---|
| CMS route and ID | Passed, ID 191 | Passed, ID 192 |
| English title and Meta description | Passed, 48-character title and 139-character description | Passed, 49-character title and 150-character description |
| Page H1 | Template outputs one H1 from `en_title` | Template outputs one H1 from `en_title` |
| CMS Markdown residue | None detected | None detected |
| Visible internal editorial table | Removed | None found |
| Public source links | 31 | 15 |
| Intended-parent CTA | `/be-parents` present | `/be-parents` present |
| Canonical and robots logic | Present in source, English page defaults to index/follow | Present in source, English page defaults to index/follow |
| Structured data logic | BlogPosting, WebPage, BreadcrumbList, conditional FAQPage | BlogPosting, WebPage, BreadcrumbList, conditional FAQPage |
| Cover image | CMS cover empty, template fallback image used | CMS cover empty, template fallback image used |

## Production verification

| URL | HTTP result on November 28, 2026 | Status |
|---|---:|---|
| `https://www.yundasurrogacy.com/blog/new-york-surrogacy-guide` | 404 | Blocked until deployment |
| `https://www.yundasurrogacy.com/blog/embryo-transfer-and-success-factors` | 404 | Blocked until deployment |
| `https://www.yundasurrogacy.com/zh/blog/new-york-surrogacy-guide` | 404 | No Chinese CMS body and no deployment |
| `https://www.yundasurrogacy.com/zh/blog/embryo-transfer-and-success-factors` | 404 | No Chinese CMS body and no deployment |

The current production English sitemap does not contain either new route. The current local sitemap cache also predates the CMS records. This check intentionally leaves the site and index state unchanged.

## Gate decision

**Final publish Gate: blocked.**

Blocking conditions are:

1. Named New York legal review is pending for the New York guide.
2. Named IVF and related professional review is pending for the embryo transfer guide.
3. The production site and sitemap do not yet contain the two CMS routes.
4. The CMS does not expose a published-status field, so the record must be treated as content present in CMS with publication state requiring deployment verification.

## Next release prerequisites

- Record the actual New York attorney review and any required edits.
- Record the IVF, embryology, and genetics review status for the embryo guide.
- Confirm whether the template’s Kayla Luo reviewer display should remain for these pages.
- After approval, regenerate sitemap and prerender data, build the site, deploy, and then recheck status code, title, description, canonical, robots, H1, JSON-LD, internal links, and mobile rendering.
- Submit indexing only after the deployed URLs return 200 and the post-deployment checks pass.

## Preserved snapshots

- `seo-project/05-content/source-snapshots/2026-11-28-stage10-professional-review-before/cms-current.json`
- `seo-project/05-content/source-snapshots/2026-11-28-p2-new-york-embryo-cms-before-editorial-cleanup/cms-before.json`
