import type { ListingCategoryBucket } from '@/types';

export interface SlotBank {
  openers: readonly ((name: string, category: string, area: string) => string)[];
  offerings: readonly string[];
  trusts: readonly string[];
  closings: readonly string[];
}

export type CategoryBanks = Record<ListingCategoryBucket, SlotBank>;
