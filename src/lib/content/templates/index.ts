import type { Lang } from '../i18n';
import { EN_BANKS } from './en';
import { HI_BANKS } from './hi';
import { HINGLISH_BANKS } from './hinglish';
import { KN_BANKS } from './kn';
import { MR_BANKS } from './mr';
import { TA_BANKS } from './ta';
import { TE_BANKS } from './te';
import type { CategoryBanks } from './types';

export const BANK_BY_LANG: Record<Lang, CategoryBanks> = {
  en: EN_BANKS,
  hinglish: HINGLISH_BANKS,
  hi: HI_BANKS,
  mr: MR_BANKS,
  ta: TA_BANKS,
  te: TE_BANKS,
  kn: KN_BANKS,
};
