import type { LocaleBundle } from '../i18n-types';

const hinglishLocale: LocaleBundle = {
  ui: {
    tagline: 'Free Google Maps shop checkup',
    freeBadge: 'Free · No Login',
    demoDataBadge: 'SAMPLE DATA',
    heroTitle: 'Dekhein customer Google Maps par aapki dukaan dhoondh paate hain ya nahi',
    heroSubtitle:
      'Apna Google Maps link paste karein YA shop ka naam aur area likhein. Hum batayenge kya missing hai aur 2 minute mein kaise theek karein.',
    inputLabel: 'Google Maps link ya Shop ka naam + area',
    inputPlaceholder:
      'e.g. https://maps.app.goo.gl/... YA Ramesh Kirana Kothrud Pune',
    clear: 'Saaf karein',
    checkButton: 'Dukaan Check Karein',
    checking: 'Report ban rahi hai...',
    howToTitle: 'Check karne ke 2 aasaan tareeke:',
    howToStep1: 'Google Maps se Share link copy karke paste karein, YA',
    howToStep2: 'Shop ka naam aur area likh dein (jaise "Ganesh Tea Indiranagar").',
    samplesTitle: 'Pehle sample report dekhein',
    samplesSubtitle: 'Kisi bhi example par tap karke dekhein:',
    demoBannerTitle: 'Sample Preview Mode',
    demoBannerBody:
      'Yeh sample data hai taaki aap free mein test kar sakein. Live data ke liye .env.local mein GOOGLE_PLACES_API_KEY lagayein.',
    outOf100: '100 mein se',
    reviewsWord: 'reviews',
    photosWord: 'photos',
    listen: 'Sunein',
    stopVoice: 'Awaaz Rokein',
    shareWhatsApp: 'WhatsApp par Bhejein',
    savePdf: 'PDF Save Karein',
    checkAnother: 'Doosri Dukaan Check Karein',
    openOnMaps: 'Google Maps par Kholein',
    stepsTitle: 'Dukaan Behtar Banane ke Aasaan Steps',
    stepsSubtitle:
      'Step 1 se shuru karein. Yeh sabse zaroori aur aasaan kaam hain.',
    whyHelps: 'Kyun zaroori hai:',
    markDone: 'Ho gaya',
    doneLabel: 'Done',
    doneCount: (done, total) => `${total} mein se ${done} kaam poore`,
    scoreBreakdownTitle: 'Aapka Score Kaise Bana',
    scoreBreakdownSubtitle: 'Poori detail dekhne ke liye kisi bhi line par tap karein.',
    nearbyTitle: 'Aas-paas ki Dukaanein',
    nearbyEmpty: 'Comparison ke liye aas-paas zyada milti-julti dukaanein nahi milin.',
    starRatingLabel: 'Star Rating',
    customerReviewsLabel: 'Customer Reviews',
    nearbyAvg: 'aas-paas average:',
    nearbyListingsPrefix: 'Padosi listings',
    qrTitle: 'Counter ke liye Free Review QR Poster',
    qrSubtitle:
      'Ise print karke UPI ya billing counter ke paas lagayein taaki khush grahak scan karke review de sakein.',
    qrPrintBtn: 'Review Poster Print Karein',
    qrScanHint: 'Google Maps par review dene ke liye phone camera se scan karein',
    qrDemoNote:
      'Sample link dikhaya gaya hai. Live Google key ke saath yeh QR seedha aapki shop review screen kholega.',
    replyTitle: 'Tayaar Review Replies',
    replySubtitle:
      'Copy dabakar Google Maps mein customer ko seedha reply bhejein.',
    replyPositiveLabel: '4★ ya 5★ khush customer ke liye',
    replyPositiveText:
      'Hamari shop aane aur itni achhi rating dene ke liye dil se shukriya! Aapse jaldi dobara milne ki ummeed hai.',
    replyNegativeLabel: 'Kam rating ya shikayat ke liye',
    replyNegativeText:
      'Aapke feedback ke liye shukriya. Aapko jo dikkat hui uske liye maafi chahte hain — kripya call karein ya shop par batayein taaki hum turant theek kar sakein.',
    copyBtn: 'Copy Karein',
    copiedBtn: 'Copy ho gaya!',
    descTitle: 'Tayaar Shop Description',
    descSubtitle:
      'Ise copy karke Google Maps ke "Edit profile -> Description" mein paste kar dein.',
    descShuffle: 'Naya Wording Try Karein',
    descCopy: 'Description Copy Karein',
    photoListTitle: 'Aaj Yeh 4 Photo Zaroor Khinchein',
    photoListSubtitle:
      'Din ke ujaale mein yeh 4 saaf photo click karke Google Maps par daalein:',
    aboutTitle: 'Is Checkup ke Baare Mein',
    claimShopPrompt: 'Kya yeh aapki dukaan hai? Google par claim / manage karein ->',
    progressBaselineLabel: 'Is phone par save ho gaya — agle hafte dobara check karein.',
    progressDeltaLabel: (delta, prevScore) =>
      delta > 0
        ? `Pichhli baar se +${delta} points badhe (pehle ${prevScore} tha)`
        : delta < 0
          ? `Pichhli baar se ${delta} points kam (pehle ${prevScore} tha)`
          : `Pichhli baar jaisa score (${prevScore})`,
    beatGoalTitle: 'Top padosi se aage nikalne ke liye',
    beatGoalNeedReviews: (needed, targetName) =>
      `${targetName} ki barabari ke liye ${needed} aur reviews chahiye`,
    beatGoalNeedRating: (targetRating, targetName) =>
      `Rating badhakar ${targetRating.toFixed(1)}★ ke kareeb le jaayein (${targetName})`,
    beatGoalAhead: 'Aap yahan pehle se hi aas-paas ki top shop ke barabar ya aage hain!',
    reviewHighlightsTitle: 'Haal ke customers kya keh rahe hain',
    waSiteTitle: 'Website nahi hai? Free WhatsApp shop link banayein',
    waSiteSubtitle:
      'Apna 10-digit mobile number daalein aur Google Maps ke Website box mein daalne ke liye WhatsApp link banayein.',
    waPhonePlaceholder: '98XXXXXXXX (10-digit number)',
    waInvalidPhoneHint: '6–9 se shuru hone wala sahi 10-digit Indian mobile number daalein.',
    waAskReviewTitle: 'Khush customer ko review link WhatsApp karein',
    waAskReviewBtn: 'WhatsApp par Bhejein',
    waReviewMessageTemplate: (shopName, url) =>
      `Namaste! ${shopName} par aane ke liye shukriya. Agar hamari service pasand aayi toh kripya Google Maps par apna review zaroor dein: ${url}`,
    permClosedBadge: 'Permanently Closed',
    permClosedNotice:
      'Google Maps par yeh shop "Permanently Closed" dikh rahi hai — jab tak Open nahi karenge, naye grahak nahi aayenge.',
    confirmShopHeading: 'Kya yahi aapki dukaan hai?',
    confirmShopYes: 'Haan, report dikhayein',
    confirmShopNo: 'Nahi, dobara search karein',
    actionKindFinding: 'Aapki listing se mila',
    actionKindTip: 'Zaroori tip',
    sectionExcluded: 'Skipped (aas-paas data nahi)',
    verdicts: {
      good: 'Aapki listing badhiya dikh rahi hai!',
      okay: 'Listing theek hai, par kuch kamiyaan baaki hain.',
      needs_work: 'Turant theek karein — customers miss ho sakte hain.',
    },
    effort: { low: 'Jaldi (2 min)', medium: '10 min lagenge', high: 'Thoda time lagega' },
    impact: { high: 'Bahut asardaar', medium: 'Kaafi madadgaar', low: 'Achha rahega' },
    sections: {
      profile: 'Basic Shop Details',
      photos: 'Shop Photos',
      reviews: 'Ratings aur Reviews',
      competitiveness: 'Aas-paas se Tulna',
    },
    checks: {
      profile_operational: 'Shop Open status',
      profile_phone: 'Phone number joda gaya hai',
      profile_hours: 'Khulne-band hone ka time',
      profile_website: 'Website ya WhatsApp link',
      profile_category: 'Sahi business category',
      profile_name_clean: 'Asli board wala naam',
      photos_count: 'Photo sankhya (10 tak dikhti hain)',
      photos_quality: 'High-resolution photos (720px+)',
      reviews_rating: 'Total star rating',
      reviews_volume: 'Kul reviews ki sankhya',
      reviews_recency: 'Haal ke naye reviews',
      comp_unavailable: 'Aas-paas comparison',
      comp_rating: 'Padosiyon ke muqable rating',
      comp_reviews: 'Padosiyon ke muqable reviews',
    },
    sectionSummaries: {
      profileComplete: 'Sabhi zaroori contact aur timing details poori hain.',
      profileMissing: (n) => `${n} zaroori profile detail abhi missing hai.`,
      photosNone: 'Abhi koi photo nahi dikh rahi — photo hone se bharosa badhta hai.',
      photosGood: 'Public API par achhi aur saaf photos dikh rahi hain.',
      photosLow: (n) => `Abhi sirf ${n} photo dikh rahi hain; aur saaf photos daalein.`,
      reviewsNone: 'Abhi koi review nahi hai — pehle 10 review lena sabse zaroori hai.',
      reviewsActive: (r, c) => `${r}★ rating (${c} reviews) aur haal hi mein naye reviews aaye hain.`,
      reviewsSlow: (r, c) => `${r}★ rating (${c} reviews), par naye reviews aana kam hua hai.`,
      reviewsUnknownRecency: (r, c) =>
        `${r}★ rating (${c} reviews — chhote sample se recent activity confirm nahi ho paayi).`,
      compExcluded: 'Comparison ke liye aas-paas milti-julti shops nahi milin (score se bahar rakha gaya).',
      compAhead: 'Rating aur reviews mein aap padosi shops ke barabar ya aage hain.',
      compStrongRating: 'Aapki rating badhiya hai; kuch aur reviews badhakar aas-paas sabse aage niklein.',
      compBehind: 'Aas-paas ki kuch shops ki rating ya reviews abhi zyada hain.',
    },
    checkNeighbourBtn: 'Padosi Dukaan ko Bhejein',
    checkNeighbourText: (url) =>
      `Namaste! Apni dukaan Google Maps par kaisi dikhti hai, 10 second mein free check karein: ${url}`,
    shareProgressBtn: 'Score Progress Share Karein',
    shareProgressText: (shopName, prev, curr, url) =>
      `${shopName} ka Google Maps score MapCheck par ${prev}/100 se badhkar ${curr}/100 ho gaya! Aap bhi free check karein: ${url}`,
    guideLinkLabel: 'Aasaan guide dekhein ->',
    fixItStartBtn: 'Ek-ek karke theek karein (Fix-it)',
    fixItExitBtn: 'Saare steps dekhein',
    fixItStepOf: (current, total) => `${total} mein se Step ${current}`,
    fixItDoneNextBtn: 'Ho gaya — Agla step',
    fixItSkipBtn: 'Abhi chhodein',
    fixItAllDoneTitle: 'Saare steps complete ho gaye!',
    fixItAllDoneBody:
      'Badhiya kaam! Google Maps par naye photos aur update dikhne mein kuch din lagte hain — 30 din ka reminder zaroor set karein.',
    helperSendBtn: 'Helper / staff ko WhatsApp karein',
    helperWaIntro: (shopName) =>
      `Hi, please *${shopName}* ke Google Maps profile par yeh zaroori updates kar dein:`,
    reminderTitle: '30-din baad re-check reminder',
    reminderSubtitle:
      'Agle mahine naye photos aur customer reviews judne ke baad apna score dobara check karein.',
    reminderGoogleCalBtn: 'Google Calendar mein add karein',
    reminderIcsBtn: 'Reminder file (.ics) download karein',
    feedbackWrongBtn: 'Kya yeh galat hai?',
    feedbackSentLabel: 'Report bheja — shukriya',
    reviewThemesTitle: 'Customer reviews mein sabse zyada kya bolte hain',
    reviewThemeLine: (count, total, themeLabel) =>
      `${total} mein se ${count} reviews mein "${themeLabel}" ka zikr hai`,
    reviewThemes: {
      parking: 'Parking',
      price: 'Price / Rate',
      cleanliness: 'Safai / Cleanliness',
      wait: 'Waiting time',
      staff: 'Staff / Vyavhaar',
      quality: 'Quality / Taste',
    },
    starterKitTitle: '4-in-1 Shop Starter Kit (A4 Print)',
    starterKitSubtitle:
      'Review QR, Directions QR, WhatsApp Chat QR aur Instagram QR ek hi printable page par.',
    starterKitInstaPlaceholder: 'Instagram username (optional, jaise myshop)',
    starterKitReviewLabel: '1. Google Review',
    starterKitDirectionsLabel: '2. Shop Directions',
    starterKitWhatsappLabel: '3. WhatsApp Chat',
    starterKitInstaLabel: '4. Instagram Page',
    starterKitAddWaHint: 'Is QR ke liye upar apna 10-digit WhatsApp number daalein',
    starterKitAddInstaHint: 'Is QR ke liye upar Instagram username likhein',
    starterKitPrintBtn: '4-QR Starter Kit Print Karein',
    aeoTitle: 'AI Search & Voice Readiness (AEO)',
    aeoSubtitle:
      'Bina AI key ke structured public details aur draft Q&As ki checklist. Yeh AI search ranking ki guarantee nahi deta.',
    aeoScoreLabel: (score) => `AI Readiness: ${score}/100`,
    aeoPromptLabel: 'Customer AI search example',
    aeoFaqTitle: '5 Ready Customer Q&As (Google Q&A ya website mein daalein)',
    aeoFaqCopyBtn: 'Saare 5 Q&As Copy Karein',
    aeoSchemaTitle: 'Schema.org JSON-LD (website ya bio page ke liye)',
    aeoSchemaCopyBtn: 'JSON-LD Code Copy Karein',
    aeoSignals: {
      entity: 'Saaf naam + category',
      area: 'Verified area address',
      hours: 'Khulne ka time clear',
      contact: 'Phone ya website link',
      proof: 'Reviews aur rating proof',
    },
    homeCreateCtaPrompt: 'Dukaan abhi Google Maps par nahi hai?',
    homeCreateCtaBtn: 'Nayi listing free taiyar karein ->',
    createPageTitle: 'Nayi Google Maps Listing Taiyar Karein',
    createPageSubtitle:
      'Suspension ya video verification fail hone se bachein. 2 minute mein sab details check karein, phir seedha Google par submit karein.',
    createZeroQuotaNote:
      '100% browser mein chalta hai — $0 kharch, koi Google API quota kharch nahi hota aur kuch server par save nahi hota.',
    createStepDetailsTitle: 'Step 1 · Dukaan ki basic jankari bharein',
    createShopNameLabel: 'Asli board wala dukaan ka naam',
    createShopNamePlaceholder: 'jaise Ramesh Kirana Store',
    createNameCleanOk: 'Naam saaf hai — Google ke auto-filter mein phasne ka risk kam hai.',
    createCategoryLabel: 'Dukaan ki category',
    createAreaLabel: 'Area, landmark aur city',
    createAreaPlaceholder: 'jaise Bus Stand ke paas, Kothrud, Pune',
    createPhoneLabel: '10-digit mobile / WhatsApp number',
    createHoursLabel: 'Khulne aur band hone ka time',
    createVerifyTitle: 'Step 2 · Video Verification ke 3 Zaroori Steps',
    createVerifyItems: [
      'Video mein dukaan ka shutter kholte hue dikhayein aur bahar laga pakka signboard upar wale naam jaisa dikhna chahiye.',
      'Andar jaakar apna counter, shelves ya billing desk dikhayein taaki asli business verify ho.',
      'Usi ek continuous video mein paas ka street board ya aas-paas ki koi pehchan wali dukaan dikhayein.',
    ],
    createPackTitle: 'Step 3 · Taiyar Description, AI Q&As & Setup Pack',
    createOpenGoogleBtn: 'Google Business Profile Kholkar Banayein',
    createShareHelperBtn: 'Setup pack WhatsApp par helper ko bhejein',
    createBackToScanner: 'MapCheck Scanner par wapas jayein',
    createDefaultSampleName: 'Ramesh Kirana Store',
    createCustomCategoryPlaceholder: 'Apni category likhein (jaise Florist, Tyre Repair)',
    createCustomHoursOption: 'Apna custom time likhein...',
    createCustomHoursPlaceholder: 'jaise 9:30 AM – 8:30 PM (Mangalwar band)',
    createCategoryOptions: {
      kirana: 'Kirana aur Grocery Store',
      eatery: 'Chai Stall, Cafe aur Restaurant',
      bakery: 'Bakery aur Mithai Dukaan',
      salon: 'Hair Salon aur Beauty Parlour',
      pharmacy: 'Medical Store aur Pharmacy',
      tailor: 'Tailor, Boutique aur Kapde',
      repair: 'Mobile, Electronics aur Repair',
      hardware: 'Hardware, Bijli aur Sanitary',
      clinic: 'Clinic, Doctor aur Dental',
      tuition: 'Coaching aur Tuition Center',
      society: 'Housing Society / Apartment',
      custom: 'Other / Apni Category...',
    },
    createHoursPresets: [
      '9:00 AM – 9:00 PM (Rozana)',
      '8:00 AM – 10:00 PM (Rozana)',
      '10:00 AM – 8:30 PM (Som–Shani)',
      '7:00 AM – 11:00 PM (Rozana)',
      '24 Ghante Khula (24 Hours)',
    ],
    createReadinessTitle: 'Launch & AI Readiness Score',
    createReadinessSignals: {
      name: 'Saaf board wala naam',
      area: 'Area aur landmark bhara hua',
      hours: 'Khulne ka time set',
      contact: 'WhatsApp link taiyar',
      video: 'Video checklist complete (3/3)',
    },
    createHelperPackHeader: (shopName) => `*${shopName}* ke liye Google Listing Setup Pack`,
    createHelperCategoryPrefix: 'Category:',
    createHelperAreaPrefix: 'Area:',
    createHelperHoursPrefix: 'Hours:',
    createHelperPhonePrefix: 'Phone:',
    createHelperWebsitePrefix: 'Website box link:',
    createHelperDescPrefix: 'Dukaan Description:',
    createHelperCreateLinkPrefix: 'Create Link:',
    aeoDraftBadge: 'Draft — bracket wali details confirm karein',
    aboutDisclosures: {
      sampleMode:
        'Demo / Sample Mode chalu hai ($0 mode) — asli Google data ki jagah sample data dikhaya ja raha hai.',
      publicLimits:
        'Public Google Places data mein sirf 5 top reviews aur 10 photos tak hi milte hain.',
      reviewsDisabled:
        'Server settings mein review samples band hain; isliye recency aur review themes ko N/A dikhaya gaya hai.',
      privateMetrics:
        'Owner replies, total photo count, aur search/call views public API mein nahi milte.',
    },
    footerNav: {
      createListing: 'Nayi Listing Banayein',
      guides: 'Guides',
      howWeCalculate: 'Score Kaise Banta Hai',
      privacy: 'Privacy',
      terms: 'Terms',
      notAffiliated:
        'MapCheck ek free independent tool hai — Google LLC se juda nahi hai.',
    },
  },
  actions: {
    act_reopen_shop: {
      title: 'Google Maps par apni shop ko phir se "Open" karein',
      whatToDo:
        'Google Maps -> "Your Business Profile" -> "Edit profile" -> "Business status" mein jaakar Open select karein.',
      whyItMatters:
        'Closed dikhne wali shops ko Google search mein neeche kar deta hai.',
    },
    act_clean_name: {
      title: 'Sirf asli dukaan ke board wala naam rakhein',
      whatToDo:
        '"Edit profile" -> "Business name" mein check karein ki naam asli signboard jaisa ho, bina "near me", "24x7", ya "|" jaise extra shabdon ke.',
      whyItMatters:
        'Extra keywords lagane se Google listing suspend hone ka risk badh jata hai.',
    },
    act_hours: {
      title: 'Dukaan khulne aur band hone ka time add karein',
      whatToDo:
        '"Edit profile" -> "Hours" kholein aur somvaar se ravivaar tak sahi opening-closing time set karein.',
      whyItMatters:
        'Bina timing dikhe customer aane ki jagah doosri khuli dukaan par chale jate hain.',
    },
    act_phone: {
      title: 'Apna working mobile ya shop phone number add karein',
      whatToDo:
        '"Edit profile" -> "Contact" -> "Phone" mein wahi number daalein jis par aap turant call utha sakein.',
      whyItMatters:
        'Aas-paas ke customer aane se pehle "Open hai ya stock hai?" puchhne ke liye call karte hain.',
    },
    act_photos: {
      title: 'Apni shop ki saaf aur roshni wali photos daalein',
      whatToDo:
        'Din ke ujaale mein bahar ke signboard, saaf counter aur best items ki 4–8 photos direct camera se upload karein.',
      whyItMatters:
        'Achhi photos dekhkar naye customers ko bharosa hota hai aur direction clicks badhte hain.',
    },
    act_photo_quality: {
      title: 'Chhoti ya dhundhli photos ki jagah crisp camera photos daalein',
      whatToDo:
        'WhatsApp screenshots hatakar seedha phone camera se li gayi high-resolution (720px+) photos lagayein.',
      whyItMatters:
        'Saaf photo aapki shop ko professional aur bharosemand dikhati hai.',
    },
    act_get_reviews: {
      title: 'Sabhi customers ko honest Google review ke liye invite karein',
      whatToDo:
        'Billing counter par MapCheck ka Review QR poster lagayein ya WhatsApp link share karein taaki har customer apna saccha anubhav likh sake.',
      whyItMatters:
        'Lagataar aur genuine reviews se naye customers ko sahi jankari milti hai. (Sirf review number se ranking guarantee nahi hoti.)',
    },
    act_competitiveness: {
      title: 'Aas-paas ki shops ke muqable apna gap kam karein',
      whatToDo:
        'Dekhein ki padosi shops ke photos, timings aur review feedback kaise hain, aur har customer ko honest review ka link dein.',
      whyItMatters:
        'Grahak aas-paas ki shops ki rating aur reviews dekhkar chunav karte hain. (Zyada reviews se ranking guarantee nahi hoti.)',
    },
    act_fix_rating: {
      title: 'Kam star wale reviews padhein aur mukhya dikkat theek karein',
      whatToDo:
        '1-star ya 2-star reviews dekhkar samjhein ki waiting, safai, rate ya location mein kya problem aayi aur use sudharein.',
      whyItMatters:
        '3.8★ se kam rating par zyada customer padosi shop ko chun lete hain.',
    },
    act_website: {
      title: 'Website, Instagram, ya WhatsApp link zaroor jodein',
      whatToDo:
        'Website nahi hai toh neeche MapCheck se free wa.me/91... link banakar Website box mein daalein.',
      whyItMatters:
        'Customer bina call kiye ek tap mein aapse menu, rate ya availability poochh sakte hain.',
    },
    act_category: {
      title: 'Sabse sahi Primary Business Category chunein',
      whatToDo:
        '"Edit profile" -> "Business category" mein aam "Store" ki jagah sahi category jaise "Tea Store", "Kirana Store" ya "Salon" chunein.',
      whyItMatters:
        'Google sahi category ke hisaab se hi search results mein aapka naam dikhata hai.',
    },
    act_reply_reviews: {
      title: 'Customer ke naye reviews par pyar se reply zaroor karein',
      whatToDo:
        'Google Maps -> "Reviews" mein har achhe review par shukriya aur shikayat par vinamra jawab likhein.',
      whyItMatters:
        'Owner reply dekhkar naye customers ka bharosa aur badhta hai.',
    },
    act_verify_pin: {
      title: 'Apna Google Maps pin aur rasta check karein',
      whatToDo:
        '1 km door kisi dost ke phone se "Directions" chalakar dekhein ki Maps seedha aapke gate par laata hai ya nahi.',
      whyItMatters:
        'Sahi map pin se grahak aur delivery wale bina bhatke seedha pahunchte hain.',
    },
    act_fresh_photos: {
      title: 'Har mahine 1–2 nayi fresh photos zaroor daalein',
      whatToDo:
        'Har kuch hafton mein naye stock, seasonal offer ya saaf shop ki photo post karte rahein.',
      whyItMatters:
        'Nayi photos Google aur customers ko batati hain ki dukaan abhi active hai.',
    },
    act_description_services: {
      title: 'Maps app mein apna short shop description aur services bharein',
      whatToDo:
        'Google Business Profile mein apni area landmark aur khaas services likhkar save karein.',
      whyItMatters:
        'Naye visitors ko ek nazar mein samajh aa jata hai ki aapke paas kya milta hai.',
    },
    act_holiday_hours: {
      title: 'Tyohar aur chhutti ke dinon ka time update rakhein',
      whatToDo:
        'Diwali, Eid, Holi ya public holiday se pehle special hours mark kar dein.',
      whyItMatters:
        'Band shop par aakar customer nirash nahi honge aur 1-star review se bachenge.',
    },
  },
  societyReviewAction: {
    title: 'Residents se gate pin verify karne ke liye honest review maangein',
    whatToDo:
      'Society WhatsApp group mein ek baar Maps review link share karein taaki guests aur delivery partners ko sahi gate mile.',
    whyItMatters:
      'Taza reviews se main entrance location clear aur bharosemand rehti hai.',
  },
  missingPhotosTitle: (n) => `${n} aur saaf photos jodein`,
  reviewGoalSuffix: (t) => ` (agla target: ${t}+ reviews)`,
  whatsappHeader: (n, s) => `*${n} ka MapCheck Shop Score: ${s}/100*`,
  whatsappSub: 'Zyada grahak laane ke liye mukhya kadam:',
  whatsappFooterPrefix: 'Apni shop free check karein:',
};

export default hinglishLocale;
