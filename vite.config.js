import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Adds production-URL-dependent files and tags ONLY when VITE_SITE_URL is set
 * (for example https://www.your-real-domain.com). Without it, the build contains
 * no canonical URL, no sitemap and no absolute og:image, so no placeholder
 * domain can ever leak into production.
 */
function siteUrlPlugin(siteUrl) {
  return {
    name: 'moss-and-ink-site-url',
    transformIndexHtml(html) {
      if (!siteUrl) return html;
      const tags = [
        `<link rel="canonical" href="${siteUrl}/" />`,
        `<meta property="og:url" content="${siteUrl}/" />`,
        `<meta property="og:image" content="${siteUrl}/og-image.png" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta name="twitter:image" content="${siteUrl}/og-image.png" />`,
      ].join('\n    ');
      return html
        .replace('</head>', `    ${tags}\n  </head>`)
        .replace(
          '"@type": "TattooParlor",',
          `"@type": "TattooParlor",\n      "url": "${siteUrl}/",\n      "image": "${siteUrl}/og-image.png",`
        );
    },
    generateBundle() {
      const robots = siteUrl
        ? `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
        : `User-agent: *\nAllow: /\n`;
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      if (siteUrl) {
        const sitemap =
          `<?xml version="1.0" encoding="UTF-8"?>\n` +
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          `  <url>\n    <loc>${siteUrl}/</loc>\n  </url>\n</urlset>\n`;
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
  if (siteUrl && !/^https:\/\/[^\s/]+$/.test(siteUrl)) {
    throw new Error(
      'VITE_SITE_URL must be a bare https origin such as https://www.example-domain.com (no path).'
    );
  }
  return { plugins: [react(), siteUrlPlugin(siteUrl)] };
});
