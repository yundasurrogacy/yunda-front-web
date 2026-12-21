#!/usr/bin/env node
/**
 * Verify the blog trust template (tickets TM-1 to TM-5) in the prerendered
 * output. Runs after a build as part of `npm run seo:finalize-build`.
 *
 * Usage: node scripts/verify-blog-trust.cjs [--output .output/public] [--trust data/blog-trust.json]
 *
 * Checks every prerendered blog detail page (/blog/<route> and /zh/blog/<route>):
 * - TM-1: the BlogPosting author is the Organization "Yunda Surrogacy" (with url
 *   and logo), the visible byline is the full brand, and no Person "yunda" remains;
 * - TM-2: the "Updated" label renders only for routes with contentCheckedDate,
 *   and dateModified is that date, or datePublished when there is none;
 * - TM-3: reviewedBy and the reviewer block appear only for routes with a review;
 * - TM-4: routes with sources render the sources block (links open in a new tab
 *   with rel="noopener noreferrer") and list each source in the JSON-LD citation;
 * - TM-5: the YMYL disclaimer appears on routes with "ymyl": true and on posts
 *   in a YMYL category.
 * The data rules below must stay in step with pages/blog/[id].vue.
 */
const fs = require('node:fs')
const path = require('node:path')
const process = require('node:process')

const ROOT = process.cwd()

function argValue(name, fallback) {
  const index = process.argv.indexOf(name)
  return index >= 0 && process.argv[index + 1] ? path.resolve(process.argv[index + 1]) : fallback
}

const OUTPUT_DIR = argValue('--output', path.join(ROOT, '.output', 'public'))
const TRUST_PATH = argValue('--trust', path.join(ROOT, 'data', 'blog-trust.json'))

const BRAND = 'Yunda Surrogacy'
const BYLINE = {
  en: 'Yunda Surrogacy',
  zh: 'Yunda Surrogacy（孕达代孕）',
}
const DISCLAIMER = {
  en: 'This article is general educational information, not medical, legal, tax or financial advice. Decisions belong to your treating clinic, your independent attorney or another licensed professional. Yunda Surrogacy provides education, coordination and case-management support.',
  zh: '本文为一般性教育信息，不构成医疗、法律、税务或财务建议。相关决定应由您的主治诊所、您的独立律师或其他持牌专业人士作出。Yunda Surrogacy（孕达代孕）提供教育、协调和个案管理支持。',
}
// BlogPosting articleSection values of the YMYL CMS categories (EN label or raw CMS value).
const YMYL_SECTIONS = new Set([
  'Medical & Health Related',
  'Legal & Regulatory Related',
  'Egg & Sperm Donation',
  'Insurance & Financing',
  '医学健康相关',
  '医疗健康相关',
  '法律法规相关',
  '保险与融资相关',
  '捐精捐卵相关',
])
// A reviewer named Kayla Luo may only be shown for industry process and editorial review.
const RESTRICTED_REVIEWER = /kayla/i
const MEDICAL_OR_LEGAL = /medical|clinical|physician|doctor|\bm\.?d\b|nurse|legal|attorney|lawyer|\bj\.?d\b|医学|医疗|医生|法律|律师/i

const failures = new Map()
let failureCount = 0

function fail(check, message) {
  failureCount++
  if (!failures.has(check))
    failures.set(check, [])
  failures.get(check).push(message)
}

// ---------------------------------------------------------------------------
// Trust data (same normalisation as pages/blog/[id].vue, plus data errors)
// ---------------------------------------------------------------------------

function isRecord(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function toIsoDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value))
    return ''
  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value ? value : ''
}

function toTrimmedString(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function isHttpUrl(value) {
  return /^https?:\/\//i.test(value)
}

function loadTrust() {
  if (!fs.existsSync(TRUST_PATH)) {
    fail('data', `trust data missing: ${path.relative(ROOT, TRUST_PATH)}`)
    return {}
  }

  let raw
  try {
    raw = JSON.parse(fs.readFileSync(TRUST_PATH, 'utf8'))
  }
  catch (error) {
    fail('data', `trust data is not valid JSON: ${error.message}`)
    return {}
  }

  if (!isRecord(raw)) {
    fail('data', 'trust data must be an object keyed by route_id')
    return {}
  }

  const trust = {}
  for (const [route, value] of Object.entries(raw)) {
    if (!isRecord(value)) {
      fail('data', `${route}: entry must be an object`)
      continue
    }

    if (value.contentCheckedDate !== undefined && !toIsoDate(value.contentCheckedDate))
      fail('data', `${route}: contentCheckedDate must be YYYY-MM-DD, got ${JSON.stringify(value.contentCheckedDate)}`)
    if (value.ymyl !== undefined && typeof value.ymyl !== 'boolean')
      fail('data', `${route}: ymyl must be true or false`)
    if (value.sources !== undefined && !Array.isArray(value.sources))
      fail('data', `${route}: sources must be an array`)

    const sources = []
    for (const [index, source] of (Array.isArray(value.sources) ? value.sources : []).entries()) {
      const item = isRecord(source) ? source : {}
      const label = toTrimmedString(item.label)
      const url = toTrimmedString(item.url)
      if (!label || !isHttpUrl(url)) {
        fail('data', `${route}: sources[${index}] needs a label and an http(s) url (the page drops it)`)
        continue
      }
      if (item.checked !== undefined && !toIsoDate(item.checked))
        fail('data', `${route}: sources[${index}].checked must be YYYY-MM-DD`)
      sources.push({ label, url, checked: toIsoDate(item.checked) })
    }

    let review = null
    if (value.review !== undefined && value.review !== null) {
      const reviewName = isRecord(value.review) ? toTrimmedString(value.review.name) : ''
      if (!reviewName) {
        fail('data', `${route}: review must be null or an object with a name`)
      }
      else {
        review = {
          name: reviewName,
          role: toTrimmedString(value.review.role),
          credential: toTrimmedString(value.review.credential),
          scope: toTrimmedString(value.review.scope),
          date: toIsoDate(value.review.date),
        }
        const described = [review.role, review.credential, review.scope].join(' ')
        if (RESTRICTED_REVIEWER.test(review.name) && MEDICAL_OR_LEGAL.test(described))
          fail('data', `${route}: ${review.name} may only be shown for industry process and editorial review, not medical or legal review`)
      }
    }

    trust[route] = {
      contentCheckedDate: toIsoDate(value.contentCheckedDate),
      ymyl: value.ymyl === true,
      sources,
      review,
    }
  }

  return trust
}

const EMPTY_TRUST = { contentCheckedDate: '', ymyl: false, sources: [], review: null }

// ---------------------------------------------------------------------------
// HTML helpers
// ---------------------------------------------------------------------------

function decodeEntities(value) {
  return String(value)
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;|&apos;/g, '\'')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
}

function plainText(html) {
  return decodeEntities(String(html).replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim()
}

function getAttribute(attrs, name) {
  const match = attrs.match(new RegExp(`\\s${name}\\s*=\\s*(["'])([\\s\\S]*?)\\1`, 'i'))
  return match ? decodeEntities(match[2]).trim() : ''
}

function hasNoindex(html) {
  return /<meta[^>]+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)
}

function hasMarker(html, name) {
  return html.includes(`data-blog-trust="${name}"`)
}

function collectNodes(data, nodes) {
  if (Array.isArray(data)) {
    data.forEach(item => collectNodes(item, nodes))
    return
  }
  if (!isRecord(data))
    return
  if (Array.isArray(data['@graph']))
    collectNodes(data['@graph'], nodes)
  nodes.push(data)
}

function parseJsonLd(html, label) {
  const nodes = []
  for (const match of html.matchAll(/<script\s[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      collectNodes(JSON.parse(match[1]), nodes)
    }
    catch (error) {
      fail('json-ld', `${label}: JSON-LD does not parse (${error.message})`)
    }
  }
  return nodes
}

function hasType(node, type) {
  const value = node['@type']
  return Array.isArray(value) ? value.includes(type) : value === type
}

function containsKey(value, key) {
  if (Array.isArray(value))
    return value.some(item => containsKey(item, key))
  if (!isRecord(value))
    return false
  return Object.prototype.hasOwnProperty.call(value, key) || Object.values(value).some(item => containsKey(item, key))
}

function asArray(value) {
  if (value === undefined || value === null)
    return []
  return Array.isArray(value) ? value : [value]
}

// ---------------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------------

function listBlogPages(relativeDir, locale) {
  const dir = path.join(OUTPUT_DIR, relativeDir)
  if (!fs.existsSync(dir))
    return []

  return fs.readdirSync(dir, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && entry.name !== 'page')
    .map((entry) => {
      let route = entry.name
      try {
        route = decodeURIComponent(entry.name)
      }
      catch {}
      return {
        locale,
        route,
        label: `/${relativeDir}/${entry.name}`,
        file: path.join(dir, entry.name, 'index.html'),
      }
    })
    .filter(page => fs.existsSync(page.file))
}

const stats = {
  pages: { en: 0, zh: 0 },
  postings: 0,
  noSchemaNoindex: 0,
  updatedLabels: 0,
  sourcesBlocks: 0,
  reviewerBlocks: 0,
  disclaimers: 0,
}

function checkPage(page, trust) {
  const html = fs.readFileSync(page.file, 'utf8')
  const record = trust[page.route] || EMPTY_TRUST
  const label = page.label
  stats.pages[page.locale]++

  // TM-1: visible byline
  const bylineMatch = html.match(/data-blog-trust="byline"[^>]*>([^<]*)</)
  if (!bylineMatch) {
    fail('template', `${label}: byline marker missing (page not rendered by the current blog template?)`)
    return
  }
  const byline = plainText(bylineMatch[1])
  if (byline !== BYLINE[page.locale])
    fail('author', `${label}: visible byline is "${byline}", expected "${BYLINE[page.locale]}"`)

  if (/"@type"\s*:\s*"Person"\s*,\s*"name"\s*:\s*"\s*yunda\s*"/i.test(html))
    fail('author', `${label}: JSON-LD still declares a Person named "yunda"`)

  const nodes = parseJsonLd(html, label)
  const posting = nodes.find(node => hasType(node, 'BlogPosting'))
  const webpage = nodes.find(node => hasType(node, 'WebPage'))

  if (posting) {
    stats.postings++
    const author = posting.author
    if (!isRecord(author) || !hasType(author, 'Organization') || author.name !== BRAND)
      fail('author', `${label}: BlogPosting author is ${JSON.stringify(author)}, expected the Organization "${BRAND}"`)
    else if (!isHttpUrl(String(author.url || '')) || !author.logo)
      fail('author', `${label}: BlogPosting author Organization needs url and logo`)
  }
  else if (hasNoindex(html)) {
    stats.noSchemaNoindex++
  }
  else {
    fail('json-ld', `${label}: indexable blog page has no BlogPosting JSON-LD`)
  }

  // TM-2: content-checked date
  const updatedMatch = html.match(/data-blog-trust="updated"[\s\S]*?<time\b([^>]*)>/)
  if (record.contentCheckedDate) {
    if (!updatedMatch)
      fail('updated', `${label}: contentCheckedDate ${record.contentCheckedDate} is set but the Updated label is missing`)
    else if (getAttribute(updatedMatch[1], 'datetime') !== record.contentCheckedDate)
      fail('updated', `${label}: Updated label datetime does not match contentCheckedDate ${record.contentCheckedDate}`)
    else
      stats.updatedLabels++
  }
  else if (hasMarker(html, 'updated')) {
    fail('updated', `${label}: Updated label rendered without contentCheckedDate`)
  }

  for (const node of [posting, webpage].filter(Boolean)) {
    const expected = record.contentCheckedDate || posting?.datePublished
    if (expected && node.dateModified !== expected)
      fail('updated', `${label}: ${node['@type']} dateModified is ${JSON.stringify(node.dateModified)}, expected ${expected}${record.contentCheckedDate ? ' (contentCheckedDate)' : ' (datePublished; no contentCheckedDate)'}`)
  }

  // TM-3: reviewer
  const schemaHasReviewedBy = nodes.some(node => containsKey(node, 'reviewedBy'))
  const reviewerBlock = hasMarker(html, 'reviewer')
  if (record.review) {
    if (!reviewerBlock)
      fail('reviewer', `${label}: review record exists but the reviewer block is missing`)
    else
      stats.reviewerBlocks++
    if (posting || webpage) {
      const reviewedBy = asArray(webpage?.reviewedBy || posting?.reviewedBy)
      if (!reviewedBy.some(item => isRecord(item) && item.name === record.review.name))
        fail('reviewer', `${label}: JSON-LD reviewedBy does not name ${record.review.name}`)
    }
  }
  else {
    if (schemaHasReviewedBy)
      fail('reviewer', `${label}: JSON-LD has reviewedBy but data/blog-trust.json has no review for this route`)
    if (reviewerBlock)
      fail('reviewer', `${label}: reviewer block rendered without a review record`)
  }

  // TM-4: sources
  const sourceLinks = [...html.matchAll(/<a(\s[^>]*data-blog-trust-source[^>]*)>/gi)].map(match => ({
    href: getAttribute(match[1], 'href'),
    target: getAttribute(match[1], 'target'),
    rel: getAttribute(match[1], 'rel').split(/\s+/),
  }))
  if (record.sources.length) {
    if (!hasMarker(html, 'sources')) {
      fail('sources', `${label}: route has ${record.sources.length} sources but the sources block is missing`)
    }
    else {
      stats.sourcesBlocks++
      for (const source of record.sources) {
        const link = sourceLinks.find(item => item.href === source.url)
        if (!link)
          fail('sources', `${label}: source link missing: ${source.url}`)
        else if (link.target !== '_blank' || !link.rel.includes('noopener') || !link.rel.includes('noreferrer'))
          fail('sources', `${label}: source link needs target="_blank" rel="noopener noreferrer": ${source.url}`)
      }
    }

    if (posting) {
      const citations = asArray(posting.citation)
      for (const source of record.sources) {
        if (!citations.some(item => isRecord(item) && item.url === source.url))
          fail('sources', `${label}: BlogPosting citation is missing ${source.url}`)
      }
    }
  }
  else if (hasMarker(html, 'sources') || sourceLinks.length) {
    fail('sources', `${label}: sources block rendered without sources in data/blog-trust.json`)
  }

  // TM-5: YMYL disclaimer
  const disclaimerRequired = record.ymyl || Boolean(posting && YMYL_SECTIONS.has(posting.articleSection))
  const disclaimerMatch = html.match(/data-blog-trust="ymyl-disclaimer"[^>]*>([\s\S]*?)<\/p>/)
  if (disclaimerMatch) {
    stats.disclaimers++
    if (plainText(disclaimerMatch[1]) !== DISCLAIMER[page.locale])
      fail('ymyl', `${label}: YMYL disclaimer text differs from the standard ${page.locale.toUpperCase()} line`)
  }
  else if (disclaimerRequired) {
    fail('ymyl', `${label}: YMYL disclaimer missing (${record.ymyl ? 'ymyl: true' : `category ${posting.articleSection}`})`)
  }
}

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------

const trust = loadTrust()
const pages = [...listBlogPages('blog', 'en'), ...listBlogPages(path.join('zh', 'blog'), 'zh')]

if (!pages.length)
  fail('output', `no prerendered blog detail pages under ${path.relative(ROOT, OUTPUT_DIR) || OUTPUT_DIR}`)

const enRoutes = new Set(pages.filter(page => page.locale === 'en').map(page => page.route))
for (const route of Object.keys(trust)) {
  if (!enRoutes.has(route))
    fail('data', `${route}: listed in data/blog-trust.json but /blog/${route} was not prerendered`)
}

pages.forEach(page => checkPage(page, trust))

const trustRoutes = Object.values(trust)
console.warn(`[verify-blog-trust] blog pages checked: ${pages.length} (en ${stats.pages.en}, zh ${stats.pages.zh}); BlogPosting nodes: ${stats.postings}; noindex pages without schema: ${stats.noSchemaNoindex}`)
console.warn(`[verify-blog-trust] trust data routes: ${trustRoutes.length} (sources ${trustRoutes.filter(item => item.sources.length).length}, ymyl ${trustRoutes.filter(item => item.ymyl).length}, contentCheckedDate ${trustRoutes.filter(item => item.contentCheckedDate).length}, review ${trustRoutes.filter(item => item.review).length})`)
console.warn(`[verify-blog-trust] rendered: Updated labels ${stats.updatedLabels}, sources blocks ${stats.sourcesBlocks}, reviewer blocks ${stats.reviewerBlocks}, YMYL disclaimers ${stats.disclaimers}`)

if (failureCount) {
  for (const [check, messages] of failures) {
    console.error(`[verify-blog-trust] FAIL ${check} (${messages.length}):`)
    messages.slice(0, 15).forEach(message => console.error(`  - ${message}`))
    if (messages.length > 15)
      console.error(`  … and ${messages.length - 15} more`)
  }
  console.error(`[verify-blog-trust] FAILED with ${failureCount} problem(s).`)
  process.exitCode = 1
}
else {
  console.warn('[verify-blog-trust] PASS: author entity, content-checked dates, reviewer, sources and YMYL disclaimer are consistent with data/blog-trust.json.')
}
