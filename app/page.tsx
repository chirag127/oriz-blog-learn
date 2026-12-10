import { HomeListing, homeMetadata } from '@/components/blog/listings';

export const metadata = homeMetadata(1);

export default function HomePage() {
  return <HomeListing page={1} />;
}
