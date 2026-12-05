import { getPosts } from './posts.js';
import { countText } from './text.js';

/**
 * Site-wide numbers for the homepage stats block.
 *
 * Everything is derived from the published posts at build time, so the block
 * never needs a runtime request and can never disagree with the article list:
 * adding or unpublishing a note updates all five numbers on the next build.
 *
 * - words / minutes: the same `countText` the article page uses, summed, so the
 *   homepage total is exactly the sum of the per-article read times
 * - tags: distinct tag names, not assignments — a note tagged twice counts once
 * - categories: how many posts each category holds, largest first. A post may
 *   belong to several categories, so the counts can exceed the post total and
 *   the bar is scaled against their sum, not against the article count.
 *   Uncategorised posts are folded into a single trailing bucket so the bar
 *   still accounts for every article.
 */
export async function getBlogStats() {
  const posts = await getPosts();

  const categoryCounts = new Map();
  const tags = new Set();
  let words = 0;
  let minutes = 0;
  let uncategorised = 0;

  for (const post of posts) {
    const stats = countText(post.body || '');
    words += stats.words;
    minutes += stats.minutes;

    for (const tag of post.data.tags ?? []) tags.add(tag);

    // A category repeated in the same post's frontmatter is still one post.
    const categories = [...new Set(post.data.categories ?? [])];
    if (categories.length === 0) uncategorised += 1;
    for (const category of categories) {
      categoryCounts.set(category, (categoryCounts.get(category) ?? 0) + 1);
    }
  }

  const categories = [...categoryCounts.entries()]
    .map(([name, count]) => ({ name, count }))
    // Ties break on code point, not localeCompare: the sort runs at build time
    // on whatever machine builds the site, and these keys decide which colour
    // each category gets. Collation differs between Node's ICU builds, so a
    // locale-aware tie-break would repaint the bar depending on where it ran.
    .sort((a, b) => b.count - a.count || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));

  if (uncategorised > 0) categories.push({ name: '未分类', count: uncategorised });

  return {
    posts: posts.length,
    words,
    minutes,
    tags: tags.size,
    categories,
  };
}
