'use client';

import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Copy,
  ExternalLink,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Store,
  Video,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { AppHeader } from '@/components/home/AppHeader';
import { normalizeIndianMobile } from '@/components/report/ReviewToolsCard';
import { buildShopAeoFaqs, buildShopJsonLd } from '@/lib/audit/aeo';
import { analyzeDisplayNameHygiene } from '@/lib/audit/scoring';
import { generateShopDescription } from '@/lib/content/description-generator';
import { toBcp47Lang, type Lang } from '@/lib/content/i18n-types';
import { useLocaleBundle } from '@/lib/content/use-locale';
import { cn } from '@/lib/utils/cn';
import type { ListingCategoryBucket } from '@/types';

interface CategoryPreset {
  id: string;
  label: string;
  bucket: ListingCategoryBucket;
}

const CATEGORY_PRESETS: readonly CategoryPreset[] = [
  { id: 'kirana', label: 'Kirana & Grocery Store', bucket: 'shop' },
  { id: 'eatery', label: 'Tea Stall, Cafe & Restaurant', bucket: 'eatery' },
  { id: 'bakery', label: 'Bakery & Sweet Shop', bucket: 'eatery' },
  { id: 'salon', label: 'Hair Salon & Beauty Parlour', bucket: 'shop' },
  { id: 'pharmacy', label: 'Medical Store & Pharmacy', bucket: 'shop' },
  { id: 'tailor', label: 'Tailor, Boutique & Garments', bucket: 'shop' },
  { id: 'repair', label: 'Mobile, Electronics & Repair', bucket: 'shop' },
  { id: 'hardware', label: 'Hardware, Electrical & Sanitary', bucket: 'shop' },
  { id: 'clinic', label: 'Clinic, Doctor & Dental', bucket: 'other' },
  { id: 'tuition', label: 'Coaching & Tuition Center', bucket: 'other' },
  { id: 'society', label: 'Housing Society / Apartment', bucket: 'society' },
];

const HOURS_PRESETS = [
  '9:00 AM – 9:00 PM (Daily)',
  '8:00 AM – 10:00 PM (Daily)',
  '10:00 AM – 8:30 PM (Mon–Sat)',
  '7:00 AM – 11:00 PM (Daily)',
  'Open 24 Hours',
] as const;

interface CreateListingWizardProps {
  initialLang: Lang;
}

export function CreateListingWizard({ initialLang }: CreateListingWizardProps) {
  const router = useRouter();
  const [lang, setLang] = useState<Lang>(initialLang);
  const { ui: copy } = useLocaleBundle(lang);

  const [shopName, setShopName] = useState('');
  const [categoryId, setCategoryId] = useState(CATEGORY_PRESETS[0].id);
  const [area, setArea] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [hoursText, setHoursText] = useState<string>(HOURS_PRESETS[0]);
  const [variantOffset, setVariantOffset] = useState(0);
  const [verifyChecks, setVerifyChecks] = useState<[boolean, boolean, boolean]>(
    [false, false, false],
  );
  const [copiedTarget, setCopiedTarget] = useState<
    'desc' | 'faq' | 'schema' | 'wa' | null
  >(null);

  useEffect(() => {
    document.documentElement.lang = toBcp47Lang(lang);
  }, [lang]);

  const selectedCategory = useMemo(
    () =>
      CATEGORY_PRESETS.find((c) => c.id === categoryId) ?? CATEGORY_PRESETS[0],
    [categoryId],
  );

  const trimmedName = shopName.trim();
  const trimmedArea = area.trim() || 'India';
  const nameHygiene = useMemo(
    () =>
      trimmedName
        ? analyzeDisplayNameHygiene(trimmedName, selectedCategory.bucket)
        : null,
    [trimmedName, selectedCategory.bucket],
  );

  const mobile = useMemo(() => normalizeIndianMobile(phoneInput), [phoneInput]);
  const waWebsiteUrl = mobile.isValid
    ? `https://wa.me/91${mobile.digits}`
    : '';
  const formattedPhone = mobile.isValid ? `+91 ${mobile.digits}` : undefined;

  const displayNameForPack =
    trimmedName || copy.createShopNamePlaceholder.replace(/^e\.g\.\s*/i, '');

  const generatedDescription = useMemo(
    () =>
      generateShopDescription(
        {
          placeId: 'new-listing-preview',
          displayName: displayNameForPack,
          formattedAddress: trimmedArea,
          categoryLabel: selectedCategory.label,
          photoCountVisible: 0,
        },
        selectedCategory.bucket,
        lang,
        variantOffset,
      ),
    [
      displayNameForPack,
      trimmedArea,
      selectedCategory.label,
      selectedCategory.bucket,
      lang,
      variantOffset,
    ],
  );

  const faqs = useMemo(
    () =>
      buildShopAeoFaqs({
        shopName: displayNameForPack,
        categoryLabel: selectedCategory.label,
        bucket: selectedCategory.bucket,
        area: trimmedArea,
        phone: formattedPhone,
        hoursText,
        lang,
      }),
    [
      displayNameForPack,
      selectedCategory.label,
      selectedCategory.bucket,
      trimmedArea,
      formattedPhone,
      hoursText,
      lang,
    ],
  );

  const jsonLd = useMemo(
    () =>
      buildShopJsonLd({
        shopName: displayNameForPack,
        categoryLabel: selectedCategory.label,
        bucket: selectedCategory.bucket,
        area: trimmedArea,
        phone: formattedPhone,
        hoursText,
        websiteUrl: waWebsiteUrl || undefined,
        faqs,
      }),
    [
      displayNameForPack,
      selectedCategory.label,
      selectedCategory.bucket,
      trimmedArea,
      formattedPhone,
      hoursText,
      waWebsiteUrl,
      faqs,
    ],
  );

  const faqsPlainText = faqs
    .map((item, idx) => `Q${idx + 1}: ${item.q}\nA: ${item.a}`)
    .join('\n\n');

  const helperPackUrl = useMemo(() => {
    const lines = [
      `Google Business Setup Pack for *${displayNameForPack}*`,
      `Category: ${selectedCategory.label}`,
      `Area: ${trimmedArea}`,
      `Hours: ${hoursText}`,
      formattedPhone ? `Phone: ${formattedPhone}` : '',
      waWebsiteUrl ? `Website box link: ${waWebsiteUrl}` : '',
      '',
      'Shop Description:',
      generatedDescription,
      '',
      'Create Link: https://business.google.com/create',
    ].filter(Boolean);
    return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [
    displayNameForPack,
    selectedCategory.label,
    trimmedArea,
    hoursText,
    formattedPhone,
    waWebsiteUrl,
    generatedDescription,
  ]);

  async function copyValue(
    target: 'desc' | 'faq' | 'schema' | 'wa',
    value: string,
  ) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedTarget(target);
      window.setTimeout(() => setCopiedTarget(null), 2000);
    } catch {
      // Ignore restricted clipboard contexts
    }
  }

  function toggleVerify(idx: 0 | 1 | 2) {
    setVerifyChecks((prev) => {
      const next: [boolean, boolean, boolean] = [prev[0], prev[1], prev[2]];
      next[idx] = !next[idx];
      return next;
    });
  }

  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-9 lg:px-8">
        <AppHeader
          lang={lang}
          onChangeLang={setLang}
          onGoHome={() => router.push('/')}
        />

        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold text-emerald-900 hover:underline dark:text-emerald-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to MapCheck Scanner
          </Link>

          <h1 className="display-heading mt-3 text-2xl font-bold text-slate-950 dark:text-slate-50 sm:text-3xl">
            {copy.createPageTitle}
          </h1>
          <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-base">
            {copy.createPageSubtitle}
          </p>

          <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/90 px-3.5 py-2 text-xs font-semibold text-emerald-950 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-200">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.createZeroQuotaNote}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left column: Step 1 (Inputs) + Step 2 (Video Verification Checklist) */}
          <div className="space-y-6 lg:col-span-6">
            <section
              aria-labelledby="create-step1-heading"
              className="studio-card rounded-2xl p-5 sm:p-6"
            >
              <div className="flex items-center gap-2">
                <Store
                  className="h-5 w-5 text-emerald-800 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <h2
                  id="create-step1-heading"
                  className="text-lg font-bold text-slate-950 dark:text-slate-50"
                >
                  {copy.createStepDetailsTitle}
                </h2>
              </div>

              <div className="mt-4 space-y-4">
                {/* Shop Name + Anti-Suspension Name Linter */}
                <div>
                  <label
                    htmlFor="wizard-shop-name"
                    className="block text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300"
                  >
                    {copy.createShopNameLabel}
                  </label>
                  <input
                    id="wizard-shop-name"
                    type="text"
                    maxLength={80}
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    placeholder={copy.createShopNamePlaceholder}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-950 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none dark:border-emerald-900 dark:bg-[#0c1412] dark:text-slate-100"
                  />
                  {nameHygiene && (
                    <div
                      role="status"
                      className={cn(
                        'mt-2 flex items-start gap-2 rounded-xl border px-3 py-2 text-xs font-semibold',
                        nameHygiene.status === 'pass'
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                          : 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-200',
                      )}
                    >
                      {nameHygiene.status === 'pass' ? (
                        <>
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>{copy.createNameCleanOk}</span>
                        </>
                      ) : (
                        <>
                          <AlertTriangle
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400"
                            aria-hidden="true"
                          />
                          <span>{nameHygiene.detail}</span>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Shop Category */}
                <div>
                  <label
                    htmlFor="wizard-category"
                    className="block text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300"
                  >
                    {copy.createCategoryLabel}
                  </label>
                  <select
                    id="wizard-category"
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-950 focus:border-emerald-700 focus:outline-none dark:border-emerald-900 dark:bg-[#0c1412] dark:text-slate-100"
                  >
                    {CATEGORY_PRESETS.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Area / Landmark */}
                <div>
                  <label
                    htmlFor="wizard-area"
                    className="block text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300"
                  >
                    {copy.createAreaLabel}
                  </label>
                  <input
                    id="wizard-area"
                    type="text"
                    maxLength={100}
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder={copy.createAreaPlaceholder}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-950 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none dark:border-emerald-900 dark:bg-[#0c1412] dark:text-slate-100"
                  />
                </div>

                {/* Phone -> Free WhatsApp Website Box */}
                <div>
                  <label
                    htmlFor="wizard-phone"
                    className="block text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300"
                  >
                    {copy.createPhoneLabel}
                  </label>
                  <input
                    id="wizard-phone"
                    type="tel"
                    inputMode="numeric"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder={copy.waPhonePlaceholder}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-950 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none dark:border-emerald-900 dark:bg-[#0c1412] dark:text-slate-100"
                  />
                  {phoneInput.trim().length > 0 && !mobile.isValid && (
                    <p className="mt-1 text-xs font-medium text-rose-700 dark:text-rose-300">
                      {copy.waInvalidPhoneHint}
                    </p>
                  )}
                  {waWebsiteUrl && (
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs dark:border-emerald-900 dark:bg-emerald-950/40">
                      <span className="truncate font-mono font-semibold text-emerald-950 dark:text-emerald-200">
                        {waWebsiteUrl}
                      </span>
                      <button
                        type="button"
                        onClick={() => void copyValue('wa', waWebsiteUrl)}
                        className="inline-flex min-h-[32px] items-center gap-1 rounded-lg bg-emerald-900 px-2.5 py-1 text-xs font-bold text-white hover:bg-emerald-950 dark:bg-emerald-500 dark:text-emerald-950"
                      >
                        {copiedTarget === 'wa' ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            {copy.copiedBtn}
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            {copy.copyBtn}
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>

                {/* Opening Hours */}
                <div>
                  <label
                    htmlFor="wizard-hours"
                    className="block text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300"
                  >
                    {copy.createHoursLabel}
                  </label>
                  <select
                    id="wizard-hours"
                    value={hoursText}
                    onChange={(e) => setHoursText(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-950 focus:border-emerald-700 focus:outline-none dark:border-emerald-900 dark:bg-[#0c1412] dark:text-slate-100"
                  >
                    {HOURS_PRESETS.map((preset) => (
                      <option key={preset} value={preset}>
                        {preset}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            {/* Step 2: Google Video Verification Checklist */}
            <section
              aria-labelledby="create-step2-heading"
              className="studio-card rounded-2xl p-5 sm:p-6"
            >
              <div className="flex items-center gap-2">
                <Video
                  className="h-5 w-5 text-emerald-800 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <h2
                  id="create-step2-heading"
                  className="text-lg font-bold text-slate-950 dark:text-slate-50"
                >
                  {copy.createVerifyTitle}
                </h2>
              </div>

              <ul className="mt-4 space-y-2.5">
                {copy.createVerifyItems.map((itemText, idx) => {
                  const checked = verifyChecks[idx];
                  const indexTyped = idx as 0 | 1 | 2;
                  return (
                    <li key={itemText}>
                      <label
                        className={cn(
                          'flex min-h-[44px] cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm leading-relaxed transition-colors',
                          checked
                            ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
                            : 'border-slate-200 bg-white text-slate-800 dark:border-emerald-950 dark:bg-[#0c1412] dark:text-slate-200',
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleVerify(indexTyped)}
                          className="mt-1 h-4 w-4 shrink-0 accent-emerald-700"
                        />
                        <span>{itemText}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>

          {/* Right column: Step 3 Ready Description + AEO Q&As + JSON-LD + Launch CTA */}
          <div className="space-y-6 lg:col-span-6">
            <section
              aria-labelledby="create-step3-heading"
              className="studio-card rounded-2xl p-5 sm:p-6"
            >
              <div className="flex items-center gap-2">
                <ClipboardCheck
                  className="h-5 w-5 text-emerald-800 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <h2
                  id="create-step3-heading"
                  className="text-lg font-bold text-slate-950 dark:text-slate-50"
                >
                  {copy.createPackTitle}
                </h2>
              </div>

              {/* Generated Shop Description */}
              <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
                  {copy.descTitle}
                </p>
                <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-900 dark:border-emerald-950 dark:bg-[#0c1412] dark:text-slate-100">
                  {generatedDescription}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => void copyValue('desc', generatedDescription)}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-900 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-950 dark:bg-emerald-500 dark:text-emerald-950 sm:flex-none"
                  >
                    {copiedTarget === 'desc' ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        {copy.copiedBtn}
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        {copy.descCopy}
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setVariantOffset((v) => v + 1)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100 dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    {copy.descShuffle}
                  </button>
                </div>
              </div>

              {/* 5 Customer AEO Q&As */}
              <div className="mt-5 border-t border-slate-200 pt-4 dark:border-emerald-950">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
                  {copy.aeoFaqTitle}
                </p>
                <ul className="mt-2 space-y-2">
                  {faqs.map((faq) => (
                    <li
                      key={faq.q}
                      className="rounded-xl border border-slate-200/80 bg-white/80 p-3 text-xs dark:border-emerald-950 dark:bg-[#0c1412]/80"
                    >
                      <p className="font-bold text-slate-900 dark:text-slate-100">
                        {faq.q}
                      </p>
                      <p className="mt-1 text-slate-700 dark:text-slate-300">
                        {faq.a}
                      </p>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => void copyValue('faq', faqsPlainText)}
                  className="mt-2.5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100 dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100"
                >
                  {copiedTarget === 'faq' ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      {copy.copiedBtn}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      {copy.aeoFaqCopyBtn}
                    </>
                  )}
                </button>
              </div>

              {/* Schema.org JSON-LD */}
              <details className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-emerald-950 dark:bg-[#0c1412]/80">
                <summary className="flex min-h-[36px] cursor-pointer list-none items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
                  <Code2
                    className="h-4 w-4 text-emerald-800 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{copy.aeoSchemaTitle}</span>
                </summary>
                <div className="mt-3 space-y-2.5">
                  <pre className="max-h-44 overflow-auto rounded-lg border border-slate-200 bg-white p-3 text-[11px] text-slate-800 dark:border-emerald-950 dark:bg-[#070b0a] dark:text-slate-200">
                    <code>{`<script type="application/ld+json">\n${jsonLd}\n</script>`}</code>
                  </pre>
                  <button
                    type="button"
                    onClick={() =>
                      void copyValue(
                        'schema',
                        `<script type="application/ld+json">\n${jsonLd}\n</script>`,
                      )
                    }
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-slate-100"
                  >
                    {copiedTarget === 'schema' ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        {copy.copiedBtn}
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        {copy.aeoSchemaCopyBtn}
                      </>
                    )}
                  </button>
                </div>
              </details>

              {/* Launch CTAs */}
              <div className="mt-5 space-y-2.5 border-t border-slate-200 pt-4 dark:border-emerald-950">
                <a
                  href="https://business.google.com/create"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-900 px-5 py-3 text-sm font-bold text-white shadow-xs transition-[background-color,transform] duration-150 ease-out hover:bg-emerald-950 active:scale-[0.99] dark:bg-emerald-500 dark:text-emerald-950 dark:hover:bg-emerald-400"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  {copy.createOpenGoogleBtn}
                </a>

                <a
                  href={helperPackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100 dark:border-emerald-800 dark:bg-[#0c1412] dark:text-slate-100 dark:hover:bg-emerald-950/60"
                >
                  <MessageCircle
                    className="h-4 w-4 text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  {copy.createShareHelperBtn}
                </a>
              </div>
            </section>
          </div>
        </div>

        <div role="status" aria-live="polite" className="sr-only">
          {copiedTarget ? copy.copiedBtn : ''}
        </div>
      </main>
    </div>
  );
}
