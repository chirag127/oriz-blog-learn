// One dynamic segment serves both category listings (/exams/) and flat post URLs (/<slug>/).
// lib/posts.ts rejects a post slug that equals a category slug.
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CategoryListing, categoryMetadata } from '@/components/blog/listings';
import { PostView } from '@/components/blog/PostView';
import { getAllPosts, getPost } from '@/lib/posts';
import { pageMetadata } from '@/lib/seo';
import { CATEGORIES, findCategory } from '@/lib/taxonomy';

interface Props {
  readonly params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...CATEGORIES.map((category) => ({ slug: category.slug })),
    ...getAllPosts().map((post) => ({ slug: post.slug })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (findCategory(slug)) return categoryMetadata(slug, 1);
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/${post.slug}/`,
    type: 'article',
    publishedTime: post.published,
    modifiedTime: post.updated,
    authors: [post.author],
    keywords: post.tags,
  });
}

export default async function SlugPage({ params }: Props) {
  const { slug } = await params;
  const category = findCategory(slug);
  if (category) return <CategoryListing category={category} page={1} />;
  const post = getPost(slug);
  if (!post) notFound();
  return <PostView post={post} />;
}
