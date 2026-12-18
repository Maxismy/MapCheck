'use client';

import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Store,
} from 'lucide-react';
import type { UiCopySet, WizardCategoryId } from '@/lib/content/i18n';
import { cn } from '@/lib/utils/cn';
import type { ListingCategoryBucket } from '@/types';

export const WIZARD_CATEGORIES: ReadonlyArray<{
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

interface WizardDetailsCardProps {
  copy: UiCopySet;
  shopName: string;
  onShopNameChange: (value: string) => void;
  nameHygiene: { status: 'pass' | 'partial' | 'fail'; detail: string } | null;
  categoryId: WizardCategoryId;
  onCategoryChange: (value: WizardCategoryId) => void;
  customCategory: string;
  onCustomCategoryChange: (value: string) => void;
  area: string;
  onAreaChange: (value: string) => void;
  phoneInput: string;
  onPhoneInputChange: (value: string) => void;
  isPhoneValid: boolean;
  waWebsiteUrl: string;
  copiedWa: boolean;
  onCopyWa: (url: string) => void;
  hoursIndex: number | 'custom';
  onHoursIndexChange: (value: number | 'custom') => void;
  customHours: string;
  onCustomHoursChange: (value: string) => void;
}

/**
 * Step 1 of /create-listing: collects shop identity, category, locality, WhatsApp link,
 * and timings with live anti-suspension signboard linting.
 */
export function WizardDetailsCard({
  copy,
  shopName,
  onShopNameChange,
  nameHygiene,
  categoryId,
  onCategoryChange,
  customCategory,
  onCustomCategoryChange,
  area,
  onAreaChange,
  phoneInput,
  onPhoneInputChange,
  isPhoneValid,
  waWebsiteUrl,
  copiedWa,
  onCopyWa,
  hoursIndex,
  onHoursIndexChange,
  customHours,
  onCustomHoursChange,
}: WizardDetailsCardProps) {
  return (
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
            onChange={(e) => onShopNameChange(e.target.value)}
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
              onCategoryChange(e.target.value as WizardCategoryId)
            }
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-950 focus:border-emerald-700 focus:outline-none dark:border-emerald-900 dark:bg-[#0c1412] dark:text-slate-100"
          >
            {WIZARD_CATEGORIES.map((cat) => (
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
              onChange={(e) => onCustomCategoryChange(e.target.value)}
              placeholder={copy.createCustomCategoryPlaceholder}
              className="mt-2 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-950 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none dark:border-emerald-900 dark:bg-[#0c1412] dark:text-slate-100"
            />
          )}
        </div>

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
            onChange={(e) => onAreaChange(e.target.value)}
            placeholder={copy.createAreaPlaceholder}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-950 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none dark:border-emerald-900 dark:bg-[#0c1412] dark:text-slate-100"
          />
        </div>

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
            onChange={(e) => onPhoneInputChange(e.target.value)}
            placeholder={copy.waPhonePlaceholder}
            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-950 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none dark:border-emerald-900 dark:bg-[#0c1412] dark:text-slate-100"
          />
          {phoneInput.trim().length > 0 && !isPhoneValid && (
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
                onClick={() => onCopyWa(waWebsiteUrl)}
                className="inline-flex min-h-[32px] items-center gap-1 rounded-lg bg-emerald-900 px-2.5 py-1 text-xs font-bold text-white hover:bg-emerald-950 dark:bg-emerald-500 dark:text-emerald-950"
              >
                {copiedWa ? (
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
              onHoursIndexChange(val === 'custom' ? 'custom' : Number(val));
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
              onChange={(e) => onCustomHoursChange(e.target.value)}
              placeholder={copy.createCustomHoursPlaceholder}
              className="mt-2 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-950 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none dark:border-emerald-900 dark:bg-[#0c1412] dark:text-slate-100"
            />
          )}
        </div>
      </div>
    </section>
  );
}
