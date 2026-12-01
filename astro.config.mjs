import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project site: https://bornfreeyan.github.io/Blog/
export default defineConfig({
  site: 'https://bornfreeyan.github.io',
  base: '/Blog',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark-dimmed',
      // code scrolls rather than wraps: wrapped code loses its indentation cues
      wrap: false,
      // Some notes fence their code with a capitalised tag (```Python, ```C),
      // and Shiki resolves aliases case-sensitively: those blocks fell back to
      // "plaintext" with only a stderr warning, so they lost both their syntax
      // colours and their language label. Map the spellings in use onto the
      // real grammars instead of rewriting the notes.
      langAlias: {
        C: 'c',
        HTML: 'html',
        Python: 'python',
        Plaintext: 'text',
        Bash: 'bash',
        PowerShell: 'powershell',
      },
    },
  },
});
