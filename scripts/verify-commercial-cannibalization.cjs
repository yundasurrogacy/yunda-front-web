const fs = require('node:fs')
const path = require('node:path')
const process = require('node:process')

const root = process.cwd()
const failures = []

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), 'utf8')
}

function assert(condition, message) {
  if (!condition)
    failures.push(message)
}

const intentMap = JSON.parse(read('data/seo-commercial-intent-map.json'))
const seoRoutes = JSON.parse(read('data/seo-routes.json'))
const vercel = JSON.parse(read('vercel.json'))

// 2026-12-09 page merges (user decision): /benefit -> /surrogate-compensation,
// /surrogate-process -> /journey (ZH -> /zh/surrogacy-process), /eligibility -> /surrogate-requirements.
// This reverses the 2026-07-29 mapping that made /benefit the compensation owner.
const COMPENSATION_URL = '/surrogate-compensation'
const MERGED_REDIRECTS = {
  '/benefit': '/surrogate-compensation',
  '/zh/benefit': '/zh/surrogate-compensation',
  '/surrogate-process': '/journey',
  '/zh/surrogate-process': '/zh/surrogacy-process',
  '/eligibility': '/surrogate-requirements',
  '/zh/eligibility': '/zh/surrogate-requirements',
  '/surrogate-journey': '/journey',
  '/zh/surrogate-journey': '/zh/journey',
}
const RETIRED_PATHS = ['/benefit', '/surrogate-process', '/eligibility']
const SITE = 'https://www.yundasurrogacy.com'

const assignments = Object.entries(intentMap.assignments || {})
// 2026-12-09 batch B: five of the initial 13 supporting blogs were merged with a 301 (data/blog-redirects.json).
const redirectedBlogRoutes = new Set((JSON.parse(read('data/blog-redirects.json')).routes || []).map(item => item.route))
assert(assignments.length >= 8, 'Commercial intent map must include the 8 supporting blogs left after the 2026-12-09 merges.')
assert(
  assignments.every(([slug]) => !redirectedBlogRoutes.has(slug)),
  'A blog merged with a 301 (data/blog-redirects.json) must not stay in the commercial intent map.',
)
assert(
  assignments.every(([, assignment]) =>
    ['/surrogacy-cost', COMPENSATION_URL].includes(assignment.primaryUrl),
  ),
  'Every mapped blog must point to an approved primary commercial URL.',
)
assert(
  intentMap.clusters?.['surrogate-compensation']?.primaryUrl === COMPENSATION_URL,
  `The surrogate-compensation cluster must be owned by ${COMPENSATION_URL}.`,
)

const staticPaths = new Set(seoRoutes.staticPages.map(page => page.loc))
assert(staticPaths.has(COMPENSATION_URL), `${COMPENSATION_URL} must remain in static sitemap routes.`)
assert(
  seoRoutes.staticPages.find(page => page.loc === COMPENSATION_URL)?.priority === 0.9,
  `${COMPENSATION_URL} sitemap priority must be 0.9.`,
)
for (const retired of RETIRED_PATHS)
  assert(!staticPaths.has(retired), `${retired} was merged and must not be a static sitemap route.`)
for (const required of ['/journey', '/surrogate-requirements', '/surrogacy-process'])
  assert(staticPaths.has(required), `${required} must remain in static sitemap routes.`)

const redirectBySource = new Map(vercel.redirects.map(item => [item.source, item]))
for (const [source, destination] of Object.entries(MERGED_REDIRECTS)) {
  const rule = redirectBySource.get(source)
  assert(rule, `vercel.json is missing the redirect for ${source}.`)
  if (!rule)
    continue
  assert(rule.destination === destination, `${source} must redirect to ${destination}, not ${rule.destination}.`)
  assert(rule.statusCode === 301 || rule.permanent === true, `${source} must be a permanent redirect.`)
  assert(!redirectBySource.has(rule.destination), `${source} -> ${rule.destination} forms a redirect chain.`)
}

const sitemapIndex = read('public/sitemap.xml')
assert(
  sitemapIndex.includes(`<loc>${SITE}/sitemap-en.xml</loc>`),
  'public/sitemap.xml is missing the English child sitemap.',
)
assert(
  sitemapIndex.includes(`<loc>${SITE}/sitemap-zh.xml</loc>`),
  'public/sitemap.xml is missing the Chinese child sitemap.',
)

for (const sitemapPath of ['public/sitemap-en.xml', 'public/sitemap-zh.xml']) {
  const sitemap = read(sitemapPath)
  const prefix = sitemapPath.endsWith('sitemap-zh.xml') ? '/zh' : ''
  assert(
    sitemap.includes(`<loc>${SITE}${prefix}${COMPENSATION_URL}</loc>`),
    `${sitemapPath} is missing its compensation URL.`,
  )
  for (const retired of RETIRED_PATHS) {
    assert(
      !sitemap.includes(`${SITE}${prefix}${retired}<`) && !sitemap.includes(`${SITE}${prefix}${retired}"`),
      `${sitemapPath} still lists the merged URL ${prefix}${retired}.`,
    )
  }
}

const htmlSitemap = JSON.parse(read('data/sitemap-data.json'))
const htmlSitemapLinks = Object.values(htmlSitemap.sections || {})
  .flatMap(sections => sections)
  .flatMap(section => section.links || [])
assert(
  htmlSitemapLinks.some(link => link.href === COMPENSATION_URL),
  `HTML sitemap data is missing ${COMPENSATION_URL}.`,
)
for (const retired of RETIRED_PATHS) {
  assert(
    !htmlSitemapLinks.some(link => link.href === retired || link.href === `/zh${retired}`),
    `HTML sitemap data still lists the merged URL ${retired}.`,
  )
}

const retiredLinkPattern = /['"`]\/(?:zh\/)?(?:benefit|surrogate-process|eligibility)['"`#?]/
const mainCompensationLinkFiles = [
  'components/base/AppFooter.vue',
  'components/base/SideMenu.vue',
  'components/be-surrogate/BeSurrogateApplyView.vue',
  'pages/be-surrogate/index.vue',
  'pages/surrogates.vue',
  'pages/(surrogacy)/journey.vue',
  'components/surrogacy/referral/CompensationSection.vue',
  'scripts/generate-html-sitemap.cjs',
]
for (const relativePath of mainCompensationLinkFiles) {
  assert(
    /['"]\/surrogate-compensation['"]/.test(read(relativePath)),
    `${relativePath} must link to ${COMPENSATION_URL}.`,
  )
}
const noRetiredLinkFiles = [
  ...mainCompensationLinkFiles,
  'app.vue',
  'pages/blog/[id].vue',
  'pages/(surrogacy)/referral.vue',
  'pages/(parents)/surrogacy-process.vue',
  'pages/(surrogate-resources)/surrogate-compensation.vue',
  'pages/(surrogate-resources)/surrogate-requirements.vue',
]
for (const relativePath of noRetiredLinkFiles)
  assert(!retiredLinkPattern.test(read(relativePath)), `${relativePath} still links to a merged URL.`)
for (const removedPage of [
  'pages/(surrogacy)/benefit.vue',
  'pages/(surrogacy)/eligibility.vue',
  'pages/(surrogate-resources)/surrogate-process.vue',
]) {
  assert(!fs.existsSync(path.join(root, removedPage)), `${removedPage} was merged and must not exist.`)
}

const outputRoot = path.join(root, '.output', 'public')
if (fs.existsSync(outputRoot)) {
  assert(
    fs.existsSync(path.join(outputRoot, 'surrogate-compensation', 'index.html')),
    `Missing prerendered ${COMPENSATION_URL}.`,
  )
  assert(
    fs.existsSync(path.join(outputRoot, 'zh', 'surrogate-compensation', 'index.html')),
    `Missing prerendered /zh${COMPENSATION_URL}.`,
  )
  for (const retired of RETIRED_PATHS) {
    const slug = retired.slice(1)
    assert(!fs.existsSync(path.join(outputRoot, slug, 'index.html')), `Merged URL ${retired} must not be prerendered.`)
    assert(!fs.existsSync(path.join(outputRoot, 'zh', slug, 'index.html')), `Merged URL /zh${retired} must not be prerendered.`)
  }
  for (const [slug, assignment] of assignments) {
    const htmlPath = path.join(outputRoot, 'blog', slug, 'index.html')
    assert(fs.existsSync(htmlPath), `Missing prerendered mapped blog: /blog/${slug}`)
    if (!fs.existsSync(htmlPath))
      continue

    const html = fs.readFileSync(htmlPath, 'utf8')
    assert(html.includes('data-seo-commercial-intent'), `/blog/${slug} is missing the commercial-intent guide block.`)
    assert(html.includes(`href="${assignment.primaryUrl}"`), `/blog/${slug} does not link to ${assignment.primaryUrl}.`)
  }
}

if (failures.length) {
  console.error('Commercial cannibalization verification failed:')
  for (const failure of failures)
    console.error(`- ${failure}`)
  process.exit(1)
}

console.log(`Commercial cannibalization verification passed (${assignments.length} mapped blogs).`)
