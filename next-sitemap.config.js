/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://www.nysus.app/",
  changefreq: "monthly",
  priority: 0.7,
  generateRobotsTxt: true,
  sitemapSize: 1000, // Adjust this number based on your total URLs
};
