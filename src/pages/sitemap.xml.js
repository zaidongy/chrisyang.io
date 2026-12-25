import { getCollection } from 'astro:content';
import { SITE_URL, isoDate, postSlug } from '../lib/site';

export async function GET() {
  const posts = (await getCollection('posts')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const urls = [
    { loc: `${SITE_URL}/`, lastmod: isoDate(new Date()) },
    { loc: `${SITE_URL}/posts/`, lastmod: isoDate(posts[0]?.data.pubDate ?? new Date()) },
    ...posts.map((post) => ({
      loc: `${SITE_URL}/posts/${postSlug(post.id)}/`,
      lastmod: isoDate(post.data.pubDate),
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
