import type { Metadata } from 'next';
import { CreateListingWizard } from '@/components/create/CreateListingWizard';
import { LANGUAGE_OPTIONS, type Lang } from '@/lib/content/i18n-types';

export const metadata: Metadata = {
  title: 'Prepare New Google Maps Listing Free · MapCheck',
  description:
    'Check your signboard name, prepare opening hours, description, customer FAQs, Schema.org JSON-LD, and Google video verification checklist offline at $0 cost.',
};

export default async function CreateListingPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang: rawLang } = await searchParams;
  const initialLang: Lang = LANGUAGE_OPTIONS.some((o) => o.code === rawLang)
    ? (rawLang as Lang)
    : 'en';

  return <CreateListingWizard initialLang={initialLang} />;
}
