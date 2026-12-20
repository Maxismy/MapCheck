'use client';

import { ArrowLeft, Bot, RotateCcw, ShieldCheck, Trash2, Video } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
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
import { safeGet, safeSet } from '@/lib/storage/safe-storage';
import { cn } from '@/lib/utils/cn';
import { useCopyWithFallback } from '@/lib/utils/use-copy';
import { WIZARD_CATEGORIES, WizardDetailsCard } from './WizardDetailsCard';
import { WizardSetupPackCard } from './WizardSetupPackCard';

const DRAFT_STORAGE_KEY = 'mapcheck_create_draft_v1';
const DRAFT_EVENT = 'mapcheck-create-draft-change';

function subscribeDraft(onStoreChange: () => void): () => void {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(DRAFT_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(DRAFT_EVENT, onStoreChange);
  };
}

function getDraftSnapshot(): string {
  try {
    return window.localStorage.getItem(DRAFT_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

interface WizardDraft {
  shopName: string;
  categoryId: WizardCategoryId;
  customCategory: string;
  area: string;
  phoneInput: string;
  hoursIndex: number | 'custom';
  customHours: string;
  verifyChecks: [boolean, boolean, boolean];
}

const EMPTY_DRAFT: WizardDraft = {
  shopName: '',
  categoryId: 'kirana',
  customCategory: '',
  area: '',
  phoneInput: '',
  hoursIndex: 0,
  customHours: '',
  verifyChecks: [false, false, false],
};

interface CreateListingWizardProps {
  initialLang: Lang;
}

/**
 * Offline $0 onboarding wizard helping unlisted shops prepare an anti-suspension
 * Google Business Profile entry, video verification checklist, and AEO draft kit.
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
  const [factsConfirmed, setFactsConfirmed] = useState(false);
  const [draftDismissed, setDraftDismissed] = useState(false);
  const [draftStorageNotice, setDraftStorageNotice] = useState<string | null>(
    null,
  );

  const { copiedKey, failedText, copyText, clearError } = useCopyWithFallback<
    'desc' | 'faq' | 'schema' | 'wa'
  >();

  const rawSavedDraft = useSyncExternalStore(
    subscribeDraft,
    getDraftSnapshot,
    () => '',
  );
  const savedDraft = useMemo<Partial<WizardDraft> | null>(() => {
    if (!rawSavedDraft) return null;
    return safeGet<Partial<WizardDraft> | null>(DRAFT_STORAGE_KEY, null);
  }, [rawSavedDraft]);

  useEffect(() => {
    document.documentElement.lang = toBcp47Lang(lang);
  }, [lang]);

  function persistDraft(next: WizardDraft) {
    if (safeSet(DRAFT_STORAGE_KEY, next)) {
      setDraftStorageNotice(null);
      window.dispatchEvent(new Event(DRAFT_EVENT));
    } else {
      setDraftStorageNotice(
        'Browser storage is unavailable — your draft will stay active only while this tab stays open.',
      );
    }
  }

  function updateDraft(patch: Partial<WizardDraft>) {
    const next: WizardDraft = {
      shopName: patch.shopName ?? shopName,
      categoryId: patch.categoryId ?? categoryId,
      customCategory: patch.customCategory ?? customCategory,
      area: patch.area ?? area,
      phoneInput: patch.phoneInput ?? phoneInput,
      hoursIndex: patch.hoursIndex ?? hoursIndex,
      customHours: patch.customHours ?? customHours,
      verifyChecks: patch.verifyChecks ?? verifyChecks,
    };
    if (patch.shopName !== undefined) setShopName(patch.shopName);
    if (patch.categoryId !== undefined) setCategoryId(patch.categoryId);
    if (patch.customCategory !== undefined) {
      setCustomCategory(patch.customCategory);
    }
    if (patch.area !== undefined) setArea(patch.area);
    if (patch.phoneInput !== undefined) setPhoneInput(patch.phoneInput);
    if (patch.hoursIndex !== undefined) setHoursIndex(patch.hoursIndex);
    if (patch.customHours !== undefined) setCustomHours(patch.customHours);
    if (patch.verifyChecks !== undefined) setVerifyChecks(patch.verifyChecks);
    setDraftDismissed(true);
    persistDraft(next);
  }

  function handleRestoreDraft() {
    if (!savedDraft) return;
    if (typeof savedDraft.shopName === 'string') setShopName(savedDraft.shopName);
    if (
      savedDraft.categoryId &&
      WIZARD_CATEGORIES.some((c) => c.id === savedDraft.categoryId)
    ) {
      setCategoryId(savedDraft.categoryId);
    }
    if (typeof savedDraft.customCategory === 'string') {
      setCustomCategory(savedDraft.customCategory);
    }
    if (typeof savedDraft.area === 'string') setArea(savedDraft.area);
    if (typeof savedDraft.phoneInput === 'string') {
      setPhoneInput(savedDraft.phoneInput);
    }
    if (
      savedDraft.hoursIndex === 'custom' ||
      typeof savedDraft.hoursIndex === 'number'
    ) {
      setHoursIndex(savedDraft.hoursIndex);
    }
    if (typeof savedDraft.customHours === 'string') {
      setCustomHours(savedDraft.customHours);
    }
    if (
      Array.isArray(savedDraft.verifyChecks) &&
      savedDraft.verifyChecks.length === 3
    ) {
      setVerifyChecks([
        Boolean(savedDraft.verifyChecks[0]),
        Boolean(savedDraft.verifyChecks[1]),
        Boolean(savedDraft.verifyChecks[2]),
      ]);
    }
    setFactsConfirmed(false);
    setDraftDismissed(true);
  }

  function handleClearDraft() {
    setShopName(EMPTY_DRAFT.shopName);
    setCategoryId(EMPTY_DRAFT.categoryId);
    setCustomCategory(EMPTY_DRAFT.customCategory);
    setArea(EMPTY_DRAFT.area);
    setPhoneInput(EMPTY_DRAFT.phoneInput);
    setHoursIndex(EMPTY_DRAFT.hoursIndex);
    setCustomHours(EMPTY_DRAFT.customHours);
    setVerifyChecks(EMPTY_DRAFT.verifyChecks);
    setFactsConfirmed(false);
    setDraftDismissed(true);
    setDraftStorageNotice(null);
    clearError();
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      window.dispatchEvent(new Event(DRAFT_EVENT));
    } catch {
      // Ignore storage removal errors
    }
  }

  const hasSavedRestorableDraft =
    !draftDismissed &&
    Boolean(
      savedDraft &&
        (savedDraft.shopName?.trim() ||
          savedDraft.area?.trim() ||
          savedDraft.phoneInput?.trim()),
    );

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
      ? customHours.trim() || undefined
      : copy.createHoursPresets[hoursIndex];

  const trimmedName = shopName.trim();
  const trimmedArea = area.trim() || undefined;
  const isIncompleteDraft =
    trimmedName.length < 2 || !trimmedArea || !effectiveHours;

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
        passed: Boolean(trimmedArea && trimmedArea.length >= 3),
      },
      {
        id: 'hours',
        label: copy.createReadinessSignals.hours,
        passed: Boolean(effectiveHours && effectiveHours.length >= 3),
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
      trimmedArea,
      effectiveHours,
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
        websiteUrl: waWebsiteUrl || undefined,
        faqs,
      }),
    [
      displayNameForPack,
      effectiveCategoryLabel,
      selectedCategoryMeta.bucket,
      trimmedArea,
      formattedPhone,
      waWebsiteUrl,
      faqs,
    ],
  );

  const helperPackUrl = useMemo(() => {
    const lines = [
      copy.createHelperPackHeader(displayNameForPack),
      isIncompleteDraft ? '[DRAFT — please confirm missing details]' : '',
      `${copy.createHelperCategoryPrefix} ${effectiveCategoryLabel}`,
      trimmedArea ? `${copy.createHelperAreaPrefix} ${trimmedArea}` : '',
      effectiveHours ? `${copy.createHelperHoursPrefix} ${effectiveHours}` : '',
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
    isIncompleteDraft,
    effectiveCategoryLabel,
    trimmedArea,
    effectiveHours,
    formattedPhone,
    waWebsiteUrl,
    generatedDescription,
  ]);

  function toggleVerify(idx: 0 | 1 | 2) {
    const next: [boolean, boolean, boolean] = [
      verifyChecks[0],
      verifyChecks[1],
      verifyChecks[2],
    ];
    next[idx] = !next[idx];
    updateDraft({ verifyChecks: next });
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
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Link
              href="/"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold text-emerald-900 hover:underline dark:text-emerald-300"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {copy.createBackToScanner}
            </Link>

            <button
              type="button"
              onClick={handleClearDraft}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-emerald-900 dark:bg-[#0c1412] dark:text-slate-300 dark:hover:bg-emerald-950/60"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Clear draft
            </button>
          </div>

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

          {hasSavedRestorableDraft && (
            <div
              role="status"
              className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-100"
            >
              <span>
                Saved draft found{savedDraft?.shopName ? ` for "${savedDraft.shopName}"` : ''}.
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRestoreDraft}
                  className="inline-flex min-h-[32px] items-center gap-1 rounded-lg bg-emerald-900 px-3 py-1 font-bold text-white hover:bg-emerald-950 dark:bg-emerald-500 dark:text-emerald-950"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Restore draft
                </button>
                <button
                  type="button"
                  onClick={() => setDraftDismissed(true)}
                  className="px-2 py-1 underline hover:opacity-80"
                >
                  Dismiss
                </button>
              </div>
            </div>
          )}

          {draftStorageNotice && (
            <p
              role="status"
              className="mt-2.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100"
            >
              {draftStorageNotice}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <WizardDetailsCard
              copy={copy}
              shopName={shopName}
              onShopNameChange={(val) => {
                updateDraft({ shopName: val });
                setFactsConfirmed(false);
              }}
              nameHygiene={nameHygiene}
              categoryId={categoryId}
              onCategoryChange={(val) => {
                updateDraft({ categoryId: val });
                setFactsConfirmed(false);
              }}
              customCategory={customCategory}
              onCustomCategoryChange={(val) => {
                updateDraft({ customCategory: val });
                setFactsConfirmed(false);
              }}
              area={area}
              onAreaChange={(val) => {
                updateDraft({ area: val });
                setFactsConfirmed(false);
              }}
              phoneInput={phoneInput}
              onPhoneInputChange={(val) => {
                updateDraft({ phoneInput: val });
                setFactsConfirmed(false);
              }}
              isPhoneValid={mobile.isValid}
              waWebsiteUrl={waWebsiteUrl}
              copiedWa={copiedKey === 'wa'}
              onCopyWa={(url) => void copyText('wa', url)}
              hoursIndex={hoursIndex}
              onHoursIndexChange={(val) => {
                updateDraft({ hoursIndex: val });
                setFactsConfirmed(false);
              }}
              customHours={customHours}
              onCustomHoursChange={(val) => {
                updateDraft({ customHours: val });
                setFactsConfirmed(false);
              }}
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
              isIncompleteDraft={isIncompleteDraft}
              factsConfirmed={factsConfirmed}
              onFactsConfirmedChange={setFactsConfirmed}
              generatedDescription={generatedDescription}
              onShuffleDescription={() => setVariantOffset((v) => v + 1)}
              faqs={faqs}
              jsonLd={jsonLd}
              helperPackUrl={helperPackUrl}
              copiedTarget={copiedKey}
              failedText={failedText}
              onDismissCopyError={clearError}
              onCopy={(target, val) => void copyText(target, val)}
            />
          </div>
        </div>

        <div role="status" aria-live="polite" className="sr-only">
          {copiedKey ? copy.copiedBtn : ''}
        </div>
      </main>

      <SiteFooter maxWidthClass="max-w-5xl" lang={lang} includeNoPrint />
    </div>
  );
}
