'use client';

import {
  AlertTriangle,
  ArrowLeft,
  Bot,
  Check,
  CheckCircle2,
  CircleAlert,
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
import {
  toBcp47Lang,
  type Lang,
  type WizardCategoryId,
} from '@/lib/content/i18n';
import { useLocaleBundle } from '@/lib/content/use-locale';
import { cn } from '@/lib/utils/cn';
import type { ListingCategoryBucket } from '@/types';

const CATEGORY_META: ReadonlyArray<{
  id: WizardCategoryId;
  bucket: ListingCategoryBucket;
}> = [
  { id: 'kirana', bucket: 'shop' },
  { id: 'eatery', bucket: 'eatery' },
  { id: 'bakery', bucket: 'eatery' },
  { id: 'salon', bucket: 'shop' },
  { id: 'pharmacy', bucket: 'shop' },
  { id: 'tailor', bucket: 'shop' },
  { id: 'repair', bucket: 'shop' },
  { id: 'hardware', bucket: 'shop' },
  { id: 'clinic', bucket: 'other' },
  { id: 'tuition', bucket: 'other' },
  { id: 'society', bucket: 'society' },
  { id: 'custom', bucket: 'other' },
];

interface CreateListingWizardProps {
  initialLang: Lang;
}

export function CreateListingWizard({ initialLang }: CreateListingWizardProps) {
  const router = useRouter();
  const [lang, setLang] = useState<Lang>(initialLang);
  const { ui: copy } = useLocaleBundle(lang);

  const [shopName, setShopName] = useState('');
  const [categoryId, setCategoryId] = useState<WizardCategoryId>('kirana');
  const [customCategory, setCustomCategory] = useState('');
  const [area, setArea] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [hoursIndex, setHoursIndex] = useState<number | 'custom'>(0);
  const [customHours, setCustomHours] = useState('');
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

  const selectedCategoryMeta = useMemo(
    () =>
      CATEGORY_META.find((c) => c.id === categoryId) ?? CATEGORY_META[0],
    [categoryId],
  );

  const effectiveCategoryLabel =
    categoryId === 'custom' && customCategory.trim()
      ? customCategory.trim()
      : copy.createCategoryOptions[selectedCategoryMeta.id];

  const effectiveHours =
    hoursIndex === 'custom'
      ? customHours.trim() || copy.createHoursPresets[0]
      : copy.createHoursPresets[hoursIndex] ?? copy.createHoursPresets[0];

  const trimmedName = shopName.trim();
  const trimmedArea = area.trim() || 'India';
  const nameHygiene = useMemo(
    () =>
      trimmedName
        ? analyzeDisplayNameHygiene(trimmedName, selectedCategoryMeta.bucket)
        : null,
    [trimmedName, selectedCategoryMeta.bucket],
  );

  const mobile = useMemo(() => normalizeIndianMobile(phoneInput), [phoneInput]);
  const waWebsiteUrl = mobile.isValid
    ? `https://wa.me/91${mobile.digits}`
    : '';
  const formattedPhone = mobile.isValid ? `+91 ${mobile.digits}` : undefined;

  const displayNameForPack = trimmedName || copy.createDefaultSampleName;

  const readinessSignals = useMemo(
    () => [
      {
        id: 'name' as const,
        label: copy.createReadinessSignals.name,
        passed: trimmedName.length >= 2 && nameHygiene?.status === 'pass',
      },
      {
        id: 'area' as const,
        label: copy.createReadinessSignals.area,
        passed: area.trim().length >= 3,
      },
      {
        id: 'hours' as const,
        label: copy.createReadinessSignals.hours,
        passed:
          hoursIndex !== 'custom' || customHours.trim().length >= 3,
      },
      {
        id: 'contact' as const,
        label: copy.createReadinessSignals.contact,
        passed: mobile.isValid,
      },
      {
        id: 'video' as const,
        label: copy.createReadinessSignals.video,
        passed: verifyChecks.every(Boolean),
      },
    ],
    [
      copy.createReadinessSignals,
      trimmedName,
      nameHygiene,
      area,
      hoursIndex,
      customHours,
      mobile.isValid,
      verifyChecks,
    ],
  );

  const readinessScore = useMemo(() => {
    const passed = readinessSignals.filter((s) => s.passed).length;
    return Math.round((passed / readinessSignals.length) * 100);
  }, [readinessSignals]);

  const readinessToneClass =
    readinessScore >= 80
      ? 'bg-emerald-100 text-emerald-950 dark:bg-emerald-900/60 dark:text-emerald-200'
      : readinessScore >= 40
        ? 'bg-amber-100 text-amber-950 dark:bg-amber-950/60 dark:text-amber-200'
        : 'bg-rose-100 text-rose-950 dark:bg-rose-950/60 dark:text-rose-200';

  const generatedDescription = useMemo(
    () =>
      generateShopDescription(
        {
          placeId: 'new-listing-preview',
          displayName: displayNameForPack,
          formattedAddress: trimmedArea,
          categoryLabel: effectiveCategoryLabel,
          photoCountVisible: 0,
        },
        selectedCategoryMeta.bucket,
        lang,
        variantOffset,
      ),
    [
      displayNameForPack,
      trimmedArea,
      effectiveCategoryLabel,
      selectedCategoryMeta.bucket,
      lang,
      variantOffset,
    ],
  );

  const faqs = useMemo(
    () =>
      buildShopAeoFaqs({
        shopName: displayNameForPack,
        categoryLabel: effectiveCategoryLabel,
        bucket: selectedCategoryMeta.bucket,
        area: trimmedArea,
        phone: formattedPhone,
        hoursText: effectiveHours,
        lang,
      }),
    [
      displayNameForPack,
      effectiveCategoryLabel,
      selectedCategoryMeta.bucket,
      trimmedArea,
      formattedPhone,
      effectiveHours,
      lang,
    ],
  );

  const jsonLd = useMemo(
    () =>
      buildShopJsonLd({
        shopName: displayNameForPack,
        categoryLabel: effectiveCategoryLabel,
        bucket: selectedCategoryMeta.bucket,
        area: trimmedArea,
        phone: formattedPhone,
        hoursText: effectiveHours,
        websiteUrl: waWebsiteUrl || undefined,
        faqs,
      }),
    [
      displayNameForPack,
      effectiveCategoryLabel,
      selectedCategoryMeta.bucket,
      trimmedArea,
      formattedPhone,
      effectiveHours,
      waWebsiteUrl,
      faqs,
    ],
  );

  const faqsPlainText = faqs
    .map((item, idx) => `Q${idx + 1}: ${item.q}\nA: ${item.a}`)
    .join('\n\n');

  const helperPackUrl = useMemo(() => {
    const lines = [
      copy.createHelperPackHeader(displayNameForPack),
      `${copy.createHelperCategoryPrefix} ${effectiveCategoryLabel}`,
      `${copy.createHelperAreaPrefix} ${trimmedArea}`,
      `${copy.createHelperHoursPrefix} ${effectiveHours}`,
      formattedPhone ? `${copy.createHelperPhonePrefix} ${formattedPhone}` : '',
      waWebsiteUrl ? `${copy.createHelperWebsitePrefix} ${waWebsiteUrl}` : '',
      '',
      copy.createHelperDescPrefix,
      generatedDescription,
      '',
      `${copy.createHelperCreateLinkPrefix} https://business.google.com/create`,
    ].filter(Boolean);
    return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [
    copy,
    displayNameForPack,
    effectiveCategoryLabel,
    trimmedArea,
    effectiveHours,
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
            {copy.createBackToScanner}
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

                {/* Shop Category + Custom Option */}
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
                    onChange={(e) =>
                      setCategoryId(e.target.value as WizardCategoryId)
                    }
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-950 focus:border-emerald-700 focus:outline-none dark:border-emerald-900 dark:bg-[#0c1412] dark:text-slate-100"
                  >
                    {CATEGORY_META.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {copy.createCategoryOptions[cat.id]}
                      </option>
                    ))}
                  </select>
                  {categoryId === 'custom' && (
                    <input
                      type="text"
                      maxLength={60}
                      aria-label={copy.createCustomCategoryPlaceholder}
                      value={customCategory}
                      onChange={(e) => setCustomCategory(e.target.value)}
                      placeholder={copy.createCustomCategoryPlaceholder}
                      className="mt-2 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-950 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none dark:border-emerald-900 dark:bg-[#0c1412] dark:text-slate-100"
                    />
                  )}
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

                {/* Opening Hours + Custom Option */}
                <div>
                  <label
                    htmlFor="wizard-hours"
                    className="block text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300"
                  >
                    {copy.createHoursLabel}
                  </label>
                  <select
                    id="wizard-hours"
                    value={String(hoursIndex)}
                    onChange={(e) => {
                      const val = e.target.value;
                      setHoursIndex(val === 'custom' ? 'custom' : Number(val));
                    }}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-950 focus:border-emerald-700 focus:outline-none dark:border-emerald-900 dark:bg-[#0c1412] dark:text-slate-100"
                  >
                    {copy.createHoursPresets.map((preset, idx) => (
                      <option key={idx} value={String(idx)}>
                        {preset}
                      </option>
                    ))}
                    <option value="custom">{copy.createCustomHoursOption}</option>
                  </select>
                  {hoursIndex === 'custom' && (
                    <input
                      type="text"
                      maxLength={80}
                      aria-label={copy.createCustomHoursPlaceholder}
                      value={customHours}
                      onChange={(e) => setCustomHours(e.target.value)}
                      placeholder={copy.createCustomHoursPlaceholder}
                      className="mt-2 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-950 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none dark:border-emerald-900 dark:bg-[#0c1412] dark:text-slate-100"
                    />
                  )}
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
                    <li key={idx}>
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

          {/* Right column: Live Readiness Meter + Step 3 Ready Setup Pack */}
          <div className="space-y-6 lg:col-span-6">
            {/* Live Launch & AEO Readiness Meter */}
            <section
              aria-labelledby="create-readiness-heading"
              className="studio-card rounded-2xl p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Bot
                    className="h-5 w-5 text-emerald-800 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <h2
                    id="create-readiness-heading"
                    className="text-base font-bold text-slate-950 dark:text-slate-50"
                  >
                    {copy.createReadinessTitle}
                  </h2>
                </div>
                <span
                  className={cn(
                    'inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold',
                    readinessToneClass,
                  )}
                >
                  {copy.aeoScoreLabel(readinessScore)}
                </span>
              </div>

              <ul className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {readinessSignals.map((sig) => (
                  <li
                    key={sig.id}
                    className={cn(
                      'flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold',
                      sig.passed
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                        : 'border-amber-200 bg-amber-50/70 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200',
                    )}
                  >
                    {sig.passed ? (
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <CircleAlert
                        className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400"
                        aria-hidden="true"
                      />
                    )}
                    <span>{sig.label}</span>
                  </li>
                ))}
              </ul>
            </section>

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

      <footer className="no-print border-t border-slate-200/80 bg-white/60 dark:border-emerald-950 dark:bg-[#0c1412]/80">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-2 px-4 py-4 text-xs text-slate-700 dark:text-slate-300 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <span>
            MapCheck is an independent free utility — not affiliated with Google LLC.
          </span>
          <div className="flex flex-wrap items-center gap-4 font-semibold">
            <Link href={`/guides?lang=${lang}`} className="hover:underline">
              Guides
            </Link>
            <Link href="/how-we-calculate" className="hover:underline">
              How We Calculate
            </Link>
            <Link href="/privacy" className="hover:underline">
              Privacy
            </Link>
            <Link href="/terms" className="hover:underline">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
