// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import svelte from '@astrojs/svelte';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://lumen.hackcraft.hackclub.com',
  redirects: {
    '/guides': '/guides/01-getting-oriented'
  },
  integrations: [
    starlight({
      title: 'Lumen Guides',
      description: 'Guides for building Minecraft shaders with Lumen.',
      favicon: '/favicon.ico',
      disable404Route: true,
      pagefind: false,
      pagination: true,
      head: [
        {
          tag: 'link',
          attrs: {
            rel: 'icon',
            href: '/favicon.png',
            type: 'image/png',
            sizes: '32x32'
          }
        }
      ],
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 4
      },
      sidebar: [
        {
          label: 'Guides',
          items: [{ autogenerate: { directory: 'guides' } }]
        }
      ],
      customCss: ['/src/styles/starlight.css'],
      components: {
        Head: './src/components/starlight/GuideHead.astro',
        PageFrame: './src/components/starlight/GuidePageFrame.astro',
        TwoColumnContent: './src/components/starlight/GuideTwoColumnContent.astro',
        PageTitle: './src/components/starlight/GuidePageTitle.astro',
        PageSidebar: './src/components/starlight/GuidePageSidebar.astro'
      }
    }),
    svelte()
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
