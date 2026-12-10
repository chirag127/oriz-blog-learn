import { notFound } from 'next/navigation';
import { CategoryListing, categoryMetadata } from '@/components/blog/listings';
import { categoryPageParams, orPlaceholder, parsePageNumber } from '@/lib/routes';
import { CATEGORIES, findCategory } from '@/lib/taxonomy';

interface Props {
  readonly params: Promise<{ slug: string; n: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return orPlaceholder(categoryPageParams(), { slug: CATEGORIES[0]?.slug ?? 'exams', n: '1' });
}

export async function generateMetadata({ params }: Props) {
  const { slug, n } = await params;
  const page = parsePageNumber(n);
  return categoryMetadata(slug, page, page === 1);
}

export default async function CategoryPaged({ params }: Props) {
  const { slug, n } = await params;
  const category = findCategory(slug);
  if (!category) notFound();
  return <CategoryListing category={category} page={parsePageNumber(n)} />;
}
