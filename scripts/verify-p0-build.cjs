#!/usr/bin/env node
/**
 * Verify the generated static artifacts for the two P0 SEO fixes.
 *
 * This runs after cleanup-200.cjs and blocks a build when:
 * - the SPA 200 fallback remains or 404.html is missing/noindex-free;
 * - Chinese-missing routes disagree across the manifest, redirects, sitemaps,
 *   hreflang, or prerendered output;
 * - a valid Chinese blog route is accidentally suppressed;
 * - a blog post merged with a 301 (data/blog-redirects.json) lacks its EN or
 *   ZH redirect, is still listed or prerendered, or is still linked.
 */
const fs = require('node:fs')
const path = require('node:path')
const process = require('node:process')

const ROOT = process.cwd()
const OUTPUT_DIR = path.join(ROOT, '.output', 'public')
const MANIFEST_PATH = path.join(ROOT, 'data', 'zh-missing-blogs.json')
const LEDGER_PATH = path.join(ROOT, 'data', 'vercel-managed-zh-redirects.json')
const VERCEL_PATH = path.join(ROOT, 'vercel.json')
const BLOG_REDIRECTS_PATH = path.join(ROOT, 'data', 'blog-redirects.json')
const SITE = 'https://www.yundasurrogacy.com'

let failures = 0

function pass(message) {
  console.warn(`[verify-p0] ok: ${message}`)
}

function fail(message) {
  failures++
  console.error(`[verify-p0] FAIL: ${message}`)
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'))
}

function routeHtmlPath(route) {
  return path.join(OUTPUT_DIR, route.replace(/^\/+/, ''), 'index.html')
}

function hasNoindex(html) {
  return /<meta[^>]+name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)
}

function locsFromXml(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match =>
    match[1]
      .replace(/&amp;/g, '&')
      .replace(/&apos;/g, '\'')
      .replace(/&quot;/g, '"')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>'),
  )
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

for (const file of [MANIFEST_PATH, LEDGER_PATH, VERCEL_PATH, BLOG_REDIRECTS_PATH]) {
  if (!fs.existsSync(file))
    fail(`required file missing: ${path.relative(ROOT, file)}`)
}

if (failures) {
  process.exitCode = 1
}
else {
  const manifest = readJson(MANIFEST_PATH)
  const ledger = readJson(LEDGER_PATH)
  const vercel = readJson(VERCEL_PATH)
  const missingRoutes = manifest.routes || []
  const missingSet = new Set(missingRoutes)
  // 2026-12-09 batch B: blog posts merged into another page with a 301.
  const blogRedirects = readJson(BLOG_REDIRECTS_PATH).routes || []
  const redirectedRoutes = blogRedirects.map(item => item.route)
  const redirectedPaths = blogRedirects.flatMap(item => [
    { source: `/blog/${item.route}`, destination: item.to },
    { source: `/zh/blog/${item.route}`, destination: item.zhTo },
  ])

  if (manifest.signalReliable !== true)
    fail('Chinese-content manifest is not authoritative')
  else
    pass(`authoritative Chinese-content signal: ${manifest.signal}`)

  if (!manifest.totalBlogPosts || manifest.totalBlogPosts < missingRoutes.length)
    fail(`invalid manifest counts: total=${manifest.totalBlogPosts}, missing=${missingRoutes.length}`)
  else
    pass(`manifest counts: ${manifest.totalBlogPosts} total, ${missingRoutes.length} missing Chinese content`)

  if (missingSet.size !== missingRoutes.length)
    fail('Chinese-missing manifest contains duplicate routes')

  const unsafeRoutes = missingRoutes.filter(route => /[:*?+(){}[\]\\]/.test(route))
  if (unsafeRoutes.length)
    fail(`unsafe Chinese-missing routes: ${unsafeRoutes.join(', ')}`)

  const managedSources = ledger.sources || []
  if (ledger.count !== missingRoutes.length || managedSources.length !== missingRoutes.length)
    fail(`redirect ledger count mismatch: manifest=${missingRoutes.length}, ledger=${ledger.count}`)

  const managedSet = new Set(managedSources)
  const ledgerDiff = [
    ...missingRoutes.filter(route => !managedSet.has(route)),
    ...managedSources.filter(route => !missingSet.has(route)),
  ]
  if (ledgerDiff.length)
    fail(`redirect ledger routes differ from manifest: ${ledgerDiff.slice(0, 4).join(', ')}`)
  else
    pass('redirect ledger exactly matches Chinese-missing manifest')

  const redirectBySource = new Map((vercel.redirects || []).map(redirect => [redirect.source, redirect]))
  for (const route of missingRoutes) {
    const redirect = redirectBySource.get(route)
    const expectedDestination = route.replace(/^\/zh/, '')
    if (!redirect || redirect.permanent !== false || redirect.destination !== expectedDestination)
      fail(`temporary redirect missing or incorrect: ${route} -> ${expectedDestination}`)
  }
  if (!missingRoutes.some(route => !redirectBySource.has(route)))
    pass(`all ${missingRoutes.length} Chinese-missing routes have temporary redirects`)

  const fallback200 = path.join(OUTPUT_DIR, '200.html')
  const fallback404 = path.join(OUTPUT_DIR, '404.html')
  if (fs.existsSync(fallback200))
    fail('static SPA fallback 200.html still exists')
  else
    pass('static SPA fallback 200.html is absent')

  if (!fs.existsSync(fallback404)) {
    fail('404.html is missing')
  }
  else {
    const errorHtml = fs.readFileSync(fallback404, 'utf8')
    if (!hasNoindex(errorHtml))
      fail('404.html does not contain a robots noindex directive')
    else
      pass('404.html exists and contains noindex')
  }

  const zhSitemapPath = path.join(OUTPUT_DIR, 'sitemap-zh.xml')
  const enSitemapPath = path.join(OUTPUT_DIR, 'sitemap-en.xml')
  if (!fs.existsSync(zhSitemapPath) || !fs.existsSync(enSitemapPath)) {
    fail('generated XML sitemaps are missing from static output')
  }
  else {
    const zhXml = fs.readFileSync(zhSitemapPath, 'utf8')
    const enXml = fs.readFileSync(enSitemapPath, 'utf8')
    const zhLocs = locsFromXml(zhXml).filter(loc => loc.includes('/zh/blog/'))
    const enLocs = locsFromXml(enXml).filter(loc => loc.includes('/blog/') && !loc.includes('/zh/blog/'))
    // Posts on the editorial noindex list (data/blog-noindex.json) are left out of both sitemaps.
    // An entry without "locales" covers both languages.
    const noindexEntries = readJson(path.join(ROOT, 'data', 'blog-noindex.json')).routes || []
    const noindexFor = language => noindexEntries
      .filter(item => (item.locales || ['en', 'zh']).includes(language))
      .map(item => item.route)
    const noindexRoutes = noindexFor('en')
    const zhNoindexRoutes = noindexFor('zh')
    // Posts merged with a 301 (data/blog-redirects.json) are left out of both sitemaps as well.
    const zhExcluded = new Set([
      ...missingRoutes,
      ...[...zhNoindexRoutes, ...redirectedRoutes].map(route => `/zh/blog/${route}`),
    ])
    const expectedZhCount = manifest.totalBlogPosts - zhExcluded.size
    const expectedEnCount = manifest.totalBlogPosts - new Set([...noindexRoutes, ...redirectedRoutes]).size
    let redirectedInSitemaps = 0
    for (const { source } of redirectedPaths) {
      const absoluteUrl = `${SITE}${source}`
      for (const [name, xml] of [['sitemap-en.xml', enXml], ['sitemap-zh.xml', zhXml]]) {
        if (xml.includes(`${absoluteUrl}<`) || xml.includes(`${absoluteUrl}"`)) {
          redirectedInSitemaps++
          fail(`redirected blog URL is listed in ${name}: ${source}`)
        }
      }
    }
    if (!redirectedInSitemaps)
      pass(`XML sitemaps exclude all ${redirectedPaths.length} redirected blog URLs`)
    // Every redirect target must be an indexable page: listed in its sitemap,
    // prerendered, and free of robots noindex.
    let badRedirectTargets = 0
    for (const { source, destination } of redirectedPaths) {
      const xml = destination.startsWith('/zh') ? zhXml : enXml
      const targetHtml = routeHtmlPath(destination)
      const problem = !xml.includes(`<loc>${SITE}${destination}</loc>`)
        ? 'is not in its XML sitemap'
        : !fs.existsSync(targetHtml)
            ? 'was not prerendered'
            : hasNoindex(fs.readFileSync(targetHtml, 'utf8')) ? 'is noindex' : ''
      if (problem) {
        badRedirectTargets++
        fail(`redirect target ${destination} (from ${source}) ${problem}`)
      }
    }
    if (!badRedirectTargets)
      pass('all redirect targets are listed in the sitemaps and prerendered without noindex')
    for (const route of noindexRoutes) {
      if (enXml.includes(`<loc>https://www.yundasurrogacy.com/blog/${route}</loc>`))
        fail(`noindex blog route is listed in sitemap-en.xml: /blog/${route}`)
      const htmlPath = routeHtmlPath(`/blog/${route}`)
      if (!fs.existsSync(htmlPath) || !hasNoindex(fs.readFileSync(htmlPath, 'utf8')))
        fail(`noindex blog route is missing robots noindex: /blog/${route}`)
      // hreflang may only point at indexable pages, in the sitemap and in the Chinese page.
      const zhHtmlPath = routeHtmlPath(`/zh/blog/${route}`)
      const alternatePattern = new RegExp(`hreflang="[^"]+"[^>]*href="${SITE}/blog/${route}"|href="${SITE}/blog/${route}"[^>]*hreflang=`)
      if (alternatePattern.test(zhXml) || (fs.existsSync(zhHtmlPath) && alternatePattern.test(fs.readFileSync(zhHtmlPath, 'utf8'))))
        fail(`hreflang points at a noindex page: /blog/${route}`)
    }
    for (const route of zhNoindexRoutes) {
      const htmlPath = routeHtmlPath(`/zh/blog/${route}`)
      if (fs.existsSync(htmlPath) && !hasNoindex(fs.readFileSync(htmlPath, 'utf8')))
        fail(`noindex blog route is missing robots noindex: /zh/blog/${route}`)
    }

    const leaked = missingRoutes.filter(route => zhXml.includes(`<loc>https://www.yundasurrogacy.com${route}</loc>`))
    if (leaked.length)
      fail(`sitemap-zh.xml contains ${leaked.length} Chinese-missing routes`)
    else
      pass('sitemap-zh.xml excludes all Chinese-missing routes')

    let hreflangConflicts = 0
    for (const route of missingRoutes) {
      const enUrl = `https://www.yundasurrogacy.com${route.replace(/^\/zh/, '')}`
      const block = enXml.split('<url>').find(chunk => chunk.includes(`<loc>${enUrl}</loc>`))
      if (block && block.includes('hreflang="zh-CN"'))
        hreflangConflicts++
    }
    if (hreflangConflicts)
      fail(`${hreflangConflicts} English sitemap entries point hreflang at missing Chinese pages`)
    else
      pass('English sitemap omits zh-CN hreflang for Chinese-missing routes')

    if (zhLocs.length !== expectedZhCount)
      fail(`Chinese sitemap blog count=${zhLocs.length}, expected=${expectedZhCount}`)
    else
      pass(`Chinese sitemap contains ${zhLocs.length} indexable blog routes`)

    if (enLocs.length !== expectedEnCount)
      fail(`English sitemap blog count=${enLocs.length}, expected=${expectedEnCount}`)
    else
      pass(`English sitemap contains all ${enLocs.length} blog routes`)

    for (const route of missingRoutes) {
      if (fs.existsSync(routeHtmlPath(route)))
        fail(`Chinese-missing route was prerendered: ${route}`)
    }
    if (!missingRoutes.some(route => fs.existsSync(routeHtmlPath(route))))
      pass('Chinese-missing routes were not prerendered')

    for (const absoluteUrl of zhLocs) {
      const route = new URL(absoluteUrl).pathname
      const htmlPath = routeHtmlPath(route)
      if (!fs.existsSync(htmlPath)) {
        fail(`indexable Chinese route was not prerendered: ${route}`)
        continue
      }
      const html = fs.readFileSync(htmlPath, 'utf8')
      if (hasNoindex(html))
        fail(`indexable Chinese route was accidentally noindexed: ${route}`)
    }
    if (!zhLocs.some((absoluteUrl) => {
      const route = new URL(absoluteUrl).pathname
      const htmlPath = routeHtmlPath(route)
      return !fs.existsSync(htmlPath) || hasNoindex(fs.readFileSync(htmlPath, 'utf8'))
    })) {
      pass('all indexable Chinese blog routes are prerendered without noindex')
    }
  }

  // Public-error guard (2026-12-09, Batch 1 item B1-1g): internal SEO and
  // editorial notes must never reach prerendered HTML or public Markdown again.
  const PUBLIC_ERROR_PATTERNS = [
    /This page owns|Questions covered here|Current URLs stay unchanged|Publication checklist|Review status|Add a named reviewer|review remains required|pending business|before this page goes live|在最终网址确认后/,
    /\b(?:page|article|guide) owns\b|query visibility|The broad query|<h2[^>]*>\s*Internal links\s*<\/h2>/,
    /此处涵盖的问题|这里涵盖的问题|本文拥有|此页面拥有|该页面拥有|本地意图|查询可见性|广义查询|现有 URL 不变/,
  ]
  const publicFiles = []
  const collect = (dir, extensions) => {
    if (!fs.existsSync(dir))
      return
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const entryPath = path.join(dir, entry.name)
      if (entry.isDirectory())
        collect(entryPath, extensions)
      else if (extensions.some(extension => entry.name.endsWith(extension)))
        publicFiles.push(entryPath)
    }
  }
  collect(OUTPUT_DIR, ['.html'])
  collect(path.join(ROOT, 'public'), ['.md'])
  let publicErrorFiles = 0
  for (const file of publicFiles) {
    const content = fs.readFileSync(file, 'utf8')
    const match = PUBLIC_ERROR_PATTERNS.map(pattern => content.match(pattern)).find(Boolean)
    if (match) {
      publicErrorFiles++
      fail(`internal SEO/editorial note "${match[0]}" in ${path.relative(ROOT, file)}`)
    }
  }
  if (!publicErrorFiles)
    pass(`no internal SEO/editorial notes in ${publicFiles.length} HTML and Markdown files`)

  // Batch B blog merges (2026-12-09): every EN and ZH source needs a single-hop
  // 301 in vercel.json, and no sitemap, machine-readable file or built page may
  // still list or link it.
  const redirectFailuresBefore = failures
  const redirectedSourceSet = new Set(redirectedPaths.map(item => item.source))
  const redirectsBySource = new Map()
  for (const redirect of vercel.redirects || [])
    redirectsBySource.set(redirect.source, [...(redirectsBySource.get(redirect.source) || []), redirect])
  for (const item of blogRedirects) {
    if (!/^[a-z0-9~-]+$/i.test(String(item.route || '')))
      fail(`data/blog-redirects.json has an unsafe route: "${item.route}"`)
    for (const target of [item.to, item.zhTo]) {
      if (typeof target !== 'string' || !target.startsWith('/') || target.endsWith('/'))
        fail(`data/blog-redirects.json target must be a site path without a trailing slash: ${item.route} -> ${target}`)
    }
    if (typeof item.zhTo === 'string' && item.zhTo !== '/zh' && !item.zhTo.startsWith('/zh/'))
      fail(`data/blog-redirects.json zhTo must be a Chinese URL: ${item.route} -> ${item.zhTo}`)
  }
  if (redirectedSourceSet.size !== redirectedPaths.length)
    fail('data/blog-redirects.json lists a route more than once')
  for (const { source, destination } of redirectedPaths) {
    const rules = redirectsBySource.get(source) || []
    if (rules.length !== 1) {
      fail(`vercel.json must have exactly one redirect for ${source} (found ${rules.length})`)
      continue
    }
    const [rule] = rules
    if (rule.statusCode !== 301 || rule.destination !== destination)
      fail(`vercel.json redirect must be a 301 ${source} -> ${destination} (found ${rule.statusCode || (rule.permanent ? 308 : 307)} -> ${rule.destination})`)
    for (const target of new Set([destination, rule.destination])) {
      if (redirectsBySource.has(target) || missingSet.has(target) || redirectedSourceSet.has(target))
        fail(`redirect chain: ${source} -> ${target} is itself redirected`)
    }
  }
  const blogRedirectRuleFailures = failures - redirectFailuresBefore
  if (!blogRedirectRuleFailures)
    pass(`vercel.json has single-hop 301s for all ${redirectedPaths.length} redirected EN and ZH blog URLs`)

  // Matches absolute links to a redirected post (EN or ZH), and site-relative
  // links that start after a quote, "=", "(", ">" or whitespace. Case-insensitive,
  // because a wrong-case link would 404 instead of redirecting.
  const redirectedRouteAlternation = redirectedRoutes.map(escapeRegExp).join('|')
  const redirectedLinkPattern = redirectedRoutes.length
    ? new RegExp(
      `(?:https?://(?:www\\.)?yundasurrogacy\\.com|["'=(>\\s])/(?:zh/)?blog/(?:${redirectedRouteAlternation})(?![A-Za-z0-9~-])`,
      'i',
    )
    : null
  const findRedirectedLink = content => (redirectedLinkPattern ? content.match(redirectedLinkPattern)?.[0].replace(/^["'=(>\s]/, '') : null)

  const sitemapDataPath = path.join(ROOT, 'data', 'sitemap-data.json')
  if (fs.existsSync(sitemapDataPath)) {
    const sitemapData = readJson(sitemapDataPath)
    const hrefs = Object.values(sitemapData.sections || {})
      .flatMap(sections => sections)
      .flatMap(section => section.links || [])
      .map(link => String(link.href || '').replace(/\/+$/, ''))
    const listed = hrefs.filter(href => redirectedSourceSet.has(href))
    if (listed.length)
      fail(`HTML sitemap data lists ${listed.length} redirected blog URL(s): ${listed.slice(0, 4).join(', ')}`)
    else
      pass('HTML sitemap data excludes all redirected blog URLs')
  }
  else {
    fail('data/sitemap-data.json is missing')
  }

  const machineReadableFiles = []
  const collectMachineReadable = (dir) => {
    if (!fs.existsSync(dir))
      return
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const entryPath = path.join(dir, entry.name)
      if (entry.isDirectory())
        collectMachineReadable(entryPath)
      else if (/\.(?:md|txt)$/.test(entry.name))
        machineReadableFiles.push(entryPath)
    }
  }
  collectMachineReadable(path.join(ROOT, 'public'))
  const builtLlms = path.join(OUTPUT_DIR, 'llms.txt')
  if (fs.existsSync(builtLlms))
    machineReadableFiles.push(builtLlms)
  let machineReadableHits = 0
  for (const file of machineReadableFiles) {
    const hit = findRedirectedLink(fs.readFileSync(file, 'utf8'))
    if (hit) {
      machineReadableHits++
      fail(`redirected blog URL "${hit}" in ${path.relative(ROOT, file)}`)
    }
  }
  if (!machineReadableHits)
    pass(`no link to a redirected blog URL in ${machineReadableFiles.length} machine-readable files (llms.txt, public Markdown and text)`)

  let prerenderedRedirects = 0
  for (const { source } of redirectedPaths) {
    if (fs.existsSync(routeHtmlPath(source))) {
      prerenderedRedirects++
      fail(`redirected blog URL was prerendered: ${source}`)
    }
  }
  if (!prerenderedRedirects)
    pass('redirected blog URLs were not prerendered')

  const builtHtmlFiles = publicFiles.filter(file => file.startsWith(OUTPUT_DIR) && file.endsWith('.html'))
  const linkingFiles = []
  for (const file of builtHtmlFiles) {
    const hit = findRedirectedLink(fs.readFileSync(file, 'utf8'))
    if (hit)
      linkingFiles.push(`${path.relative(OUTPUT_DIR, file)} -> ${hit}`)
  }
  if (linkingFiles.length) {
    for (const entry of linkingFiles.slice(0, 20))
      fail(`built HTML links to a redirected blog URL: ${entry}`)
    if (linkingFiles.length > 20)
      fail(`${linkingFiles.length - 20} more built HTML file(s) link to redirected blog URLs`)
  }
  else {
    pass(`no link to a redirected blog URL in ${builtHtmlFiles.length} built HTML files`)
  }

  if (failures) {
    console.error(`[verify-p0] ${failures} failure(s); build must not be deployed.`)
    process.exitCode = 1
  }
  else {
    console.warn('[verify-p0] All P0 static-build checks passed.')
  }
}
