import { defineConfig, type DefaultTheme, type SiteConfig } from 'vitepress'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const SITE = 'https://docs.tourtify.com'
const WEBSITE = 'https://tourtify.com'
const APP = 'https://app.tourtify.com'
const TITLE = 'Tourtify Docs'
const DESCRIPTION =
  'Guides and reference for Tourtify, the commission-free booking platform for tour and activity operators: website, tours, bookings, payments, 99 plugins and developer APIs.'

// Grouped like the console's plugin categories (Plugins page), in the same order.
const plugins: DefaultTheme.SidebarItem[] = [
  { text: 'Plugins overview', link: '/plugins/' },
  {
    text: 'Payments',
    collapsed: true,
    items: [
      { text: 'Deposits & instalments', link: '/plugins/deposits' },
      { text: 'Instalment plans', link: '/plugins/instalments' },
      { text: 'Pay by bank transfer', link: '/plugins/bank-transfer' },
      { text: 'Company accounts', link: '/plugins/company-accounts' },
      { text: 'Refund approvals', link: '/plugins/refund-approvals' },
    ],
  },
  {
    text: 'Payment providers',
    collapsed: true,
    items: [
      { text: 'All payment providers', link: '/plugins/payment-providers' },
      { text: 'PayPal', link: '/plugins/paypal' },
      { text: 'Razorpay (India)', link: '/plugins/razorpay' },
      { text: 'Khalti (Nepal)', link: '/plugins/khalti' },
      { text: 'eSewa & Fonepay (Nepal)', link: '/plugins/payments-south-asia' },
      { text: 'Mollie, Square, Revolut, Authorize.Net & Cybersource', link: '/plugins/payments-europe-north-america' },
      { text: 'Mercado Pago & Getnet (Latin America)', link: '/plugins/payments-latin-america' },
      { text: 'Paystack & Flutterwave (Africa)', link: '/plugins/payments-africa' },
      { text: 'Xendit, Midtrans, PayMongo, Opn, Red Dot & KOMOJU (Asia)', link: '/plugins/payments-asia-pacific' },
      { text: 'Tap & iyzico (Middle East, Türkiye)', link: '/plugins/payments-middle-east-turkey' },
    ],
  },
  {
    text: 'Sales',
    collapsed: true,
    items: [
      {
        text: 'Discounts',
        link: '/plugins/discounts',
        collapsed: true,
        items: [
          { text: 'Promo codes', link: '/plugins/promo-codes' },
          { text: 'Group discounts', link: '/plugins/group-discounts' },
          { text: 'Dynamic pricing', link: '/plugins/dynamic-pricing' },
        ],
      },
      { text: 'Sales pipeline', link: '/plugins/sales-pipeline' },
      { text: 'Add-ons & extras', link: '/plugins/add-ons-and-extras' },
      { text: 'Booking & traveller fees', link: '/plugins/booking-fees' },
      { text: 'Gift vouchers', link: '/plugins/gift-vouchers' },
      { text: 'Waitlist', link: '/plugins/waitlist' },
      { text: 'Hotel rooms', link: '/plugins/hotel-booking' },
      { text: 'Travel insurance', link: '/plugins/travel-insurance' },
      { text: 'Quotes & proposals', link: '/plugins/quotes' },
      { text: 'Online contracts', link: '/plugins/contracts' },
      { text: 'Trip planner & packages', link: '/plugins/trip-planner' },
      { text: 'Point of sale', link: '/plugins/point-of-sale' },
      { text: 'Rentals, passes & memberships', link: '/plugins/rentals-and-passes' },
      { text: 'External booking links', link: '/plugins/external-booking-links' },
    ],
  },
  {
    text: 'Marketing',
    collapsed: true,
    items: [
      { text: 'Email automations', link: '/plugins/automations' },
      { text: 'Abandoned checkout recovery', link: '/plugins/abandoned-checkout' },
      { text: 'Email campaigns', link: '/plugins/campaigns' },
      { text: 'Mailchimp & Brevo', link: '/plugins/mailchimp-brevo' },
      { text: 'Google Analytics 4', link: '/plugins/google-analytics' },
      { text: 'Meta Pixel', link: '/plugins/meta-pixel' },
      { text: 'Microsoft Clarity', link: '/plugins/microsoft-clarity' },
      { text: 'Social media', link: '/plugins/social-media' },
      { text: 'Guest surveys (NPS)', link: '/plugins/guest-surveys' },
      { text: 'Repeat-guest rewards', link: '/plugins/repeat-guest-rewards' },
    ],
  },
  {
    text: 'Operations',
    collapsed: true,
    items: [
      { text: 'QR tickets & check-in', link: '/plugins/qr-tickets' },
      { text: 'Resources & tasks', link: '/plugins/resources-and-scheduling' },
      { text: 'Tour guides', link: '/plugins/tour-guides' },
      { text: 'Traveller details', link: '/plugins/traveller-forms' },
      { text: 'Waivers & consent', link: '/plugins/waivers' },
      { text: 'Suppliers & contracts', link: '/plugins/suppliers' },
      { text: 'Trekking & expeditions', link: '/plugins/trekking' },
      { text: 'Self-service changes', link: '/plugins/self-service-changes' },
      { text: 'Document library', link: '/plugins/document-library' },
      { text: 'Fleet maintenance', link: '/plugins/fleet-maintenance' },
      { text: 'Team pay', link: '/plugins/team-pay' },
    ],
  },
  {
    text: 'Accounting',
    collapsed: true,
    items: [
      { text: 'Invoices & e-invoicing', link: '/plugins/invoices' },
      { text: 'Costs & profit', link: '/plugins/costs-and-profit' },
      { text: 'Income & expenses', link: '/plugins/income-and-expenses' },
      { text: 'OTA payout matching', link: '/plugins/ota-payout-matching' },
      { text: 'Xero, QuickBooks, Zoho, Sage, MYOB', link: '/plugins/accounting-sync' },
    ],
  },
  {
    text: 'Communication',
    collapsed: true,
    items: [
      { text: 'Inbox', link: '/plugins/inbox' },
      { text: 'WhatsApp chat button', link: '/plugins/whatsapp-button' },
      { text: 'WhatsApp notifications', link: '/plugins/whatsapp-notifications' },
      { text: 'SMS notifications', link: '/plugins/sms-notifications' },
      { text: 'Live chat widget', link: '/plugins/live-chat' },
      { text: 'Own email server (SMTP)', link: '/plugins/own-email-server' },
    ],
  },
  {
    text: 'Distribution',
    collapsed: true,
    items: [
      { text: 'Channel manager (OTAs)', link: '/plugins/channel-manager' },
      { text: 'Resellers & agents', link: '/plugins/agents' },
      { text: 'Google Things to do', link: '/plugins/google-things-to-do' },
    ],
  },
  {
    text: 'Website',
    collapsed: true,
    items: [
      { text: 'Currency switcher', link: '/plugins/currency-switcher' },
      { text: 'Multilingual website', link: '/plugins/multilingual' },
      { text: 'Mega menus', link: '/plugins/mega-menus' },
      { text: 'AI assistant', link: '/plugins/ai-assistant' },
      { text: 'White label', link: '/plugins/white-label' },
    ],
  },
  {
    text: 'Integrations',
    collapsed: true,
    items: [
      { text: 'AI app connections (MCP)', link: '/plugins/mcp' },
      { text: 'Public API', link: '/plugins/public-api' },
      { text: 'Webhooks', link: '/plugins/webhooks' },
    ],
  },
]

// Each area keeps its own sidebar, so a page's navigation stays short: the user guide, the plugin catalogue and the
// developer reference. The top navigation links the three.
const guide: DefaultTheme.SidebarItem[] = [
  {
    text: 'Get started',
    items: [
      { text: 'Introduction', link: '/get-started/introduction' },
      { text: 'Quick start', link: '/get-started/quick-start' },
      { text: 'Your console', link: '/get-started/console-overview' },
      { text: 'Plans & billing', link: '/get-started/plans-and-billing' },
      { text: 'Move from WordPress', link: '/get-started/import-from-wordpress' },
      { text: 'Move from another booking system', link: '/get-started/import-customers-and-bookings' },
      { text: 'Saved list views', link: '/get-started/saved-list-views' },
    ],
  },
  {
    text: 'Tours',
    items: [
      { text: 'Create a tour', link: '/tours/create-a-tour' },
      { text: 'Itinerary & content', link: '/tours/itinerary-and-content' },
      { text: 'Pricing', link: '/tours/pricing' },
      { text: 'Departures & availability', link: '/tours/departures-and-availability' },
      { text: 'Booking modes', link: '/tours/booking-modes' },
      { text: 'Destinations & categories', link: '/tours/destinations-and-categories' },
      { text: 'Places', link: '/tours/places' },
      { text: 'Taxes', link: '/tours/taxes' },
      { text: 'Import a tour from a URL', link: '/tours/import-a-tour' },
    ],
  },
  {
    text: 'Bookings & customers',
    items: [
      { text: 'Bookings', link: '/bookings/bookings' },
      { text: 'Manual bookings', link: '/bookings/manual-bookings' },
      { text: 'Checkout experience', link: '/bookings/checkout' },
      { text: 'Payments', link: '/bookings/payments' },
      { text: 'Refunds & cancellations', link: '/bookings/refunds-and-cancellations' },
      { text: 'Disputes, approvals, FX & TCS', link: '/bookings/finance-controls' },
      { text: 'Manifests & check-in', link: '/bookings/manifests-and-check-in' },
      { text: 'Enquiries', link: '/bookings/enquiries' },
      { text: 'Customers & traveller portal', link: '/bookings/customers' },
      { text: 'Complaints', link: '/bookings/complaints' },
      { text: 'Reviews', link: '/bookings/reviews' },
      { text: 'Emails', link: '/bookings/emails' },
      { text: 'Reports', link: '/bookings/reports' },
      { text: 'Sales insights', link: '/bookings/sales-insights' },
    ],
  },
  {
    text: 'Website',
    items: [
      { text: 'Pages & blog', link: '/website/pages-and-blog' },
      { text: 'Permalinks', link: '/website/permalinks' },
      { text: 'Redirects', link: '/website/redirects' },
      { text: 'Media library', link: '/website/media-library' },
      { text: 'Themes & site editor', link: '/website/theme-builder' },
      { text: 'Visual editor & widgets', link: '/website/page-builder' },
      { text: 'Fonts', link: '/website/fonts' },
      { text: 'Menus', link: '/website/menus' },
      { text: 'Announcement bar', link: '/website/announcement-bar' },
      { text: 'Website languages', link: '/website/languages' },
      { text: 'Custom domains', link: '/website/custom-domains' },
      { text: 'SEO', link: '/website/seo' },
      { text: 'Traffic, logs & protection', link: '/website/traffic-and-protection' },
      { text: 'Cookie consent & tracking', link: '/website/cookie-consent-and-tracking' },
    ],
  },
  {
    text: 'Plugins',
    items: [
      { text: 'Plugins overview', link: '/plugins/' },
      { text: 'All payment providers', link: '/plugins/payment-providers' },
    ],
  },
  {
    text: 'Account & security',
    items: [
      { text: 'Business settings', link: '/account/business-settings' },
      { text: 'Team & roles', link: '/account/team-and-roles' },
      { text: 'Two-step sign-in', link: '/account/two-step-sign-in' },
      { text: 'Console languages', link: '/account/console-languages' },
    ],
  },
  {
    text: 'Developers',
    items: [{ text: 'Developer overview', link: '/developers/' }],
  },
  {
    text: 'Help',
    items: [
      { text: 'FAQ', link: '/help/faq' },
      { text: 'Troubleshooting', link: '/help/troubleshooting' },
      { text: 'Security & privacy', link: '/help/security' },
      { text: 'Changelog', link: '/help/changelog' },
      { text: 'Contact support', link: '/help/support' },
    ],
  },
]

const developers: DefaultTheme.SidebarItem[] = [
  {
    text: 'Developers',
    items: [
      { text: 'Developer overview', link: '/developers/' },
      { text: 'REST API', link: '/developers/rest-api' },
      { text: 'Webhooks reference', link: '/developers/webhooks' },
      { text: 'Verify signatures', link: '/developers/verify-signatures' },
      { text: 'Data model & money', link: '/developers/data-model' },
    ],
  },
  { text: 'Back to the user guide', link: '/get-started/introduction' },
]

const sidebar: DefaultTheme.Sidebar = {
  '/plugins/': [
    { text: 'Plugins', items: plugins },
    { text: 'Back to the user guide', link: '/get-started/introduction' },
  ],
  '/developers/': developers,
  '/': guide,
}

/** After the build, publish every page as Markdown too (/path.md) plus llms.txt / llms-full.txt for AI assistants. */
function publishMarkdown(config: SiteConfig) {
  const index: string[] = [`# ${TITLE}`, '', `> ${DESCRIPTION}`, '']
  const full: string[] = [`# ${TITLE}`, '']
  const groups = new Map<string, string[]>()
  for (const page of [...config.pages].sort()) {
    const raw = readFileSync(join(config.srcDir, page), 'utf8')
    const out = join(config.outDir, page === 'index.md' ? 'index.md' : page.replace(/\/index\.md$/, '/index.md'))
    mkdirSync(dirname(out), { recursive: true })
    writeFileSync(out, raw)
    const title = /^title:\s*(.+)$/m.exec(raw)?.[1]?.trim() ?? page
    const desc = /^description:\s*(.+)$/m.exec(raw)?.[1]?.trim() ?? ''
    const section = page.includes('/') ? page.split('/')[0] : 'overview'
    if (!groups.has(section)) groups.set(section, [])
    groups.get(section)!.push(`- [${title}](${SITE}/${page})${desc ? `: ${desc}` : ''}`)
    full.push(`\n---\n\nSource: ${SITE}/${page.replace(/(index)?\.md$/, '')}\n`, raw.replace(/^---[\s\S]*?---\n/, ''))
  }
  for (const [section, lines] of groups) {
    index.push(`## ${section.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase())}`, '', ...lines, '')
  }
  writeFileSync(join(config.outDir, 'llms.txt'), index.join('\n'))
  writeFileSync(join(config.outDir, 'llms-full.txt'), full.join('\n'))
}

export default defineConfig({
  lang: 'en-US',
  title: TITLE,
  titleTemplate: ':title · Tourtify Docs',
  description: DESCRIPTION,
  cleanUrls: true,
  lastUpdated: true,
  // Internal engineering notes live in this folder too; they are not part of the public docs.
  srcExclude: ['[A-Z]*.md', 'research/**', 'design/**', 'node_modules/**'],   // design/, research/: internal notes
  sitemap: { hostname: SITE },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#5d47eb' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: TITLE }],
    ['meta', { property: 'og:image', content: `${SITE}/og.png` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ],
  transformPageData(pageData) {
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    const canonical = `${SITE}/${path}`
    const title = pageData.frontmatter.title ?? pageData.title
    const description = pageData.frontmatter.description ?? pageData.description ?? DESCRIPTION
    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push(
      ['link', { rel: 'canonical', href: canonical }],
      ['meta', { property: 'og:url', content: canonical }],
      ['meta', { property: 'og:title', content: `${title} · Tourtify Docs` }],
      ['meta', { property: 'og:description', content: description }],
      ['link', { rel: 'alternate', type: 'text/markdown', href: `${SITE}/${pageData.relativePath}` }],
      [
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': path === '' ? 'WebSite' : 'TechArticle',
          headline: title,
          description,
          url: canonical,
          inLanguage: 'en',
          publisher: { '@type': 'Organization', name: 'Tourtify', url: WEBSITE, logo: `${SITE}/logo.svg` },
          ...(pageData.lastUpdated ? { dateModified: new Date(pageData.lastUpdated).toISOString() } : {}),
        }),
      ],
    )
  },
  buildEnd: publishMarkdown,
  themeConfig: {
    logo: { light: '/logo.svg', dark: '/logo-dark.svg', alt: 'Tourtify' },
    siteTitle: 'Tourtify Docs',
    nav: [
      { text: 'Get started', link: '/get-started/introduction', activeMatch: '/get-started/' },
      {
        text: 'Operate',
        activeMatch: '/(tours|bookings|website|account)/',
        items: [
          { text: 'Tours', link: '/tours/create-a-tour' },
          { text: 'Bookings & customers', link: '/bookings/bookings' },
          { text: 'Website', link: '/website/pages-and-blog' },
          { text: 'Account & security', link: '/account/business-settings' },
        ],
      },
      { text: 'Plugins', link: '/plugins/', activeMatch: '/plugins/' },
      { text: 'Developers', link: '/developers/', activeMatch: '/developers/' },
      { text: 'Help', link: '/help/faq', activeMatch: '/help/' },
      {
        text: 'Tourtify',
        items: [
          { text: 'Pricing', link: `${WEBSITE}/pricing` },
          { text: 'tourtify.com', link: WEBSITE },
          { text: 'Sign in to the console', link: `${APP}/login` },
          { text: 'Start free trial', link: `${APP}/register` },
        ],
      },
    ],
    sidebar,
    outline: { level: [2, 3], label: 'On this page' },
    search: {
      provider: 'local',
      options: { detailedView: true },
    },
    lastUpdated: { text: 'Last updated', formatOptions: { dateStyle: 'medium' } },
    docFooter: { prev: 'Previous', next: 'Next' },
    externalLinkIcon: true,
    footer: {
      message: 'Commission-free booking software for tour and activity operators.',
      copyright: `Copyright © ${new Date().getFullYear()} Tourtify · <a href="${WEBSITE}/legal/terms">Terms</a> · <a href="${WEBSITE}/legal/privacy">Privacy</a> · <a href="${WEBSITE}/pricing">Pricing</a>`,
    },
  },
})
