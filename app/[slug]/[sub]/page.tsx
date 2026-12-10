import { SubcategoryListing, subcategoryMetadata } from '@/components/blog/listings';
import { filledSubcategories } from '@/lib/routes';

interface Props {
  readonly params: Promise<{ slug: string; sub: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return filledSubcategories().map(({ category, sub }) => ({ slug: category, sub }));
}

export async function generateMetadata({ params }: Props) {
  const { slug, sub } = await params;
  return subcategoryMetadata(slug, sub, 1);
}

export default async function SubcategoryPage({ params }: Props) {
  const { slug, sub } = await params;
  return <SubcategoryListing categorySlug={slug} subSlug={sub} page={1} />;
}
