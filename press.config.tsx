import { defineDocs } from 'fumadocs-mdx/macro';
import { createPress, recommendedPreset } from 'fumapress';
import { metaSchema, pageSchema } from 'fumapress/schema';
import { Sponsor } from './src/Sponsor';
import { translations } from './src/translations';

const docs = defineDocs({
  dir: 'content',
  docs: { schema: pageSchema },
  meta: { schema: metaSchema },
});

export default createPress(docs.toFumadocsSource()).config({
  site: { name: 'Farsi Kit', baseUrl: process.env.SITE_URL },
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
    sitemap: process.env.SITE_URL ? {} : false,
    rss: false,
  }),
  ui: {
    renderRoot({ head, children }) {
      return (
        <html lang="fa" dir="rtl" suppressHydrationWarning>
          <head>{head}</head>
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
        pageProps: { tableOfContentPopover: { enabled: false } },
      });
    },
    layoutProps: {
      themeSwitch: { mode: 'light-dark-system' },
      nav: {
        title: (
          <span className="brand" dir="ltr">
            Farsi Kit
          </span>
        ),
      },
      githubUrl: 'https://github.com/farsi-kit/javascript',
    },
  },
});
