import { defineDocs } from 'fumadocs-mdx/macro';
import { createPress, recommendedPreset } from 'fumapress';
import { metaSchema, pageSchema } from 'fumapress/schema';
import { Sponsor } from './src/Sponsor';
import { translations } from './src/translations';

const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);
const coverUrl = siteUrl
  ? new URL('/brand/cover.jpg', siteUrl).href
  : 'https://raw.githubusercontent.com/farsi-kit/docs/main/public/brand/cover.jpg';

const docs = defineDocs({
  dir: 'content',
  docs: { schema: pageSchema },
  meta: { schema: metaSchema },
});

export default createPress(docs.toFumadocsSource()).config({
  site: { name: 'Farsi Kit', baseUrl: siteUrl },
  preset: recommendedPreset({
    llms: {
      async getLLMText(page) {
        const [text, { title, description }] = await Promise.all([
          this.getPageText(page),
          this.getPageData(page),
        ]);
        if (text === undefined) return;
        const clean = text
          .replace(/<div className="not-prose intro-sponsor">[\s\S]*?<\/div>/g, '')
          .replace(/<Playground\b[^>]*\/>/g, '')
          .replace(/^(#+ .+?) \[#[^\]]+\]$/gm, '$1')
          .replace(/\n{3,}/g, '\n\n')
          .trim();
        return [`# ${title} (${this.absoluteUrl(page.url)})`, description, clean]
          .filter(Boolean)
          .join('\n\n');
      },
    },
    ogImage: false,
    image: false,
    sitemap: siteUrl ? {} : false,
    rss: false,
  }),
  ui: {
    renderRoot({ head, children }) {
      return (
        <html lang="fa" dir="rtl" suppressHydrationWarning>
          <head>
            {head}
            <link rel="icon" type="image/png" sizes="48x48" href="/brand/favicon.png" />
            <link rel="apple-touch-icon" sizes="180x180" href="/brand/icon.png" />
            <meta property="og:image" content={coverUrl} />
            <meta property="og:image:alt" content="فارسی‌کیت | Farsi Kit" />
            <meta name="twitter:card" content="summary_large_image" />
          </head>
          <body className="flex flex-col min-h-screen">{children}</body>
        </html>
      );
    },
    providerProps: {
      dir: 'rtl',
      theme: { defaultTheme: 'light', storageKey: 'farsi-kit-theme', hotKey: false },
      i18n: { locale: 'fa', translations },
    },
    renderPage(props) {
      delete props.slots['core:view-options'];
      delete props.slots['core:markdown'];
      return props.renderDefault({
        layout: 'docs',
        layoutProps: { sidebar: { footer: <Sponsor /> } },
        pageProps: {
          className: props.page?.url === '/' ? 'docs-home' : undefined,
          tableOfContentPopover: { enabled: false },
        },
      });
    },
    layoutProps: {
      themeSwitch: { mode: 'light-dark-system' },
      nav: {
        title: (
          <span className="brand" dir="ltr">
            <img src="/brand/icon.png" alt="" width="34" height="34" />
            Farsi Kit
          </span>
        ),
      },
      githubUrl: 'https://github.com/farsi-kit/javascript',
    },
  },
});
