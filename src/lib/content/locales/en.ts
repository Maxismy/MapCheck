import type { LocaleBundle } from '../i18n-types';

const enLocale: LocaleBundle = {
  ui: {
    tagline: 'Free Google Maps checkup',
    freeBadge: 'Free · No Login',
    demoDataBadge: 'SAMPLE DATA',
    heroTitle: 'Check if customers can find your shop on Google Maps',
    heroSubtitle:
      'Paste your Google Maps link OR type your shop name & area. We will show what is missing and how to fix it in minutes.',
    inputLabel: 'Google Maps link or Shop name + area',
    inputPlaceholder:
      'e.g. https://maps.app.goo.gl/... OR Ramesh Kirana Kothrud Pune',
    clear: 'Clear',
    checkButton: 'Check My Shop',
    checking: 'Checking your shop...',
    howToTitle: 'Two easy ways to check:',
    howToStep1: 'Paste your Google Maps Share link, OR',
    howToStep2: 'Just type your Shop Name + Area (like "Ganesh Tea Indiranagar").',
    samplesTitle: 'See a sample report first',
    samplesSubtitle: 'Tap any example below to see how it works:',
    demoBannerTitle: 'Sample Preview Mode',
    demoBannerBody:
      'This is sample data so you can test for free. Live Google data needs GOOGLE_PLACES_API_KEY in .env.local.',
    outOf100: 'out of 100',
    reviewsWord: 'reviews',
    photosWord: 'photos',
    listen: 'Listen',
    stopVoice: 'Stop Voice',
    shareWhatsApp: 'Send on WhatsApp',
    savePdf: 'Save PDF',
    checkAnother: 'Check Another Shop',
    openOnMaps: 'Open on Google Maps',
    stepsTitle: 'Steps to Improve Your Shop',
    stepsSubtitle:
      'Start from Step 1. These are the easiest fixes that help the most.',
    whyHelps: 'Why it helps:',
    markDone: 'Mark Done',
    doneLabel: 'Done',
    doneCount: (done, total) => `${done} of ${total} done`,
    scoreBreakdownTitle: 'How Your Score Was Calculated',
    scoreBreakdownSubtitle: 'Tap any row to see what we found.',
    nearbyTitle: 'Shops Near You',
    nearbyEmpty: 'Not enough similar places found nearby to compare.',
    starRatingLabel: 'Star Rating',
    customerReviewsLabel: 'Customer Reviews',
    nearbyAvg: 'nearby average:',
    nearbyListingsPrefix: 'Nearby listings',
    qrTitle: 'Free Review Poster for Your Counter',
    qrSubtitle:
      'Print this and keep it near your billing counter so every customer can scan and share an honest Google review.',
    qrPrintBtn: 'Print Review Poster',
    qrScanHint: 'Scan with phone camera to review us on Google Maps',
    qrDemoNote:
      'Demo link shown. With a live Google Places key, this QR links directly to your shop review box.',
    replyTitle: 'Ready-to-Use Review Replies',
    replySubtitle:
      'Tap Copy and paste inside Google Maps when replying to customers.',
    replyPositiveLabel: 'For a 4★ or 5★ happy customer',
    replyPositiveText:
      'Thank you so much for visiting us and sharing your kind words! We look forward to serving you again soon.',
    replyNegativeLabel: 'For a low rating or complaint',
    replyNegativeText:
      'Thank you for telling us about your experience. We are sorry for the trouble and will fix this right away. Please call or visit us so we can make it right.',
    copyBtn: 'Copy Reply',
    copiedBtn: 'Copied!',
    descTitle: 'Ready-to-Use Shop Description',
    descSubtitle:
      'Copy this and paste it into "Edit profile -> Description" on Google Maps.',
    descShuffle: 'Try Another Wording',
    descCopy: 'Copy Description',
    photoListTitle: '4 Photos to Click Today',
    photoListSubtitle:
      'Take these 4 clear photos in daylight and upload them to Google Maps:',
    aboutTitle: 'About this checkup',
    claimShopPrompt: 'Own this shop? Claim or manage on Google ->',
    progressBaselineLabel: 'Saved on this phone — check again next week to track growth.',
    progressDeltaLabel: (delta, prevScore) =>
      delta > 0
        ? `+${delta} pts since last check (was ${prevScore})`
        : delta < 0
          ? `${delta} pts since last check (was ${prevScore})`
          : `Same score (${prevScore}) as last check`,
    beatGoalTitle: 'To match top neighbour',
    beatGoalNeedReviews: (needed, targetName) =>
      `Need ${needed} more reviews to catch ${targetName}`,
    beatGoalNeedRating: (targetRating, targetName) =>
      `Raise rating toward ${targetRating.toFixed(1)}★ (${targetName})`,
    beatGoalAhead: 'You already match or lead the top nearby shop here!',
    reviewHighlightsTitle: 'What recent customers are saying',
    waSiteTitle: 'No website? Make a free WhatsApp shop link',
    waSiteSubtitle:
      'Enter your 10-digit Indian mobile number to build a clickable link for the Google Maps Website box.',
    waPhonePlaceholder: '98XXXXXXXX (10-digit mobile)',
    waInvalidPhoneHint: 'Enter a valid 10-digit Indian mobile number starting with 6–9.',
    waAskReviewTitle: 'Share this review link with a customer',
    waAskReviewBtn: 'Send on WhatsApp',
    waReviewMessageTemplate: (shopName, url) =>
      `Namaste! Thank you for visiting ${shopName}. We would appreciate your honest feedback on Google Maps: ${url}`,
    permClosedBadge: 'Permanently Closed',
    permClosedNotice:
      'This shop is marked Permanently Closed on Google Maps — customers cannot rely on this listing until you reopen it.',
    confirmShopHeading: 'Is this your shop?',
    confirmShopYes: 'Yes, show my report',
    confirmShopNo: 'No, search again',
    actionKindFinding: 'From your listing',
    actionKindTip: 'General tip',
    sectionExcluded: 'Skipped (no nearby data)',
    verdicts: {
      good: 'Your listing looks good!',
      okay: 'Your listing is okay, with a few gaps.',
      needs_work: 'Needs fixing — customers may miss you.',
    },
    effort: { low: 'Quick (2 mins)', medium: 'Takes 10 mins', high: 'Takes time' },
    impact: { high: 'Very helpful', medium: 'Helpful', low: 'Good to have' },
    sections: {
      profile: 'Basic Shop Details',
      photos: 'Shop Photos',
      reviews: 'Ratings & Reviews',
      competitiveness: 'Compared to Nearby Shops',
    },
    checks: {
      profile_operational: 'Listing open status',
      profile_phone: 'Phone number listed',
      profile_hours: 'Opening hours',
      profile_website: 'Website or WhatsApp link',
      profile_category: 'Specific business category',
      profile_name_clean: 'Name hygiene (signboard match)',
      photos_count: 'Photo count (up to 10 visible)',
      photos_quality: 'High-resolution photos (720px+)',
      reviews_rating: 'Overall star rating',
      reviews_volume: 'Total review volume',
      reviews_recency: 'Recent review activity',
      comp_unavailable: 'Nearby comparison',
      comp_rating: 'Rating vs. nearby listings',
      comp_reviews: 'Reviews vs. nearby listings',
    },
    sectionSummaries: {
      profileComplete: 'All key contact and profile details are complete.',
      profileMissing: (n) => `${n} key profile detail${n === 1 ? ' is' : 's are'} missing.`,
      photosNone: 'No photos are visible — listings with photos earn much more trust.',
      photosGood: 'Good photo coverage across the photos visible via the API.',
      photosLow: (n) => `Only ${n} photo${n === 1 ? '' : 's'} visible; adding clear photos will help visitors.`,
      reviewsNone: 'No customer reviews yet — getting your first 10 reviews is top priority.',
      reviewsActive: (r, c) => `${r}★ across ${c} reviews with recent activity.`,
      reviewsSlow: (r, c) => `${r}★ across ${c} reviews, but recent reviews are slowing down.`,
      reviewsUnknownRecency: (r, c) => `${r}★ across ${c} reviews (recent activity cannot be confirmed from sample).`,
      compExcluded: 'Not enough nearby listings in the same category to benchmark (excluded from score).',
      compAhead: 'Matching or leading nearby listings on rating and reviews.',
      compStrongRating: 'Your rating is strong; building more reviews will help you beat nearby shops.',
      compBehind: 'Nearby listings currently have stronger ratings or more reviews.',
    },
    checkNeighbourBtn: "Check a Neighbour's Shop",
    checkNeighbourText: (url) =>
      `Namaste! Check your shop's Google Maps visibility free in 10 seconds with MapCheck: ${url}`,
    shareProgressBtn: 'Share Score Progress',
    shareProgressText: (shopName, prev, curr, url) =>
      `Our Google Maps shop score for ${shopName} went from ${prev}/100 to ${curr}/100 on MapCheck! Check yours free: ${url}`,
    guideLinkLabel: 'Step-by-step guide ->',
    fixItStartBtn: 'Step-by-step Fix-it mode',
    fixItExitBtn: 'View all steps',
    fixItStepOf: (current, total) => `Fix ${current} of ${total}`,
    fixItDoneNextBtn: 'Done — Next fix',
    fixItSkipBtn: 'Skip for now',
    fixItAllDoneTitle: 'All steps marked done!',
    fixItAllDoneBody:
      'Great work. Google Maps takes a few days to reflect new photos and details — set a 30-day reminder below to re-check your score.',
    helperSendBtn: 'Send steps to helper',
    helperWaIntro: (shopName) =>
      `Hi, please help apply these Google Maps fixes for *${shopName}*:`,
    reminderTitle: '30-day re-check reminder',
    reminderSubtitle:
      'Re-check your shop next month after new customer reviews and photos appear.',
    reminderGoogleCalBtn: 'Add to Google Calendar',
    reminderIcsBtn: 'Download reminder (.ics)',
    feedbackWrongBtn: 'Is this wrong?',
    feedbackSentLabel: 'Flagged — thank you',
    reviewThemesTitle: 'What customers mention in sampled reviews',
    reviewThemeLine: (count, total, themeLabel) =>
      `${count} of ${total} sampled reviews mention ${themeLabel}`,
    reviewThemes: {
      parking: 'parking',
      price: 'pricing',
      cleanliness: 'cleanliness',
      wait: 'wait time',
      staff: 'staff & service',
      quality: 'quality & taste',
    },
    starterKitTitle: '4-in-1 Shop Starter Kit (A4 Print)',
    starterKitSubtitle:
      'Review QR, Directions QR, WhatsApp QR, and Instagram QR on one printable sheet.',
    starterKitInstaPlaceholder: 'Instagram username (optional, e.g. myshop)',
    starterKitReviewLabel: '1. Google Review',
    starterKitDirectionsLabel: '2. Maps Directions',
    starterKitWhatsappLabel: '3. WhatsApp Chat',
    starterKitInstaLabel: '4. Instagram Page',
    starterKitAddWaHint: 'Enter your 10-digit WhatsApp number above to unlock this QR',
    starterKitAddInstaHint: 'Type your Instagram username above to unlock this QR',
    starterKitPrintBtn: 'Print 4-QR Starter Kit',
    aeoTitle: 'AI Search & Voice Readiness (AEO)',
    aeoSubtitle:
      'A transparent checklist of structured public details and draft Q&As (zero AI keys). Does not predict or guarantee AI search placement.',
    aeoScoreLabel: (score) => `AI Readiness: ${score}/100`,
    aeoPromptLabel: 'Example customer AI search',
    aeoFaqTitle: '5 Ready Customer Q&As (paste in Google Q&A or website)',
    aeoFaqCopyBtn: 'Copy all 5 Q&As',
    aeoSchemaTitle: 'Schema.org JSON-LD (for website / bio page)',
    aeoSchemaCopyBtn: 'Copy JSON-LD Code',
    aeoSignals: {
      entity: 'Clean name + category',
      area: 'Verified area address',
      hours: 'Opening hours clear',
      contact: 'Phone or website link',
      proof: 'Reviews & rating proof',
    },
    homeCreateCtaPrompt: 'Shop not on Google Maps yet?',
    homeCreateCtaBtn: 'Prepare & create your free listing ->',
    createPageTitle: 'Prepare Your New Google Maps Listing',
    createPageSubtitle:
      'Avoid rookie suspension mistakes and video-verification failures. Prepare everything offline in 2 minutes, then submit directly on Google.',
    createZeroQuotaNote:
      'Runs 100% locally in your browser — $0 cost, uses zero Google API quota, and stores nothing on our servers.',
    createStepDetailsTitle: 'Step 1 · Enter basic shop details',
    createShopNameLabel: 'Exact shop signboard name',
    createShopNamePlaceholder: 'e.g. Ramesh Kirana Store',
    createNameCleanOk: 'Clean signboard name — safe against Google keyword filters.',
    createCategoryLabel: 'Shop type',
    createAreaLabel: 'Locality, landmark & city',
    createAreaPlaceholder: 'e.g. Near Bus Stand, Kothrud, Pune',
    createPhoneLabel: '10-digit mobile / WhatsApp number',
    createHoursLabel: 'Opening & closing timings',
    createVerifyTitle: 'Step 2 · 3-Point Video Verification Prep Checklist',
    createVerifyItems: [
      'Unlock the shop shutter on video and film the permanent signboard matching the exact name entered above.',
      'Step inside and film your counter, shelves, or billing desk so Google sees an active business.',
      'Show nearby street board or neighbouring shop landmark in the same unbroken video clip.',
    ],
    createPackTitle: 'Step 3 · Ready Description, AI Q&As & Setup Pack',
    createOpenGoogleBtn: 'Open Google Business Profile Setup',
    createShareHelperBtn: 'Send setup pack to helper on WhatsApp',
    createBackToScanner: 'Back to MapCheck Scanner',
    createDefaultSampleName: 'Ramesh Kirana Store',
    createCustomCategoryPlaceholder: 'Type exact shop category (e.g. Florist, Tyre Repair)',
    createCustomHoursOption: 'Custom timings...',
    createCustomHoursPlaceholder: 'e.g. 9:30 AM – 8:30 PM (Closed Tuesdays)',
    createCategoryOptions: {
      kirana: 'Kirana & Grocery Store',
      eatery: 'Tea Stall, Cafe & Restaurant',
      bakery: 'Bakery & Sweet Shop',
      salon: 'Hair Salon & Beauty Parlour',
      pharmacy: 'Medical Store & Pharmacy',
      tailor: 'Tailor, Boutique & Garments',
      repair: 'Mobile, Electronics & Repair',
      hardware: 'Hardware, Electrical & Sanitary',
      clinic: 'Clinic, Doctor & Dental',
      tuition: 'Coaching & Tuition Center',
      society: 'Housing Society / Apartment',
      custom: 'Other / Custom Category...',
    },
    createHoursPresets: [
      '9:00 AM – 9:00 PM (Daily)',
      '8:00 AM – 10:00 PM (Daily)',
      '10:00 AM – 8:30 PM (Mon–Sat)',
      '7:00 AM – 11:00 PM (Daily)',
      'Open 24 Hours',
    ],
    createReadinessTitle: 'Launch & AI Readiness Check',
    createReadinessSignals: {
      name: 'Clean signboard name',
      area: 'Locality & landmark filled',
      hours: 'Opening hours set',
      contact: 'WhatsApp link ready',
      video: 'Video checklist ready (3/3)',
    },
    createHelperPackHeader: (shopName) => `Google Business Setup Pack for *${shopName}*`,
    createHelperCategoryPrefix: 'Category:',
    createHelperAreaPrefix: 'Area:',
    createHelperHoursPrefix: 'Hours:',
    createHelperPhonePrefix: 'Phone:',
    createHelperWebsitePrefix: 'Website box link:',
    createHelperDescPrefix: 'Shop Description:',
    createHelperCreateLinkPrefix: 'Create Link:',
    aeoDraftBadge: 'Draft — confirm bracketed facts',
    aboutDisclosures: {
      sampleMode:
        'Demo / Sample Mode is active ($0 local mode) — sample listing data is shown instead of live Google Places calls.',
      publicLimits:
        'Public Google Places data returns up to 5 top reviews and up to 10 visible photos.',
      reviewsDisabled:
        'Review samples are disabled in server settings; recency and review text themes are marked N/A rather than failed.',
      privateMetrics:
        'Owner review replies, total photo counts, and private search/call views are not exposed by the public API.',
    },
    footerNav: {
      createListing: 'Create Listing',
      guides: 'Guides',
      howWeCalculate: 'How We Calculate',
      privacy: 'Privacy',
      terms: 'Terms',
      notAffiliated:
        'MapCheck is an independent free utility — not affiliated with Google LLC.',
    },
  },
  actions: {
    act_reopen_shop: {
      title: 'Mark your listing as reopened on Google Maps',
      whatToDo:
        'Open Google Maps -> "Your Business Profile" -> "Edit profile" -> "Business status" and switch the status back to Open.',
      whyItMatters:
        'Google Maps hides or marks closed shops in red, stopping customers from visiting until reopened.',
    },
    act_clean_name: {
      title: 'Double-check your shop name for extra promotional words',
      whatToDo:
        'In "Edit profile" -> "Business name", check that every word matches your physical shop signboard without extra search words like "near me", "24x7", or "|" separators.',
      whyItMatters:
        'Keeping strictly to your real signboard name lowers the risk of automated Google Maps suspensions.',
    },
    act_hours: {
      title: 'Add your opening and closing hours',
      whatToDo:
        'Open Google Maps -> "Your Business Profile" -> "Edit profile" -> "Hours" and set your daily timings (plus Sunday/holiday timings).',
      whyItMatters:
        'Customers often skip places without hours because they do not want to travel and find the shop closed.',
    },
    act_phone: {
      title: 'Add a working phone or WhatsApp number',
      whatToDo:
        'Add your primary mobile or landline number under "Contact" in your Google Business Profile.',
      whyItMatters:
        'People searching nearby frequently call first to confirm availability, rates, or directions.',
    },
    act_photos: {
      title: 'Upload at least 6–8 clear photos',
      whatToDo:
        'Add bright daytime photos of your storefront sign, interior workspace, and popular products or menu.',
      whyItMatters:
        'Listings with sharp, recent photos look trustworthy and help visitors recognize your entrance immediately.',
    },
    act_photo_quality: {
      title: 'Add sharp, higher-resolution photos (720px+ wide)',
      whatToDo:
        'Current visible photos are under 720px wide; upload original camera photos instead of small thumbnails or compressed screenshots.',
      whyItMatters:
        'Higher-resolution photos stay crisp on large phones and give a stronger first impression on Google Maps.',
    },
    act_get_reviews: {
      title: 'Invite all customers to share honest Google reviews',
      whatToDo:
        'Place your Google review QR code at the billing counter or share the review link on WhatsApp so every customer can leave honest feedback.',
      whyItMatters:
        'Steady, genuine feedback helps future visitors know what to expect before visiting.',
    },
    act_competitiveness: {
      title: 'Close the visibility gap with nearby peers',
      whatToDo:
        'Compare what nearby listings display clearly (timings, photos, common feedback) and keep inviting every customer for honest reviews while addressing repeat complaints.',
      whyItMatters:
        'Customers comparing nearby places often check both star ratings and review volume. (Higher review counts do not guarantee ranking changes.)',
    },
    act_fix_rating: {
      title: 'Read your lowest-rated reviews and fix common complaints',
      whatToDo:
        'Check your 1-star and 2-star reviews to spot repeat issues (wait time, cleanliness, wrong pin, or behaviour) and address them directly.',
      whyItMatters:
        'A rating below 3.8★ causes many nearby searchers to pick a higher-rated neighbour instead.',
    },
    act_website: {
      title: 'Add a website, Instagram, or WhatsApp link',
      whatToDo:
        'Add your website, Instagram page, or a WhatsApp click-to-chat link (wa.me/91...) in the Website field so customers can reach you in one tap.',
      whyItMatters:
        'Gives visitors an instant way to view your menu, catalogue, or message you without calling.',
    },
    act_category: {
      title: 'Choose the most exact primary category',
      whatToDo:
        'In "Edit profile" -> "Business category", replace any generic label with the exact match (for example "Tea Store", "Kirana Store", or "Housing Society").',
      whyItMatters:
        'Google uses your primary category to decide which local searches show your listing.',
    },
    act_reply_reviews: {
      title: 'Reply to your recent customer reviews',
      whatToDo:
        'Open Google Maps -> "Reviews" and thank positive reviewers by name; reply politely to any complaints. (Public data does not show owner replies.)',
      whyItMatters:
        'Active owner replies build trust with new customers reading your reviews before visiting.',
    },
    act_verify_pin: {
      title: 'Double-check your map pin and entrance directions',
      whatToDo:
        'Tap "Directions" from a friend\'s phone 1 km away to confirm Google Maps leads straight to your gate or shopfront.',
      whyItMatters:
        'Accurate pins prevent lost customers and frustrated delivery riders.',
    },
    act_fresh_photos: {
      title: 'Post 1–2 fresh photos every month',
      whatToDo:
        'Upload updated photos of seasonal items, new boards, or clean exteriors every few weeks.',
      whyItMatters:
        'Fresh photos signal to both Google and customers that the place is active right now.',
    },
    act_description_services: {
      title: 'Fill in your business description and services in the Maps app',
      whatToDo:
        'Inside your Google Business Profile, add a short 2-line description mentioning your area/landmark and key offerings.',
      whyItMatters:
        'Helps visitors understand what you offer at a glance (not exposed via public API, so verify inside your owner app).',
    },
    act_holiday_hours: {
      title: 'Keep festival and holiday hours updated',
      whatToDo:
        'Before major festivals or public holidays, mark special hours in your Google Business Profile.',
      whyItMatters:
        'Prevents wasted trips and negative 1-star reviews from visitors arriving when shut.',
    },
  },
  societyReviewAction: {
    title: 'Invite residents for honest Google reviews',
    whatToDo:
      'Share your Google Maps review link in the society WhatsApp group once so residents and visitors can verify the gate and rate cleanly.',
    whyItMatters:
      'Updated reviews confirm the right entrance pin for guests and delivery riders.',
  },
  missingPhotosTitle: (n) => `Add ${n} more bright photo${n === 1 ? '' : 's'}`,
  reviewGoalSuffix: (t) => ` (next goal: ${t}+ reviews)`,
  whatsappHeader: (n, s) => `*MapCheck Shop Score for ${n}: ${s}/100*`,
  whatsappSub: 'Top steps to get more customers:',
  whatsappFooterPrefix: 'Check your shop free:',
};

export default enLocale;
