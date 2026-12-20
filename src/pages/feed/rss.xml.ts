import type { APIRoute } from 'astro';
import rss from '@astrojs/rss';
import { publishedPosts } from '../../lib/blog';

export const GET: APIRoute = async ({ site }) => {
  const posts = await publishedPosts();
  return rss({
    title: 'Bleext Blog',
    description: 'Programming tutorials and notes on building software at Bleext.',
    site: site!,
    items: posts.map(({ data, id }) => ({
      title: data.title,
      link: `/post/${id}/`,
      pubDate: data.date,
      description: data.description,
      categories: [data.category, ...data.tags],
    })),
  });
};
