import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import { PROJECTS } from './src/data/projects.js';
import { generateSitemapXml, getSitemapPaths } from './src/utils/seo.js';

function ackSitemapPlugin(siteUrl) {
  let outDir = 'dist';

  return {
    name: 'ack-build-sitemap',
    configResolved(config) {
      outDir = config.build.outDir || 'dist';
    },
    closeBundle() {
      const xml = generateSitemapXml(siteUrl, getSitemapPaths(PROJECTS));
      if (!xml) {
        return;
      }
      writeFileSync(resolve(process.cwd(), outDir, 'sitemap.xml'), xml, 'utf8');
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const siteUrl = env.VITE_SITE_URL || process.env.VITE_SITE_URL || '';

  return {
    plugins: [ackSitemapPlugin(siteUrl)],
  };
});
