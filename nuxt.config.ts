// https://nuxt.com/docs/api/configuration/nuxt-config
import process from 'node:process'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import blogRedirects from './data/blog-redirects.json'
import seoRoutes from './data/seo-routes.json'
import zhMissingBlogs from './data/zh-missing-blogs.json'

const zhMissingManifest = zhMissingBlogs as {
  signalReliable?: boolean
  totalBlogPosts?: number
  routes?: string[]
}

if (zhMissingManifest.signalReliable === false)
  throw new Error('data/zh-missing-blogs.json is not authoritative. Run npm run sitemap:xml before building.')

const zhMissingBlogRouteSet = new Set(zhMissingManifest.routes ?? [])

// 2026-12-09 batch B blog merges: real 301s live in vercel.json. These posts stay
// in the CMS but are never prerendered, listed or paginated.
const redirectedBlogs = (blogRedirects as { routes?: Array<{ route: string, to: string, zhTo: string }> }).routes ?? []
const redirectedBlogPaths = new Set(redirectedBlogs.flatMap(item => [`/blog/${item.route}`, `/zh/blog/${item.route}`]))

const blogApiRetries = Math.max(1, Number.parseInt(process.env.BLOG_API_RETRIES || '3', 10))

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

async function fetchBlogApi(url: string) {
  let lastError: unknown
  for (let attempt = 1; attempt <= blogApiRetries; attempt++) {
    try {
      return await fetch(url)
    }
    catch (error) {
      lastError = error
      if (attempt === blogApiRetries)
        throw error
      const delayMs = Math.min(4000, 500 * (2 ** (attempt - 1)))
      console.warn(`Blog API request failed (attempt ${attempt}/${blogApiRetries}); retrying in ${delayMs}ms`, error)
      await sleep(delayMs)
    }
  }
  throw lastError
}

async function fetchBlogEntries() {
  const blogCachePath = fileURLToPath(new URL('./data/blog-sitemap-cache.json', import.meta.url))
  if (fs.existsSync(blogCachePath)) {
    const cache = JSON.parse(fs.readFileSync(blogCachePath, 'utf8'))
    if (Array.isArray(cache?.blogs) && cache.blogs.length) {
      console.warn(`Nuxt config: reused ${cache.blogs.length} blog items from XML sitemap cache.`)
      return cache.blogs
        .map((blog: any) => {
          const slug = String(blog?.slug || '').trim()
          if (!slug)
            return null
          return {
            loc: `/blog/${slug}`,
            lastmod: blog?.lastmod,
            priority: 0.6,
            hasZhContent: blog?.hasZhContent !== false,
          }
        })
        .filter(Boolean)
    }
  }

  const urls = [
    process.env.BLOG_SLUGS_API_URL || 'https://yunda-admin-system.yundasurrogacy.com/api/blog/slugs?limit=2000',
    'https://yunda-admin-system.yundasurrogacy.com/api/blog?limit=2000',
  ]

  try {
    let data: any = null

    for (const url of urls) {
      const response = await fetchBlogApi(url)
      if (!response.ok)
        continue

      data = await response.json()
      if (data?.blogs && Array.isArray(data.blogs))
        break
    }

    if (data?.blogs && Array.isArray(data.blogs)) {
      return data.blogs
        .map((blog: any) => {
          const slug = String(blog?.route_id || blog?.id || '').trim()
          if (!slug)
            return null
          if (!/^[a-z0-9~-]+$/i.test(slug))
            throw new Error(`Unsafe blog route_id "${slug}". Fix it in the CMS before building.`)
          const loc = `/blog/${slug}`
          return {
            loc,
            lastmod: blog?.updated_at || blog?.created_at,
            priority: 0.6,
            hasZhContent: !zhMissingBlogRouteSet.has(`/zh${loc}`),
          }
        })
        .filter(Boolean)
    }
  }
  catch (error) {
    console.error('Error fetching blog entries for prerender/sitemap:', error)
    throw error
  }

  throw new Error('Blog API returned no usable blog list; refusing to build incomplete routes.')
}

const staticPages = seoRoutes.staticPages

function toZhPath(loc: string) {
  return loc === '/' ? '/zh' : `/zh${loc}`
}

// 预获取博客条目用于 prerender
const blogEntries = await fetchBlogEntries()
if (
  typeof zhMissingManifest.totalBlogPosts === 'number'
  && zhMissingManifest.totalBlogPosts !== blogEntries.length
) {
  throw new Error(
    `Blog manifest/API count mismatch: manifest=${zhMissingManifest.totalBlogPosts}, API=${blogEntries.length}. `
    + 'Run npm run sitemap:xml and rebuild.',
  )
}
// The manifest count check above uses every CMS post; routes and pagination
// use only the posts that are still served (redirected posts excluded).
const listedBlogEntries = blogEntries.filter((blog: { loc: string }) => !redirectedBlogPaths.has(blog.loc))
const blogRoutes = listedBlogEntries.map((blog: { loc: string }) => blog.loc)
const blogPageSize = 10
const englishBlogPaginationRoutes = Array.from(
  { length: Math.max(0, Math.ceil(listedBlogEntries.length / blogPageSize) - 1) },
  (_, index) => `/blog/page/${index + 2}`,
)
const chineseBlogCount = listedBlogEntries.filter((entry: any) => entry.hasZhContent).length
const chineseBlogPaginationRoutes = Array.from(
  { length: Math.max(0, Math.ceil(chineseBlogCount / blogPageSize) - 1) },
  (_, index) => `/zh/blog/page/${index + 2}`,
)

const legacyRedirectPaths = new Set([
  '/become-a-surrogate-mother',
  '/become-a-surrogay-mother',
  '/become-surrogate',
  '/surrogate-journey',
  '/surrogate-qualification',
  '/surrogacy-price',
  '/zh/become-a-surrogate-mother',
  '/zh/become-a-surrogay-mother',
  '/zh/become-surrogate',
  '/zh/surrogate-journey',
  '/zh/surrogate-qualification',
  '/zh/surrogacy-price',
  '/sitemap.html',
  '/zh/sitemap.html',
  '/be-surrogate-v2',
  '/zh/be-surrogate-v2',
  '/about）',
  '/about%EF%BC%89',
  '/how-much-do-surrogates-make.html',
  '/for-surrogates.html',
  '/parents.html',
  '/services',
  '/zh/services',
  // Real 308s live in vercel.json; never prerender HTML (or meta refresh) for these.
  '/surrogacy-vs-adoption',
  '/zh/surrogacy-vs-adoption',
  '/our-screening-process',
  '/zh/our-screening-process',
  '/eligibility-to-become-a-surrogate',
  '/zh/eligibility-to-become-a-surrogate',
  // 2026-12-09 page merges: real 301s live in vercel.json.
  '/benefit',
  '/zh/benefit',
  '/surrogate-process',
  '/zh/surrogate-process',
  '/eligibility',
  '/zh/eligibility',
])

// 生成英文路由（默认语言，无前缀）
const englishRoutes = [
  ...staticPages.map(page => page.loc),
  ...blogRoutes,
  ...englishBlogPaginationRoutes,
]
// 生成中文路由（带 /zh 前缀）
// 只预渲染有中文内容的博客页；无中文内容的页面由 vercel.json 临时重定向到英文版
const chineseRoutes = [
  ...staticPages.map(page => toZhPath(page.loc)),
  ...listedBlogEntries
    .filter((entry: any) => entry.hasZhContent)
    .map((entry: any) => toZhPath(entry.loc)),
  ...chineseBlogPaginationRoutes,
]
const prerenderRoutes = Array.from(new Set([
  ...englishRoutes,
  ...chineseRoutes,
]))

// 本地调试：网站端 3000，后台 3002；设置 API_PROXY_TARGET=http://localhost:3002 时代理到本地后台
const apiProxyTarget = process.env.API_PROXY_TARGET || process.env.NUXT_PUBLIC_API_BASE || 'https://yunda-admin-system.yundasurrogacy.com'

export default defineNuxtConfig({
  hooks: {
    'pages:extend': function (pages) {
      const blogListFile = fileURLToPath(new URL('./pages/blog/index.vue', import.meta.url))
      pages.push({
        name: 'blog-pagination',
        path: '/blog/page/:page',
        file: blogListFile,
        // 手动添加的路由不会读取 definePageMeta，这里沿用列表页的设置（共用页面实例的 key）。
        meta: { ...pages.find(page => page.file === blogListFile)?.meta },
      })
    },
  },
  // 修复 prerender 时 vite-node-shared 中 baseURL 为 undefined 导致的 "Cannot read properties of undefined (reading 'startsWith')" 错误
  // 参见 https://github.com/nuxt/nuxt/issues/30367
  experimental: {
    appManifest: false,
  },
  devServer: {
    port: 3000,
  },
  vite: {
    server: {
      proxy: {
        '/api': {
          target: apiProxyTarget,
          changeOrigin: true,
          rewrite: (path: string) => path.replace(/^\/api/, '/api'),
          bypass: (req) => {
            const url = req.url || ''
            // 由 Nuxt Nitro 提供的本地 server routes，不走后台代理
            if (url.startsWith('/api/resources/instagram') || url.startsWith('/api/substack.posts'))
              return url
          },
        },
      },
    },
    build: {
      // 启用 CSS 代码分割
      cssCodeSplit: true,
      // 优化 chunk 大小警告阈值
      chunkSizeWarningLimit: 1000,
    },
  },

  ssr: true,
  router: {},
  routeRules: {
    '/services': {
      redirect: { to: '/intended-parents', statusCode: 301 },
    },
    '/zh/services': {
      redirect: { to: '/zh/intended-parents', statusCode: 301 },
    },
    '/surrogacy-vs-adoption': {
      redirect: { to: '/blog/surrogacy-vs-adoption', statusCode: 301 },
    },
    '/zh/surrogacy-vs-adoption': {
      redirect: { to: '/zh/blog/surrogacy-vs-adoption', statusCode: 301 },
    },
    '/success': {
      redirect: { to: '/be-surrogate/success', statusCode: 301 },
    },
    '/zh/success': {
      redirect: { to: '/zh/be-surrogate/success', statusCode: 301 },
    },
    '/surrogate-qualification': {
      redirect: { to: '/be-surrogate', statusCode: 301 },
    },
    '/zh/surrogate-qualification': {
      redirect: { to: '/zh/be-surrogate', statusCode: 301 },
    },
    '/surrogate-journey': {
      redirect: {
        to: '/journey',
        statusCode: 301,
      },
    },
    '/zh/surrogate-journey': {
      redirect: {
        to: '/zh/journey',
        statusCode: 301,
      },
    },
    // 2026-12-09 page merges (dev-server parity; production uses vercel.json).
    '/benefit': {
      redirect: { to: '/surrogate-compensation', statusCode: 301 },
    },
    '/zh/benefit': {
      redirect: { to: '/zh/surrogate-compensation', statusCode: 301 },
    },
    '/surrogate-process': {
      redirect: { to: '/journey', statusCode: 301 },
    },
    '/zh/surrogate-process': {
      redirect: { to: '/zh/surrogacy-process', statusCode: 301 },
    },
    '/eligibility': {
      redirect: { to: '/surrogate-requirements', statusCode: 301 },
    },
    '/zh/eligibility': {
      redirect: { to: '/zh/surrogate-requirements', statusCode: 301 },
    },
    // 2026-12-09 batch B blog merges (dev-server parity; production uses vercel.json).
    ...Object.fromEntries(redirectedBlogs.flatMap(item => [
      [`/blog/${item.route}`, { redirect: { to: item.to, statusCode: 301 } }],
      [`/zh/blog/${item.route}`, { redirect: { to: item.zhTo, statusCode: 301 } }],
    ])),
    '/surrogacy-price': {
      redirect: {
        to: '/surrogacy-cost',
        statusCode: 301,
      },
    },
    '/zh/surrogacy-price': {
      redirect: {
        to: '/zh/surrogacy-cost',
        statusCode: 301,
      },
    },
    '/sitemap.html': {
      redirect: {
        to: '/sitemap',
        statusCode: 301,
      },
    },
    '/zh/sitemap.html': {
      redirect: {
        to: '/zh/sitemap',
        statusCode: 301,
      },
    },
    '/about）': {
      redirect: {
        to: '/about',
        statusCode: 301,
      },
    },
    '/about%EF%BC%89': {
      redirect: {
        to: '/about',
        statusCode: 301,
      },
    },
    '/how-much-do-surrogates-make.html': {
      redirect: {
        to: '/surrogate-compensation',
        statusCode: 301,
      },
    },
    '/for-surrogates.html': {
      redirect: {
        to: '/be-surrogate',
        statusCode: 301,
      },
    },
    '/parents.html': {
      redirect: {
        to: '/intended-parents',
        statusCode: 301,
      },
    },
    '/become-surrogate': {
      redirect: {
        to: '/become-a-surrogate',
        statusCode: 301,
      },
    },
    '/zh/become-surrogate': {
      redirect: {
        to: '/zh/become-a-surrogate',
        statusCode: 301,
      },
    },
    '/become-a-surrogate-mother': {
      redirect: {
        to: '/become-a-surrogate',
        statusCode: 301,
      },
    },
    '/zh/become-a-surrogate-mother': {
      redirect: {
        to: '/zh/become-a-surrogate',
        statusCode: 301,
      },
    },
    '/become-a-surrogay-mother': {
      redirect: {
        to: '/become-a-surrogate',
        statusCode: 301,
      },
    },
    '/zh/become-a-surrogay-mother': {
      redirect: {
        to: '/zh/become-a-surrogate',
        statusCode: 301,
      },
    },
  },
  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: true,
      routes: [
        ...prerenderRoutes,
      ],
      // 约定：页面下非页面文件（多语言、composable 等）统一放在 _ 目录，prerender 忽略所有 /_/ 路径
      ignore: [
        (path: string) => path.includes('/_/'),
        // CMS legacy slugs containing ":" are covered by permanent Vercel
        // redirects. They are never valid current route_ids, so do not let the
        // link crawler recreate their obsolete HTML.
        (path: string) => path.includes(':'),
        (path: string) => zhMissingBlogRouteSet.has(path.replace(/\/+$/, '')),
        (path: string) => legacyRedirectPaths.has(path),
        (path: string) => redirectedBlogPaths.has(path.replace(/\/+$/, '')),
        (path: string) => path === '/be-surrogate/success' || path === '/zh/be-surrogate/success',
      ],
    },
  },

  runtimeConfig: {
    // Instagram Graph API（可选）：配置后可从官方接口同步点赞/评论；见 utils/resources-instagram-posts.ts
    instagramAccessToken: process.env.INSTAGRAM_GRAPH_ACCESS_TOKEN || '',
    instagramUserId: process.env.INSTAGRAM_USER_ID || '',
    instagramFetchEmbed: process.env.INSTAGRAM_FETCH_EMBED === 'true',
    public: {
      siteUrl: 'https://www.yundasurrogacy.com',
      // 本地调试留空则用相对路径 /api（走 vite 代理）；生产需指向后台，未配置时默认 yunda-admin-system
      apiBase: process.env.NUXT_PUBLIC_API_BASE || (process.env.NODE_ENV === 'production' ? 'https://yunda-admin-system.yundasurrogacy.com' : ''),
    },
  },

  app: {
    head: {
      title: 'Yunda Surrogacy | California Surrogacy Agency for Intended Parents',
      titleTemplate: '%s',
      link: [
        // 只 preload 首屏关键字体
        {
          rel: 'preload',
          href: '/fonts/Cormorant-Regular.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: 'anonymous',
        },
        {
          rel: 'preload',
          href: '/images/shared/brand/logo.webp',
          as: 'image',
          type: 'image/webp',
          fetchpriority: 'high',
        },
      ],
      meta: [
        { name: 'google-site-verification', content: 'Uh2lsMPqkFF5_9oUi4wbwUDFB8Csx48Z7v3z2RdMqcQ' },
        { name: 'google-site-verification', content: 'dYqOv8c2hG5P6e-mn45QyFfv1eEahxARgl2Glk2iscY' },
        { name: 'description', content: 'Yunda Surrogacy is a professional cross-border surrogacy agency providing comprehensive US surrogacy services. Expert team, transparent costs, warm support to help you achieve your parenthood dreams.' },
        { name: 'keywords', content: 'surrogacy,US surrogacy,cross-border surrogacy,surrogacy agency,IVF,intended parents,surrogate,surrogacy costs,surrogacy process' },
        { name: 'twitter:site', content: '@YundaSurrogacy' },
      ],
      script: [
        // 延迟加载第三方脚本，避免阻塞渲染；使用 requestIdleCallback 延后到浏览器空闲时加载，
        // 避免 GTM/GA 的 ccm/collect 等请求挂起时导致地址栏持续转圈
        {
          innerHTML: `window.addEventListener('load', function() {
              function loadAnalytics() {
                // Ahrefs Analytics
                var ahrefsScript = document.createElement('script');
                ahrefsScript.async = true;
                ahrefsScript.src = 'https://analytics.ahrefs.com/analytics.js';
                ahrefsScript.setAttribute('data-key', '+XByroCnWa6wxoZnMUVpYg');
                document.head.appendChild(ahrefsScript);
                // Google Tag Manager
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0], j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src= 'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-W6MHCNTV');
                // Google Ads only. GA4 is configured by GTM so it has a single owner.
                var gtagScript = document.createElement('script');
                gtagScript.async = true;
                gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=AW-17913743847';
                document.head.appendChild(gtagScript);
                gtagScript.onload = function() {
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', 'AW-17913743847');
                };
              }
              if ('requestIdleCallback' in window) {
                requestIdleCallback(loadAnalytics, { timeout: 4000 });
              } else {
                setTimeout(loadAnalytics, 2000);
              }
            });`,
          defer: true,
        },
      ],
      noscript: [
        // Facebook Meta Pixel noscript
        { innerHTML: '<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=795952583356142&ev=PageView&noscript=1" alt="" aria-hidden="true" />' },
      ],

    },
  },

  modules: [
    '@unocss/nuxt',
    'shadcn-nuxt',
    '@vueuse/nuxt',
    '@nuxt/eslint',
    '@nuxt/icon',
    '@pinia/nuxt',
    '@nuxtjs/color-mode',
    '@nuxtjs/i18n',
  ],

  icon: {
    // Bundle icon JSON for Node versions that require JSON import attributes.
    serverBundle: {
      externalizeIconsJson: false,
    },
  },

  i18n: {
    lazy: true,
    defaultLocale: 'en',
    strategy: 'prefix_except_default', // 默认语言（en）无前缀，其他语言（zh）有前缀
    locales: [
      { code: 'zh', iso: 'zh-CN', name: '简体中文', file: 'zh.json' },
      { code: 'en', iso: 'en-US', name: 'English', file: 'en.json' },
    ],
    langDir: 'locales/',
    // 完全禁用自动语言检测和重定向，让用户自主选择语言
    detectBrowserLanguage: false,
    // 禁用翻译指令优化，避免问题并在未来版本中被移除
    bundle: {
      optimizeTranslationDirective: false,
    },
  },

  css: [
    '@unocss/reset/tailwind.css',
    '@/assets/css/fonts.css',
    '@/assets/css/colors.css',
    '@/assets/css/yunda-typography.css',
    '@/assets/css/animations.css',
    '@/assets/css/layout.css',
  ],

  colorMode: {
    classSuffix: '',
  },

  features: {
    // For UnoCSS
    inlineStyles: false,
  },

  eslint: {
    config: {
      standalone: false,
    },
  },

  imports: {
    dirs: [
    ],
  },

  compatibilityDate: '2024-12-14',
})
