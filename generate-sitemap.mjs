import fs from 'fs';
import { services, mainLocations, subLocations } from './src/data/content.js';

const DOMAIN = 'https://www.guvensutesisat.com';
const DATES = new Date().toISOString().split('T')[0];

let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${DOMAIN}/</loc>
    <lastmod>${DATES}</lastmod>
    <priority>1.00</priority>
  </url>
  <url>
    <loc>${DOMAIN}/hakkimizda</loc>
    <lastmod>${DATES}</lastmod>
    <priority>0.80</priority>
  </url>
  <url>
    <loc>${DOMAIN}/hizmetlerimiz</loc>
    <lastmod>${DATES}</lastmod>
    <priority>0.90</priority>
  </url>`;

// Services
services.forEach(service => {
  xml += `
  <url>
    <loc>${DOMAIN}/${service.slug}</loc>
    <lastmod>${DATES}</lastmod>
    <priority>0.90</priority>
  </url>`;
});

// Main Locations
mainLocations.forEach(loc => {
  xml += `
  <url>
    <loc>${DOMAIN}/bolgeler/${loc.slug}</loc>
    <lastmod>${DATES}</lastmod>
    <priority>0.85</priority>
  </url>`;
});

// Sub Locations
subLocations.forEach(loc => {
  xml += `
  <url>
    <loc>${DOMAIN}/bolgeler/${loc.slug}</loc>
    <lastmod>${DATES}</lastmod>
    <priority>0.80</priority>
  </url>`;
});

xml += `
</urlset>`;

// Ensure public directory exists
if (!fs.existsSync('./public')){
    fs.mkdirSync('./public');
}

fs.writeFileSync('./public/sitemap.xml', xml);
console.log('sitemap.xml generated successfully in public/');

// Also generate robots.txt
const robots = `User-agent: *
Allow: /

Sitemap: ${DOMAIN}/sitemap.xml
`;
fs.writeFileSync('./public/robots.txt', robots);
console.log('robots.txt generated successfully in public/');

// Generate Netlify _redirects
fs.writeFileSync('./public/_redirects', '/*    /index.html   200\\n');
console.log('_redirects generated for Netlify');

// Generate Apache .htaccess
const htaccess = `<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>`;
fs.writeFileSync('./public/.htaccess', htaccess);
console.log('.htaccess generated for cPanel/Apache');

