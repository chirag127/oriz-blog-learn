import { SubcategoryListing, subcategoryMetadata } from '@/components/blog/listings';
import { filledSubcategories, orPlaceholder, parsePageNumber, subcategoryPageParams } from '@/lib/routes';

interface Props {
  readonly params: Promise<{ slug: string; sub: string; n: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  const first = filledSubcategories()[0];
  if (!first) throw new Error('No subcategory has posts');
  return orPlaceholder(subcategoryPageParams(), { slug: first.category, sub: first.sub, n: '1' });
}

export async function generateMetadata({ params }: Props) {
  const { slug, sub, n } = await params;
  const page = parsePageNumber(n);
  return subcategoryMetadata(slug, sub, page, page === 1);
}

export default async function SubcategoryPaged({ params }: Props) {
  const { slug, sub, n } = await params;
  return <SubcategoryListing categorySlug={slug} subSlug={sub} page={parsePageNumber(n)} />;
}
