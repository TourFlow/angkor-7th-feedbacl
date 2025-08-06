// next-sitemap.config.js

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { getDomain } = require("@/lib/dev");

/** @type {import('next-sitemap').IConfig} */

const siteUrl = getDomain();

module.exports = {
  siteUrl,
  sitemapSize: 7000,
  exclude: ["/sitemap.xml"], // <= exclude here
  robotsTxtOptions: {
    additionalSitemaps: [
      `${siteUrl}/sitemap.xml`, // <==== Add here
    ],
  },
};
