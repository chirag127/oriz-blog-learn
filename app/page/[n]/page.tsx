import { HomeListing, homeMetadata } from '@/components/blog/listings';
import { homePageParams, orPlaceholder, parsePageNumber } from '@/lib/routes';

interface Props {
  readonly params: Promise<{ n: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return orPlaceholder(homePageParams(), { n: '1' });
}

export async function generateMetadata({ params }: Props) {
  const page = parsePageNumber((await params).n);
  return homeMetadata(page, page === 1);
}

export default async function HomePaged({ params }: Props) {
  return <HomeListing page={parsePageNumber((await params).n)} />;
}
