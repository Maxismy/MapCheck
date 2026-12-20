import { SCORING_CONFIG } from './scoring-config';
import type {
  ActionItem,
  CompetitorBenchmark,
  ListingCategoryBucket,
  PlaceListing,
  SectionScore,
} from '@/types';

function photoSuggestionsForBucket(bucket: ListingCategoryBucket): string {
  switch (bucket) {
    case 'eatery':
      return 'Add clear daytime photos of your storefront sign, seating area, best-selling dishes/tea, and the menu board.';
    case 'society':
      return 'Add clear photos of the main entry gate, society nameboard, parking/visitor entrance, and common areas so visitors and delivery riders find the right gate.';
    case 'shop':
      return 'Add bright photos of your shopfront board from the street, inside shelves/workspace, and popular products.';
    default:
      return 'Add clear photos of your front entrance, signage, and interior workspace.';
  }
}

function websiteTipForBucket(bucket: ListingCategoryBucket): string {
  if (bucket === 'society') {
    return 'If your society has a resident portal or notice page, add its link to the Website field.';
  }
  return 'Add your website, Instagram page, or a WhatsApp click-to-chat link (wa.me/91...) in the Website field so customers can reach you in one tap.';
}

const REVIEW_MILESTONES = [10, 25, 50, 100, 200] as const;

export function getNextReviewMilestone(
  currentCount: number,
  medianCount: number | null,
): number {
  const next = REVIEW_MILESTONES.find((m) => m > currentCount) ?? currentCount + 25;
  if (medianCount && medianCount > currentCount && medianCount < next) {
    return Math.max(10, medianCount);
  }
  return next;
}

/**
 * Generates up to 8 deterministic, plain-language actions ranked by impact over effort.
 * Built for $0 zero-LLM reliability and separates direct listing findings from general tips.
 */
export function generateDeterministicActions(
  listing: PlaceListing,
  bucket: ListingCategoryBucket,
  sections: SectionScore[],
  competitors: CompetitorBenchmark,
): ActionItem[] {
  const checksById = new Map(
    sections.flatMap((s) => s.checks.map((c) => [c.id, c])),
  );

  const actions: ActionItem[] = [];

  if (checksById.get('profile_operational')?.status === 'fail') {
    const isPermClosed = listing.businessStatus === 'CLOSED_PERMANENTLY';
    actions.push({
      id: 'act_reopen_shop',
      kind: 'finding',
      title: isPermClosed
        ? 'Mark your listing as reopened on Google Maps'
        : 'Confirm your shop is marked open (not temporarily closed)',
      whatToDo:
        'Open Google Maps -> "Your Business Profile" -> "Edit profile" -> "Business status" and switch the status back to Open.',
      whyItMatters: isPermClosed
        ? 'Google Maps shows a red Permanently Closed label and stops recommending your shop until you reopen it.'
        : 'Visitors skip shops marked Temporarily Closed because they assume the store is shut.',
      effort: 'low',
      impact: 'high',
      priorityScore: 100,
      sectionId: 'profile',
    });
  }

  const nameCheck = checksById.get('profile_name_clean');
  if (nameCheck && (nameCheck.status === 'fail' || nameCheck.status === 'partial')) {
    actions.push({
      id: 'act_clean_name',
      kind: 'finding',
      title: 'Double-check your shop name for extra promotional words',
      whatToDo:
        'In "Edit profile" -> "Business name", check that every word matches your physical shop signboard without extra search words like "near me", "24x7", or "|" separators.',
      whyItMatters:
        'Keeping strictly to your real signboard name lowers the risk of automated Google Maps suspensions.',
      effort: 'low',
      impact: 'medium',
      priorityScore: 74,
      sectionId: 'profile',
    });
  }

  if (checksById.get('profile_hours')?.status === 'fail') {
    actions.push({
      id: 'act_hours',
      kind: 'finding',
      title: 'Add your opening and closing hours',
      whatToDo:
        'Open Google Maps -> "Your Business Profile" -> "Edit profile" -> "Hours" and set your daily timings (plus Sunday/holiday timings).',
      whyItMatters:
        'Customers often skip places without hours because they do not want to travel and find the shop closed.',
      effort: 'low',
      impact: 'high',
      priorityScore: 98,
      sectionId: 'profile',
    });
  }

  if (checksById.get('profile_phone')?.status === 'fail') {
    actions.push({
      id: 'act_phone',
      kind: 'finding',
      title: 'Add a working phone or WhatsApp number',
      whatToDo:
        'Add your primary mobile or landline number under "Contact" in your Google Business Profile.',
      whyItMatters:
        'People searching nearby frequently call first to confirm availability, rates, or directions.',
      effort: 'low',
      impact: 'high',
      priorityScore: 95,
      sectionId: 'profile',
    });
  }

  const photoCheck = checksById.get('photos_count');
  if (photoCheck && (photoCheck.status === 'fail' || photoCheck.status === 'partial')) {
    const visible = listing.photos.length;
    const missingPhotos =
      visible > 0
        ? Math.max(0, SCORING_CONFIG.photos.targetCount - visible)
        : undefined;
    actions.push({
      id: 'act_photos',
      kind: 'finding',
      title:
        visible === 0
          ? `Upload at least 6–${SCORING_CONFIG.photos.targetCount} clear photos`
          : `Add ${missingPhotos} more bright photo${missingPhotos === 1 ? '' : 's'}`,
      whatToDo: photoSuggestionsForBucket(bucket),
      whyItMatters:
        'Listings with sharp, recent photos look trustworthy and help visitors recognize your entrance immediately.',
      effort: 'low',
      impact: 'high',
      priorityScore: visible === 0 ? 94 : 84,
      sectionId: 'photos',
      ...(missingPhotos ? { meta: { missingPhotos } } : {}),
    });
  }

  if (checksById.get('photos_quality')?.status === 'partial') {
    actions.push({
      id: 'act_photo_quality',
      kind: 'finding',
      title: 'Add sharp, higher-resolution photos (720px+ wide)',
      whatToDo:
        'Current visible photos are under 720px wide; upload original camera photos instead of small thumbnails or compressed screenshots.',
      whyItMatters:
        'Higher-resolution photos stay crisp on large phones and give a stronger first impression on Google Maps.',
      effort: 'low',
      impact: 'medium',
      priorityScore: 72,
      sectionId: 'photos',
    });
  }

  const reviewVolumeCheck = checksById.get('reviews_volume');
  const reviewRecencyCheck = checksById.get('reviews_recency');
  if (
    reviewVolumeCheck?.status !== 'pass' ||
    reviewRecencyCheck?.status === 'fail'
  ) {
    const targetReviews = getNextReviewMilestone(
      listing.userRatingCount ?? 0,
      competitors.medianReviewCount,
    );

    actions.push({
      id: 'act_get_reviews',
      kind: 'finding',
      title: 'Invite all customers to share honest Google reviews',
      whatToDo:
        bucket === 'society'
          ? `Share your Google Maps review link in the society WhatsApp group once and invite residents or regular visitors to leave honest feedback (next milestone: ${targetReviews} reviews).`
          : `Place your Google review QR code at the billing counter or share the review link on WhatsApp so every customer can leave honest feedback (next milestone: ${targetReviews} reviews).`,
      whyItMatters:
        'Steady, genuine feedback helps future visitors know what to expect before visiting.',
      effort: 'medium',
      impact: 'high',
      priorityScore: 88,
      sectionId: 'reviews',
      meta: {
        targetReviews,
        ...(bucket === 'society' ? { isSociety: true } : {}),
      },
    });
  }

  const compRatingCheck = checksById.get('comp_rating');
  const compReviewsCheck = checksById.get('comp_reviews');
  if (
    competitors.availabilityReason === 'available' &&
    (compRatingCheck?.status === 'fail' || compReviewsCheck?.status === 'fail')
  ) {
    actions.push({
      id: 'act_competitiveness',
      kind: 'finding',
      title: 'Close the visibility gap with nearby peers',
      whatToDo:
        'Review what nearby listings display clearly (timings, photos, common praise in reviews) and keep inviting every customer for honest feedback while resolving repeat service complaints.',
      whyItMatters:
        'Customers comparing several nearby places often read both star ratings and review volume before deciding where to visit. (Higher review counts do not guarantee ranking changes.)',
      effort: 'medium',
      impact: 'medium',
      priorityScore: 75,
      sectionId: 'competitiveness',
    });
  }

  const ratingCheck = checksById.get('reviews_rating');
  if (
    ratingCheck?.status === 'fail' &&
    (listing.userRatingCount ?? 0) > 0 &&
    listing.rating
  ) {
    actions.push({
      id: 'act_fix_rating',
      kind: 'finding',
      title: 'Read your lowest-rated reviews and fix common complaints',
      whatToDo:
        'Check your 1-star and 2-star reviews to spot repeat issues (wait time, cleanliness, wrong pin, or behaviour) and address them directly.',
      whyItMatters:
        'A rating below 3.8★ causes many nearby searchers to pick a higher-rated neighbour instead.',
      effort: 'high',
      impact: 'high',
      priorityScore: 80,
      sectionId: 'reviews',
    });
  }

  if (checksById.get('profile_website')?.status === 'fail') {
    actions.push({
      id: 'act_website',
      kind: 'finding',
      title: 'Add a website, Instagram, or WhatsApp link',
      whatToDo: websiteTipForBucket(bucket),
      whyItMatters:
        'Gives visitors an instant way to view your menu, catalogue, or message you without calling.',
      effort: 'low',
      impact: 'medium',
      priorityScore: 76,
      sectionId: 'profile',
    });
  }

  if (checksById.get('profile_category')?.status === 'fail') {
    actions.push({
      id: 'act_category',
      kind: 'finding',
      title: 'Choose the most exact primary category',
      whatToDo:
        'In "Edit profile" -> "Business category", replace any generic label with the exact match (for example "Tea Store", "Kirana Store", or "Housing Society").',
      whyItMatters:
        'Google uses your primary category to decide which local searches show your listing.',
      effort: 'low',
      impact: 'high',
      priorityScore: 90,
      sectionId: 'profile',
    });
  }

  // Universal best-practice tips (cannot be checked via public Places API)
  actions.push({
    id: 'act_reply_reviews',
    kind: 'tip',
    title: 'Reply to your recent customer reviews',
    whatToDo:
      'Open Google Maps -> "Reviews" and thank positive reviewers by name; reply politely to any complaints. (Public data does not show owner replies.)',
    whyItMatters:
      'Active owner replies build trust with new customers reading your reviews before visiting.',
    effort: 'low',
    impact: 'medium',
    priorityScore: 70,
    sectionId: 'reviews',
  });

  // Pad with useful general tips when direct findings are few
  if (actions.length < 5) {
    actions.push(
      {
        id: 'act_verify_pin',
        kind: 'tip',
        title: 'Double-check your map pin and entrance directions',
        whatToDo:
          'Tap "Directions" from a friend\'s phone 1 km away to confirm Google Maps leads straight to your gate or shopfront.',
        whyItMatters:
          'Accurate pins prevent lost customers and frustrated delivery riders.',
        effort: 'low',
        impact: 'medium',
        priorityScore: 60,
        sectionId: 'profile',
      },
      {
        id: 'act_fresh_photos',
        kind: 'tip',
        title: 'Post 1–2 fresh photos every month',
        whatToDo:
          'Upload updated photos of seasonal items, new boards, or clean exteriors every few weeks.',
        whyItMatters:
          'Fresh photos signal to both Google and customers that the place is active right now.',
        effort: 'low',
        impact: 'medium',
        priorityScore: 58,
        sectionId: 'photos',
      },
      {
        id: 'act_description_services',
        kind: 'tip',
        title: 'Fill in your business description and services in the Maps app',
        whatToDo:
          'Inside your Google Business Profile, add a short 2-line description mentioning your area/landmark and key offerings.',
        whyItMatters:
          'Helps visitors understand what you offer at a glance (not exposed via public API, so verify inside your owner app).',
        effort: 'low',
        impact: 'medium',
        priorityScore: 55,
        sectionId: 'profile',
      },
      {
        id: 'act_holiday_hours',
        kind: 'tip',
        title: 'Keep festival and holiday hours updated',
        whatToDo:
          'Before major festivals or public holidays, mark special hours in your Google Business Profile.',
        whyItMatters:
          'Prevents wasted trips and negative 1-star reviews from visitors arriving when shut.',
        effort: 'low',
        impact: 'low',
        priorityScore: 45,
        sectionId: 'profile',
      },
    );
  }

  return actions
    .sort((a, b) => b.priorityScore - a.priorityScore)
    .slice(0, 8);
}
