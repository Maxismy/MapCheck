'use client';

import { ArrowLeft, Bot, ShieldCheck, Video } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { SignalPillGrid } from '@/components/common/AeoToolkitSnippets';
import { SiteFooter } from '@/components/common/SiteFooter';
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
import { WIZARD_CATEGORIES, WizardDetailsCard } from './WizardDetailsCard';
import { WizardSetupPackCard } from './WizardSetupPackCard';

interface CreateListingWizardProps {
  initialLang: Lang;
}

/**
 * Offline $0 onboarding wizard helping unlisted shops prepare an anti-suspension
 * Google Business Profile entry, video verification checklist, and AI/AEO kit.
 */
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
      WIZARD_CATEGORIES.find((c) => c.id === categoryId) ?? WIZARD_CATEGORIES[0],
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
  const waWebsiteUrl = mobile.isValid ? `https://wa.me/91${mobile.digits}` : '';
  const formattedPhone = mobile.isValid ? `+91 ${mobile.digits}` : undefined;
  const displayNameForPack = trimmedName || copy.createDefaultSampleName;

  const readinessSignals = useMemo(
    () => [
      {
        id: 'name',
        label: copy.createReadinessSignals.name,
        passed: trimmedName.length >= 2 && nameHygiene?.status === 'pass',
      },
      {
        id: 'area',
        label: copy.createReadinessSignals.area,
        passed: area.trim().length >= 3,
      },
      {
        id: 'hours',
        label: copy.createReadinessSignals.hours,
        passed: hoursIndex !== 'custom' || customHours.trim().length >= 3,
      },
      {
        id: 'contact',
        label: copy.createReadinessSignals.contact,
        passed: mobile.isValid,
      },
      {
        id: 'video',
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
          <div className="space-y-6 lg:col-span-6">
            <WizardDetailsCard
              copy={copy}
              shopName={shopName}
              onShopNameChange={setShopName}
              nameHygiene={nameHygiene}
              categoryId={categoryId}
              onCategoryChange={setCategoryId}
              customCategory={customCategory}
              onCustomCategoryChange={setCustomCategory}
              area={area}
              onAreaChange={setArea}
              phoneInput={phoneInput}
              onPhoneInputChange={setPhoneInput}
              isPhoneValid={mobile.isValid}
              waWebsiteUrl={waWebsiteUrl}
              copiedWa={copiedTarget === 'wa'}
              onCopyWa={(url) => void copyValue('wa', url)}
              hoursIndex={hoursIndex}
              onHoursIndexChange={setHoursIndex}
              customHours={customHours}
              onCustomHoursChange={setCustomHours}
            />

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

          <div className="space-y-6 lg:col-span-6">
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

              <SignalPillGrid items={readinessSignals} className="mt-3.5" />
            </section>

            <WizardSetupPackCard
              copy={copy}
              generatedDescription={generatedDescription}
              onShuffleDescription={() => setVariantOffset((v) => v + 1)}
              faqs={faqs}
              jsonLd={jsonLd}
              helperPackUrl={helperPackUrl}
              copiedTarget={copiedTarget}
              onCopy={(target, val) => void copyValue(target, val)}
            />
          </div>
        </div>

        <div role="status" aria-live="polite" className="sr-only">
          {copiedTarget ? copy.copiedBtn : ''}
        </div>
      </main>

      <SiteFooter maxWidthClass="max-w-5xl" lang={lang} includeNoPrint />
    </div>
  );
}
