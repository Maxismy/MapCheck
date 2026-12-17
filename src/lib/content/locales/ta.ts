import type { LocaleBundle } from '../i18n-types';

const taLocale: LocaleBundle = {
  ui: {
    tagline: 'இலவச Google Maps பரிசோதனை',
    freeBadge: 'இலவசம் · லாகின் இல்லை',
    demoDataBadge: 'SAMPLE DATA · மாதிரி',
    heroTitle: 'வாடிக்கையாளர்கள் உங்கள் கடையை Google Maps-இல் எளிதாகக் கண்டுபிடிக்கிறார்களா?',
    heroSubtitle:
      'உங்கள் Google Maps இணைப்பை ஒட்டவும் அல்லது கடை பெயர் + பகுதியைத் தட்டச்சு செய்யவும். என்ன குறை உள்ளது, எப்படி சரி செய்வது என்பதை எளிமையாகச் சொல்கிறோம்.',
    inputLabel: 'Google Maps இணைப்பு அல்லது கடை பெயர் + பகுதி',
    inputPlaceholder:
      'எ.கா. https://maps.app.goo.gl/... அல்லது கணேஷ் டீ கடை தி.நகர் சென்னை',
    clear: 'அழி',
    checkButton: 'கடையைச் சோதி',
    checking: 'சோதிக்கிறது...',
    howToTitle: 'சோதிக்க இரண்டு எளிய வழிகள்:',
    howToStep1: 'Google Maps-இல் Share இணைப்பை நகலெடுத்து மேலே ஒட்டவும், அல்லது',
    howToStep2: 'கடை பெயர் + பகுதியைத் தட்டச்சு செய்யவும்.',
    samplesTitle: 'மாதிரி அறிக்கையைப் பாருங்கள்',
    samplesSubtitle: 'கீழே உள்ள ஒன்றைத் தட்டிப் பாருங்கள்:',
    demoBannerTitle: 'மாதிரி முன்னோட்டம்',
    demoBannerBody:
      'இது இலவச மாதிரித் தகவல். நேரலைத் தகவலுக்கு .env.local-இல் GOOGLE_PLACES_API_KEY சேர்க்கவும்.',
    outOf100: '100-க்கு',
    reviewsWord: 'விமர்சனங்கள்',
    photosWord: 'புகைப்படங்கள்',
    listen: 'கேளுங்கள்',
    stopVoice: 'நிறுத்து',
    shareWhatsApp: 'WhatsApp-இல் அனுப்பு',
    savePdf: 'PDF சேமி',
    checkAnother: 'மற்றொரு கடை',
    openOnMaps: 'Google Maps-இல் திற',
    stepsTitle: 'கடையை மேம்படுத்தும் எளிய படிகள்',
    stepsSubtitle: 'படி 1-இல் தொடங்குங்கள். இவை விரைவாகப் பலன் தரும் வழிகள்.',
    whyHelps: 'ஏன் இது உதவும்:',
    markDone: 'முடிந்தது',
    doneLabel: 'செய்யப்பட்டது',
    doneCount: (done, total) => `${total}-இல் ${done} முடிந்தது`,
    scoreBreakdownTitle: 'மதிப்பெண் கணக்கிடப்பட்ட விதம்',
    scoreBreakdownSubtitle: 'விவரங்களைப் பார்க்க எந்த வரியையும் தட்டவும்.',
    nearbyTitle: 'அருகிலுள்ள கடைகள்',
    nearbyEmpty: 'ஒப்பிட அருகில் போதுமான கடைகள் இல்லை.',
    starRatingLabel: 'நட்சத்திர மதிப்பீடு',
    customerReviewsLabel: 'வாடிக்கையாளர் விமர்சனங்கள்',
    nearbyAvg: 'அருகிலுள்ள சராசரி:',
    nearbyListingsPrefix: 'அருகிலுள்ள கடைகள்',
    qrTitle: 'கவுண்டருக்கான இலவச விமர்சன போஸ்டர்',
    qrSubtitle:
      'இதை அச்சிட்டு பில்லிங் கவுண்டரில் வைத்தால் வாடிக்கையாளர்கள் ஸ்கேன் செய்து Google விமர்சனம் தருவார்கள்.',
    qrPrintBtn: 'போஸ்டர் அச்சிடு',
    qrScanHint: 'Google Maps-இல் விமர்சனம் எழுத கேமராவால் ஸ்கேன் செய்யவும்',
    qrDemoNote:
      'இது மாதிரி இணைப்பு. நேரலை Google Places விசையுடன் இது உங்கள் கடையின் விமர்சனப் பக்கத்திற்குச் செல்லும்.',
    replyTitle: 'பதிலளிக்கத் தயாரான வார்த்தைகள்',
    replySubtitle: 'Google Maps-இல் வாடிக்கையாளர்களுக்குப் பதிலளிக்க நகலெடுக்கவும்.',
    replyPositiveLabel: '4★ அல்லது 5★ மகிழ்ச்சியான வாடிக்கையாளருக்கு',
    replyPositiveText:
      'எங்கள் கடைக்கு வந்தமைக்கும் உங்கள் அன்பான கருத்துக்கும் மிக்க நன்றி! மீண்டும் உங்களுக்குச் சேவை செய்யக் காத்திருக்கிறோம்.',
    replyNegativeLabel: 'குறைந்த மதிப்பீடு அல்லது புகாருக்கு',
    replyNegativeText:
      'உங்கள் கருத்தைத் தெரிவித்ததற்கு நன்றி. ஏற்பட்ட சிரமத்திற்கு வருந்துகிறோம், உடனடியாகச் சரி செய்கிறோம். தயவுசெய்து எங்களைத் தொடர்பு கொள்ளவும்.',
    copyBtn: 'நகலெடு',
    copiedBtn: 'நகலெடுக்கப்பட்டது!',
    descTitle: 'கடைக்கான தயாரான விளக்கம் (Description)',
    descSubtitle:
      'இதை நகலெடுத்து Google Maps-இல் "Edit profile -> Description"-இல் ஒட்டவும்.',
    descShuffle: 'வேறு வாசகம்',
    descCopy: 'விளக்கத்தை நகலெடு',
    photoListTitle: 'இன்று எடுக்க வேண்டிய 4 புகைப்படங்கள்',
    photoListSubtitle:
      'பகல் வெளிச்சத்தில் இந்த 4 தெளிவான புகைப்படங்களை எடுத்து பதிவேற்றவும்:',
    aboutTitle: 'இந்த பரிசோதனை பற்றி',
    claimShopPrompt: 'இது உங்கள் கடையா? Google-இல் உரிமை கோர / திருத்த ->',
    progressBaselineLabel: 'இந்த போனில் சேமிக்கப்பட்டது — முன்னேற்றம் காண அடுத்த வாரம் மீண்டும் சரிபார்க்கவும்.',
    progressDeltaLabel: (delta, prevScore) =>
      delta > 0
        ? `கடந்த முறைக்குப் பிறகு +${delta} புள்ளி (முன்பு ${prevScore})`
        : delta < 0
          ? `கடந்த முறைக்குப் பிறகு ${delta} புள்ளி (முன்பு ${prevScore})`
          : `மதிப்பெண் மாறவில்லை (${prevScore})`,
    beatGoalTitle: 'முன்னணி அருகிலுள்ள கடையை அடைய',
    beatGoalNeedReviews: (needed, targetName) =>
      `${targetName}-ஐ அடைய இன்னும் ${needed} விமர்சனங்கள் தேவை`,
    beatGoalNeedRating: (targetRating, targetName) =>
      `மதிப்பீட்டை ${targetRating.toFixed(1)}★ ஆக உயர்த்தவும் (${targetName})`,
    beatGoalAhead: 'அருகிலுள்ள கடைகளில் நீங்களே முன்னிலையில் உள்ளீர்கள்!',
    reviewHighlightsTitle: 'வாடிக்கையாளர்களின் சமீபத்திய கருத்துகள்',
    waSiteTitle: 'வெப்சைட் இல்லையா? இலவச WhatsApp கடை இணைப்பு உருவாக்குங்கள்',
    waSiteSubtitle:
      'உங்கள் 10 இலக்க WhatsApp எண்ணை உள்ளிட்டு Google Maps Website பெட்டியில் ஒட்டக்கூடிய இணைப்பைப் பெறுங்கள்.',
    waPhonePlaceholder: '98XXXXXXXX (10 இலக்க எண்)',
    waInvalidPhoneHint: '6 முதல் 9 வரை தொடங்கும் சரியான 10 இலக்க எண் உள்ளிடவும்.',
    waAskReviewTitle: 'மகிழ்ச்சியான வாடிக்கையாளருக்கு WhatsApp-இல் அனுப்பவும்',
    waAskReviewBtn: 'WhatsApp-இல் அனுப்பு',
    waReviewMessageTemplate: (shopName, url) =>
      `வணக்கம்! ${shopName}-க்கு வந்ததற்கு நன்றி. எங்கள் சேவை பிடித்திருந்தால் Google Maps-இல் உங்கள் மதிப்பீட்டைப் பகிரவும்: ${url}`,
    permClosedBadge: 'நிரந்தரமாக மூடப்பட்டது',
    permClosedNotice:
      'Google Maps-இல் இந்தக் கடை நிரந்தரமாக மூடப்பட்டதாக உள்ளது — மீண்டும் திறக்கும் வரை வாடிக்கையாளர்கள் வர மாட்டார்கள்.',
    confirmShopHeading: 'இதுதான் உங்கள் கடையா?',
    confirmShopYes: 'ஆம், அறிக்கையைக் காட்டு',
    confirmShopNo: 'இல்லை, மீண்டும் தேடு',
    actionKindFinding: 'உங்கள் பட்டியலிலிருந்து',
    actionKindTip: 'பொதுவான குறிப்பு',
    sectionExcluded: 'தவிர்க்கப்பட்டது (அருகிலுள்ள தரவு இல்லை)',
    verdicts: {
      good: 'உங்கள் பட்டியல் நன்றாக உள்ளது!',
      okay: 'பரவாயில்லை, சில விவரங்கள் சேர்க்க வேண்டும்.',
      needs_work: 'சரி செய்ய வேண்டும் — வாடிக்கையாளர்கள் தவறவிடலாம்.',
    },
    effort: { low: 'எளிது (2 நிமிடம்)', medium: '10 நிமிட வேலை', high: 'நேரம் எடுக்கும்' },
    impact: { high: 'மிக உதவியானது', medium: 'உதவியானது', low: 'நல்லது' },
    sections: {
      profile: 'கடையின் அடிப்படை விவரங்கள்',
      photos: 'கடை புகைப்படங்கள்',
      reviews: 'மதிப்பீடு & விமர்சனங்கள்',
      competitiveness: 'அருகிலுள்ள கடைகளுடன் ஒப்பீடு',
    },
    checks: {
      profile_operational: 'கடை திறந்திருக்கும் நிலை',
      profile_phone: 'தொலைபேசி எண் உள்ளது',
      profile_hours: 'திறக்கும் & மூடும் நேரம்',
      profile_website: 'வெப்சைட் / WhatsApp இணைப்பு',
      profile_category: 'சரியான கடைப் பிரிவு',
      profile_name_clean: 'பெயர் சரிபார்ப்பு (பலகைப் பெயர்)',
      photos_count: 'புகைப்பட எண்ணிக்கை (10 வரை)',
      photos_quality: 'உயர்-தெளிவுத்திறன் படங்கள் (720px+)',
      reviews_rating: 'நட்சத்திர மதிப்பீடு',
      reviews_volume: 'மொத்த விமர்சனங்கள்',
      reviews_recency: 'சமீபத்திய விமர்சனங்கள்',
      comp_unavailable: 'அருகிலுள்ள ஒப்பீடு',
      comp_rating: 'மதிப்பீடு vs அருகிலுள்ள கடைகள்',
      comp_reviews: 'விமர்சனங்கள் vs அருகிலுள்ள கடைகள்',
    },
    sectionSummaries: {
      profileComplete: 'தொடர்பு மற்றும் அடிப்படை விவரங்கள் முழுமையாக உள்ளன.',
      profileMissing: (n) => `${n} முக்கிய விவரங்கள் சேர்க்கப்படவில்லை.`,
      photosNone: 'புகைப்படங்கள் இல்லை — படங்கள் வாடிக்கையாளர் நம்பிக்கையைக் கூட்டும்.',
      photosGood: 'போதுமான தெளிவான கடை புகைப்படங்கள் உள்ளன.',
      photosLow: (n) => `${n} புகைப்படம் மட்டுமே உள்ளது; மேலும் தெளிவான படங்கள் சேர்க்கவும்.`,
      reviewsNone: 'விமர்சனங்கள் இல்லை — முதல் 10 விமர்சனங்களைப் பெறுவது முக்கியம்.',
      reviewsActive: (r, c) => `${r}★ மதிப்பீடு (${c} விமர்சனங்கள்), சமீபத்திய விமர்சனங்கள் உள்ளன.`,
      reviewsSlow: (r, c) => `${r}★ மதிப்பீடு (${c} விமர்சனங்கள்), ஆனால் புதிய விமர்சனங்கள் குறைவு.`,
      reviewsUnknownRecency: (r, c) => `${r}★ மதிப்பீடு (${c} விமர்சனங்கள் — மாதிரியில் சமீப நிலையை உறுதிசெய்ய முடியவில்லை).`,
      compExcluded: 'ஒப்பிட அருகில் போதுமான கடைகள் இல்லை (மதிப்பெண்ணில் சேர்க்கப்படவில்லை).',
      compAhead: 'மதிப்பீடு மற்றும் விமர்சனங்களில் அருகிலுள்ள கடைகளை விட முன்னணியில் உள்ளீர்கள்.',
      compStrongRating: 'உங்கள் மதிப்பீடு நன்றாக உள்ளது; அதிக விமர்சனங்கள் சேர்த்தால் முதலிடம் பிடிக்கலாம்.',
      compBehind: 'அருகிலுள்ள கடைகளில் அதிக விமர்சனங்கள் அல்லது கூடுதல் மதிப்பீடு உள்ளது.',
    },
    checkNeighbourBtn: 'பக்கத்து கடைக்கும் அனுப்புங்கள்',
    checkNeighbourText: (url) =>
      `வணக்கம்! உங்கள் கடை Google Maps-இல் எப்படி உள்ளது என 10 வினாடியில் இலவசமாகச் சோதிக்கவும்: ${url}`,
    shareProgressBtn: 'முன்னேற்றத்தைப் பகிருங்கள்',
    shareProgressText: (shopName, prev, curr, url) =>
      `MapCheck-இல் எங்கள் ${shopName} மதிப்பெண் ${prev}/100-இலிருந்து ${curr}/100 ஆக உயர்ந்தது! நீங்களும் சோதியுங்கள்: ${url}`,
    guideLinkLabel: 'படிப்படியான வழிகாட்டி ->',
    fixItStartBtn: 'ஒவ்வொன்றாகச் சரி செய் (Fix-it)',
    fixItExitBtn: 'அனைத்துப் படிகளையும் பார்',
    fixItStepOf: (current, total) => `${total}-இல் ${current}-வது படி`,
    fixItDoneNextBtn: 'முடிந்தது — அடுத்த படி',
    fixItSkipBtn: 'இப்போதைக்குத் தாவிச் செல்',
    fixItAllDoneTitle: 'அனைத்துப் படிகளும் முடிந்தன!',
    fixItAllDoneBody:
      'நன்று! Google Maps-இல் புதிய படங்களும் தகவல்களும் தெரிய சில நாட்கள் ஆகும் — 30 நாட்கள் கழித்து மீண்டும் சோதிக்க நினைவூட்டல் வையுங்கள்.',
    helperSendBtn: 'உதவியாளருக்கு அனுப்புங்கள்',
    helperWaIntro: (shopName) =>
      `வணக்கம், *${shopName}* கடையின் Google Maps-இல் இந்த மாற்றங்களைச் செய்ய உதவவும்:`,
    reminderTitle: '30 நாள் மறுபரிசோதனை நினைவூட்டல்',
    reminderSubtitle:
      'புதிய படங்கள் மற்றும் விமர்சனங்கள் சேர்ந்த பிறகு அடுத்த மாதம் மீண்டும் சோதிக்கவும்.',
    reminderGoogleCalBtn: 'Google Calendar-இல் சேர்',
    reminderIcsBtn: 'நினைவூட்டல் (.ics) பதிவிறக்கு',
    feedbackWrongBtn: 'இது தவறானதா?',
    feedbackSentLabel: 'அனுப்பப்பட்டது — நன்றி',
    reviewThemesTitle: 'வாடிக்கையாளர் விமர்சனங்களின் முக்கியக் கருத்துகள்',
    reviewThemeLine: (count, total, themeLabel) =>
      `${total}-இல் ${count} விமர்சனங்கள் "${themeLabel}" பற்றி பேசுகின்றன`,
    reviewThemes: {
      parking: 'பார்க்கிங்',
      price: 'விலை',
      cleanliness: 'சுத்தம்',
      wait: 'காத்திருப்பு நேரம்',
      staff: 'ஊழியர் சேவை',
      quality: 'தரம் / சுவை',
    },
    starterKitTitle: '4-in-1 கடை ஸ்டார்ட்டர் கிட் (A4 பிரிண்ட்)',
    starterKitSubtitle:
      'விமர்சன QR, வழி QR, WhatsApp QR மற்றும் Instagram QR ஒரே தாளில்.',
    starterKitInstaPlaceholder: 'Instagram பெயர் (விருப்பமானால், எ.கா. myshop)',
    starterKitReviewLabel: '1. Google விமர்சனம்',
    starterKitDirectionsLabel: '2. கடை வழி',
    starterKitWhatsappLabel: '3. WhatsApp அரட்டை',
    starterKitInstaLabel: '4. Instagram பக்கம்',
    starterKitAddWaHint: 'இந்த QR-க்கு மேலே 10 இலக்க WhatsApp எண்ணை உள்ளிடவும்',
    starterKitAddInstaHint: 'இந்த QR-க்கு மேலே Instagram பெயரை உள்ளிடவும்',
    starterKitPrintBtn: '4-QR ஸ்டார்ட்டர் கிட் அச்சிடு',
  },
  actions: {
    act_reopen_shop: {
      title: 'Google Maps-இல் உங்கள் கடையை மீண்டும் "Open" என மாற்றவும்',
      whatToDo:
        'Google Maps -> "Your Business Profile" -> "Edit profile" -> "Business status"-இல் Open என்பதைத் தேர்ந்தெடுக்கவும்.',
      whyItMatters:
        'மூடியதாகக் காட்டும் கடைகளை Google வாடிக்கையாளர்களுக்குக் காட்டாது.',
    },
    act_clean_name: {
      title: 'கடையின் உண்மையான பலகைப் பெயரை மட்டும் வைக்கவும்',
      whatToDo:
        '"Edit profile" -> "Business name"-இல் "best", "near me", "24x7", "|" போன்ற கூடுதல் விளம்பரச் சொற்களை நீக்கவும்.',
      whyItMatters:
        'பெயரில் கூடுதல் சொற்கள் சேர்த்தால் Google உங்கள் பட்டியலை முடக்க வாய்ப்புள்ளது.',
    },
    act_hours: {
      title: 'கடை திறக்கும் மற்றும் மூடும் நேரத்தைச் சேர்க்கவும்',
      whatToDo: 'Google Maps -> "Edit profile" -> "Hours"-இல் தினசரி நேரத்தை உள்ளிடவும்.',
      whyItMatters: 'நேரம் இல்லாவிட்டால் கடை மூடியிருக்கும் என நினைத்து வாடிக்கையாளர்கள் வர மாட்டார்கள்.',
    },
    act_phone: {
      title: 'செயல்பாட்டில் உள்ள போன் / WhatsApp எண் சேர்க்கவும்',
      whatToDo: 'Google Business Profile-இல் "Contact" பகுதியில் உங்கள் எண்ணைச் சேர்க்கவும்.',
      whyItMatters: 'வருவதற்கு முன் பொருட்கள் அல்லது வழி கேட்க பலர் அழைப்பார்கள்.',
    },
    act_photos: {
      title: 'குறைந்தது 6–8 தெளிவான புகைப்படங்களைச் சேர்க்கவும்',
      whatToDo: 'பகல் வெளிச்சத்தில் கடைப் பெயர்ப்பலகை, உள்பகுதி மற்றும் பொருட்களின் புகைப்படம் போடவும்.',
      whyItMatters: 'நல்ல புகைப்படங்கள் வாடிக்கையாளர் நம்பிக்கையை அதிகரிக்கும்.',
    },
    act_photo_quality: {
      title: 'தெளிவான உயர்-தெளிவுத்திறன் (720px+) படங்களைச் சேர்க்கவும்',
      whatToDo: 'தற்போதைய படங்கள் சிறியதாக உள்ளன; ஸ்கிரீன்ஷாட் தவிர்த்து கேமரா மூலப் படங்களைப் போடவும்.',
      whyItMatters: 'உயர்-தெளிவுத்திறன் படங்கள் பெரிய திரைகளில் தெளிவாகத் தெரியும்.',
    },
    act_get_reviews: {
      title: 'வாரம் தோறும் வாடிக்கையாளர்களிடம் Google விமர்சனம் கேட்கவும்',
      whatToDo: 'கீழே உள்ள QR போஸ்டரை கவுண்டரில் வைக்கவும் அல்லது WhatsApp-இல் அனுப்பவும்.',
      whyItMatters: 'அதிக மற்றும் புதிய விமர்சனங்கள் அதிக வாடிக்கையாளர்களைத் தரும்.',
    },
    act_fix_rating: {
      title: 'குறைந்த மதிப்பீட்டுப் புகார்களைப் படித்து சரி செய்யவும்',
      whatToDo: '1 அல்லது 2 நட்சத்திர விமர்சனங்களில் உள்ள குறைகளைச் சரி செய்யவும்.',
      whyItMatters: '3.8★-க்குக் குறைவாக இருந்தால் பலர் அருகிலுள்ள வேறு கடைக்குச் செல்வார்கள்.',
    },
    act_website: {
      title: 'இணையதளம், Instagram அல்லது WhatsApp இணைப்பு சேர்க்கவும்',
      whatToDo: 'Website பகுதியில் உங்கள் தளம் அல்லது wa.me/91... இணைப்பைச் சேர்க்கவும்.',
      whyItMatters: 'வாடிக்கையாளர்கள் ஒரு தட்டில் உங்களைத் தொடர்பு கொள்ள முடியும்.',
    },
    act_category: {
      title: 'கடைக்கான சரியான பிரிவை (Category) தேர்ந்தெடுக்கவும்',
      whatToDo: '"Edit profile" -> "Business category"-இல் சரியான வகையைத் தேர்ந்தெடுக்கவும்.',
      whyItMatters: 'சரியான பிரிவு இருந்தால்தான் சரியான தேடல்களில் கடை தெரியும்.',
    },
    act_reply_reviews: {
      title: 'சமீபத்திய விமர்சனங்களுக்குப் பதிலளிக்கவும்',
      whatToDo: 'Google Maps -> "Reviews"-இல் நன்றி சொல்லவும் மற்றும் புகார்களுக்குப் பணிவுடன் பதிலளிக்கவும்.',
      whyItMatters: 'உரிமையாளரின் பதில் புதிய வாடிக்கையாளர்களுக்கு நம்பிக்கை தரும்.',
    },
    act_verify_pin: {
      title: 'Maps-இல் கடை இருப்பிட முள் (Pin) சரியாக உள்ளதா எனப் பார்க்கவும்',
      whatToDo: '1 கி.மீ தூரத்திலிருந்து Directions போட்டு சரியான வாசலுக்கு வருகிறதா எனச் சோதிக்கவும்.',
      whyItMatters: 'சரியான பின் வாடிக்கையாளர்களும் டெலிவரியும் வழி தவறாமல் உதவும்.',
    },
    act_fresh_photos: {
      title: 'மாதம் 1–2 புதிய புகைப்படங்கள் பதிவேற்றவும்',
      whatToDo: 'புதிய பொருட்கள் அல்லது சுத்தமான கடையின் படங்களை அவ்வப்போது சேர்க்கவும்.',
      whyItMatters: 'கடை தற்போது செயல்படுகிறது என்பதை இது காட்டும்.',
    },
    act_description_services: {
      title: 'Google Maps-இல் கடை பற்றிய சிறிய விளக்கம் சேர்க்கவும்',
      whatToDo: 'கீழே உள்ள தயாரான விளக்கத்தை நகலெடுத்து உங்கள் சுயவிவரத்தில் ஒட்டவும்.',
      whyItMatters: 'உங்களிடம் என்ன கிடைக்கும் என்பதைப் புதியவர்கள் உடனே புரிந்துகொள்வார்கள்.',
    },
    act_holiday_hours: {
      title: 'பண்டிகை மற்றும் விடுமுறை நேரங்களைப் புதுப்பிக்கவும்',
      whatToDo: 'முக்கியப் பண்டிகைகளுக்கு முன் சிறப்பு நேரத்தை Google Profile-இல் குறிக்கவும்.',
      whyItMatters: 'கடை மூடியிருக்கும் போது வாடிக்கையாளர்கள் ஏமாற்றமடைவதைத் தவிர்க்கலாம்.',
    },
  },
  societyReviewAction: {
    title: 'குடியிருப்பாளர்களிடம் Google விமர்சனம் கேட்கவும்',
    whatToDo:
      'சொசைட்டி WhatsApp குழுவில் Google Maps விமர்சன இணைப்பை ஒருமுறை பகிர்ந்து சரியான நுழைவு வாயிலைக் குறிக்கச் சொல்லவும்.',
    whyItMatters:
      'புதிய விமர்சனங்கள் விருந்தினர்கள் மற்றும் டெலிவரிக்கு சரியான வாசலைக் காட்டும்.',
  },
  missingPhotosTitle: (n) => `மேலும் ${n} தெளிவான புகைப்படங்களைச் சேர்க்கவும்`,
  reviewGoalSuffix: (t) => ` (அடுத்த இலக்கு: ${t}+ விமர்சனங்கள்)`,
  whatsappHeader: (n, s) => `*MapCheck கடை மதிப்பெண் (${n}): ${s}/100*`,
  whatsappSub: 'அதிக வாடிக்கையாளர்களைப் பெற முக்கிய படிகள்:',
  whatsappFooterPrefix: 'உங்கள் கடையை இலவசமாகச் சோதிக்கவும்:',
};

export default taLocale;
