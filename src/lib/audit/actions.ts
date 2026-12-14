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

/**
 * Generates 5 to 10 deterministic, plain-language actions ranked by impact over effort.
 * Designed for $0 zero-LLM reliability; Step 3 can optionally polish wording via Gemini Flash.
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

  if (checksById.get('profile_hours')?.status === 'fail') {
    actions.push({
      id: 'act_hours',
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
    actions.push({
      id: 'act_photos',
      title:
        visible === 0
          ? 'Upload at least 6–8 clear photos'
          : `Add ${Math.max(3, 8 - visible)} more bright photos`,
      whatToDo: photoSuggestionsForBucket(bucket),
      whyItMatters:
        'Listings with sharp, recent photos look trustworthy and help visitors recognize your entrance immediately.',
      effort: 'low',
      impact: 'high',
      priorityScore: visible === 0 ? 94 : 84,
      sectionId: 'photos',
    });
  }

  if (checksById.get('photos_quality')?.status === 'partial') {
    actions.push({
      id: 'act_photo_quality',
      title: 'Replace blurry or dark photos with daylight shots',
      whatToDo:
        'Take photos outdoors in daylight with your phone camera held steady (avoid screenshots or WhatsApp-forwarded compressed images).',
      whyItMatters:
        'Clear photos make a stronger first impression on Google Maps search results.',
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
    const targetReviews =
      competitors.medianReviewCount && competitors.medianReviewCount > (listing.userRatingCount ?? 0)
        ? Math.max(15, competitors.medianReviewCount)
        : 25;

    actions.push({
      id: 'act_get_reviews',
      title: 'Ask happy customers for Google reviews each week',
      whatToDo:
        bucket === 'society'
          ? `Share your Google Maps review link in the society WhatsApp group once and invite residents or regular visitors to leave honest feedback (aim toward ${targetReviews}+ reviews).`
          : `Print your Google review QR code at the billing counter or share the review link on WhatsApp right after a good order (aim toward ${targetReviews}+ reviews).`,
      whyItMatters:
        'Both steady recent reviews and higher review counts help new customers choose you over nearby alternatives.',
      effort: 'medium',
      impact: 'high',
      priorityScore: 88,
      sectionId: 'reviews',
    });
  }

  if (checksById.get('reviews_rating')?.status === 'fail') {
    actions.push({
      id: 'act_fix_rating',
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

  // Universal best-practice reminder (owner replies cannot be checked via public Places API)
  actions.push({
    id: 'act_reply_reviews',
    title: 'Reply to your recent customer reviews',
    whatToDo:
      'Open Google Maps -> "Reviews" and thank positive reviewers by name; reply politely to any complaints. (Note: public listing data does not show us whether you already replied.)',
    whyItMatters:
      'Active owner replies build trust with new customers reading your reviews before visiting.',
    effort: 'low',
    impact: 'medium',
    priorityScore: 70,
    sectionId: 'reviews',
  });

  // Ensure at least 5 useful actions even for high-scoring listings
  if (actions.length < 5) {
    actions.push(
      {
        id: 'act_verify_pin',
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
        title: 'Fill in your business description and services in the Maps app',
        whatToDo:
          'Inside your Google Business Profile, add a short 2-line description mentioning your area/landmark and key offerings.',
        whyItMatters:
          'Helps visitors understand what you offer at a glance (not visible via public API, so check inside your owner app).',
        effort: 'low',
        impact: 'medium',
        priorityScore: 55,
        sectionId: 'profile',
      },
      {
        id: 'act_holiday_hours',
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
