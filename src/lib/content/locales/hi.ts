import type { LocaleBundle } from '../i18n-types';

const hiLocale: LocaleBundle = {
  ui: {
    tagline: 'मुफ़्त गूगल मैप्स जाँच',
    freeBadge: 'मुफ़्त · बिना लॉगिन',
    demoDataBadge: 'SAMPLE DATA · डेमो',
    heroTitle: 'जाँचें कि ग्राहक आपकी दुकान गूगल मैप्स पर ढूँढ पा रहे हैं या नहीं',
    heroSubtitle:
      'अपना गूगल मैप्स लिंक पेस्ट करें या दुकान का नाम और इलाका लिखें। हम आसान भाषा में बताएंगे कि क्या कमी है और क्या सुधारें।',
    inputLabel: 'गूगल मैप्स लिंक या दुकान का नाम + इलाका',
    inputPlaceholder:
      'जैसे https://maps.app.goo.gl/... या रमेश किराना कोथरूड पुणे',
    clear: 'साफ़ करें',
    checkButton: 'दुकान जाँचें',
    checking: 'जाँच हो रही है...',
    howToTitle: 'जाँच करने के दो आसान तरीके:',
    howToStep1: 'गूगल मैप्स से Share लिंक कॉपी करके ऊपर डालें, या',
    howToStep2: 'सीधे दुकान का नाम + इलाका लिखें (जैसे "गणेश चाय इंदिरानगर")।',
    samplesTitle: 'पहले एक उदाहरण रिपोर्ट देखें',
    samplesSubtitle: 'नीचे किसी भी उदाहरण पर टैप करें:',
    demoBannerTitle: 'सैंपल प्रीव्यू मोड',
    demoBannerBody:
      'यह मुफ़्त डेमो डेटा है। असली दुकान का डेटा देखने के लिए .env.local में GOOGLE_PLACES_API_KEY जोड़ें।',
    outOf100: '100 में से',
    reviewsWord: 'रिव्यू',
    photosWord: 'फ़ोटो',
    listen: 'सुनें',
    stopVoice: 'आवाज़ रोकें',
    shareWhatsApp: 'WhatsApp पर भेजें',
    savePdf: 'PDF सेव करें',
    checkAnother: 'दूसरी दुकान जाँचें',
    openOnMaps: 'Google Maps पर खोलें',
    stepsTitle: 'दुकान बेहतर बनाने के आसान कदम',
    stepsSubtitle:
      'कदम 1 से शुरू करें। ये सबसे आसान काम हैं जिनसे ज़्यादा ग्राहक आते हैं।',
    whyHelps: 'इससे क्या फ़ायदा होगा:',
    markDone: 'हो गया',
    doneLabel: 'पूरा हुआ',
    doneCount: (done, total) => `${total} में से ${done} पूरे`,
    scoreBreakdownTitle: 'आपका स्कोर कैसे बना',
    scoreBreakdownSubtitle: 'पूरी जानकारी देखने के लिए किसी भी बॉक्स पर टैप करें।',
    nearbyTitle: 'आपके आसपास की दुकानें',
    nearbyEmpty: 'तुलना के लिए आसपास पर्याप्त दुकानें नहीं मिलीं।',
    starRatingLabel: 'स्टार रेटिंग',
    customerReviewsLabel: 'ग्राहकों के रिव्यू',
    nearbyAvg: 'आसपास का औसत:',
    nearbyListingsPrefix: 'आसपास की दुकानें',
    qrTitle: 'काउंटर के लिए मुफ़्त रिव्यू पोस्टर',
    qrSubtitle:
      'इसे प्रिंट करके बिलिंग काउंटर पर लगाएँ ताकि खुश ग्राहक स्कैन करके गूगल रिव्यू दे सकें।',
    qrPrintBtn: 'रिव्यू पोस्टर प्रिंट करें',
    qrScanHint: 'गूगल मैप्स पर रिव्यू देने के लिए कैमरे से स्कैन करें',
    qrDemoNote:
      'यह डेमो लिंक है। असली Google Places कुंजी से यह QR सीधे आपकी दुकान के रिव्यू बॉक्स पर खुलेगा।',
    replyTitle: 'रिव्यू के तैयार जवाब (कॉपी करें)',
    replySubtitle:
      'गूगल मैप्स में ग्राहकों को जवाब देने के लिए नीचे से कॉपी करें।',
    replyPositiveLabel: '4★ या 5★ खुश ग्राहक के लिए',
    replyPositiveText:
      'हमारी दुकान पर आने और अच्छे रिव्यू के लिए बहुत-बहुत धन्यवाद! हमें फिर से आपकी सेवा करने में खुशी होगी।',
    replyNegativeLabel: 'कम रेटिंग या शिकायत के लिए',
    replyNegativeText:
      'अपनी बात बताने के लिए धन्यवाद। आपको हुई असुविधा के लिए हमें खेद है और हम इसे तुरंत सुधारेंगे। कृपया हमें एक और मौका दें।',
    copyBtn: 'जवाब कॉपी करें',
    copiedBtn: 'कॉपी हो गया!',
    descTitle: 'दुकान के लिए तैयार विवरण (Description)',
    descSubtitle:
      'इसे कॉपी करें और Google Maps में "Edit profile -> Description" में पेस्ट करें।',
    descShuffle: 'दूसरा तरीका देखें',
    descCopy: 'विवरण कॉपी करें',
    photoListTitle: 'आज खींचने वाली 4 ज़रूरी फ़ोटो',
    photoListSubtitle:
      'दिन के उजाले में ये 4 साफ़ फ़ोटो खींचकर Google Maps पर डालें:',
    aboutTitle: 'इस जाँच के बारे में',
    claimShopPrompt: 'यह आपकी दुकान है? Google पर क्लेम या एडिट करें ->',
    progressBaselineLabel: 'इस फ़ोन में सेव हो गया — सुधार देखने के लिए अगले हफ़्ते फिर जाँचें।',
    progressDeltaLabel: (delta, prevScore) =>
      delta > 0
        ? `पिछली जाँच से +${delta} अंक बढ़े (पहले ${prevScore})`
        : delta < 0
          ? `पिछली जाँच से ${delta} अंक (पहले ${prevScore})`
          : `स्कोर पहले जैसा ही (${prevScore})`,
    beatGoalTitle: 'सबसे आगे वाले पड़ोसी की बराबरी के लिए',
    beatGoalNeedReviews: (needed, targetName) =>
      `${targetName} की बराबरी के लिए ${needed} और रिव्यू चाहिए`,
    beatGoalNeedRating: (targetRating, targetName) =>
      `रेटिंग ${targetRating.toFixed(1)}★ तक ले जाएँ (${targetName})`,
    beatGoalAhead: 'आसपास की दुकानों में आप अभी सबसे आगे या बराबरी पर हैं!',
    reviewHighlightsTitle: 'ग्राहकों ने हाल में क्या लिखा',
    waSiteTitle: 'वेबसाइट नहीं है? मुफ़्त WhatsApp शॉप लिंक बनाएँ',
    waSiteSubtitle:
      'अपना 10 अंकों का WhatsApp नंबर लिखें और यह लिंक Google Maps के Website बॉक्स में डालें।',
    waPhonePlaceholder: '98XXXXXXXX (10 अंकों का नंबर)',
    waInvalidPhoneHint: '6 से 9 के बीच शुरू होने वाला 10 अंकों का सही मोबाइल नंबर लिखें।',
    waAskReviewTitle: 'खुश ग्राहक को WhatsApp पर रिव्यू लिंक भेजें',
    waAskReviewBtn: 'WhatsApp पर भेजें',
    waReviewMessageTemplate: (shopName, url) =>
      `नमस्ते! ${shopName} आने के लिए धन्यवाद। अगर हमारी सेवा पसंद आई हो, तो कृपया Google Maps पर एक छोटा सा रिव्यू दें: ${url}`,
    permClosedBadge: 'स्थायी रूप से बंद',
    permClosedNotice:
      'Google Maps पर यह दुकान "Permanently Closed" दिख रही है — जब तक आप इसे दोबारा नहीं खोलते, ग्राहक नहीं आ पाएँगे।',
    confirmShopHeading: 'क्या यही आपकी दुकान है?',
    confirmShopYes: 'हाँ, मेरी रिपोर्ट दिखाएँ',
    confirmShopNo: 'नहीं, दोबारा खोजें',
    actionKindFinding: 'आपकी लिस्टिंग से',
    actionKindTip: 'सामान्य सुझाव',
    sectionExcluded: 'लागू नहीं (आसपास डेटा कम)',
    verdicts: {
      good: 'आपकी लिस्टिंग अच्छी है!',
      okay: 'लिस्टिंग ठीक है, पर कुछ सुधार बाकी हैं।',
      needs_work: 'सुधार ज़रूरी है — ग्राहक आपको मिस कर सकते हैं।',
    },
    effort: { low: 'आसान (2 मिनट)', medium: '10 मिनट का काम', high: 'थोड़ा समय लगेगा' },
    impact: { high: 'बहुत मददगार', medium: 'मददगार', low: 'अच्छा रहेगा' },
    sections: {
      profile: 'दुकान की बुनियादी जानकारी',
      photos: 'दुकान की फ़ोटो',
      reviews: 'रेटिंग और रिव्यू',
      competitiveness: 'आसपास की दुकानों से तुलना',
    },
    checks: {
      profile_operational: 'दुकान खुलने की स्थिति',
      profile_phone: 'फ़ोन नंबर दर्ज है',
      profile_hours: 'खुलने और बंद होने का समय',
      profile_website: 'वेबसाइट या WhatsApp लिंक',
      profile_category: 'सही व्यवसाय कैटेगरी',
      profile_name_clean: 'दुकान नाम जांच (बोर्ड के अनुसार)',
      photos_count: 'फ़ोटो संख्या (10 तक दिखती हैं)',
      photos_quality: 'हाई-रिज़ॉल्यूशन फ़ोटो (720px+)',
      reviews_rating: 'कुल स्टार रेटिंग',
      reviews_volume: 'कुल रिव्यू संख्या',
      reviews_recency: 'हाल की रिव्यू गतिविधि',
      comp_unavailable: 'आसपास तुलना',
      comp_rating: 'रेटिंग बनाम पड़ोसी दुकानें',
      comp_reviews: 'रिव्यू बनाम पड़ोसी दुकानें',
    },
    sectionSummaries: {
      profileComplete: 'संपर्क और बुनियादी जानकारी पूरी है।',
      profileMissing: (n) => `${n} मुख्य जानकारी अभी अधूरी है।`,
      photosNone: 'कोई फ़ोटो नहीं दिख रही — फ़ोटो होने से ग्राहकों का भरोसा बढ़ता है।',
      photosGood: 'दुकान की पर्याप्त साफ़ फ़ोटो मौजूद हैं।',
      photosLow: (n) => `अभी केवल ${n} फ़ोटो दिख रही हैं; और साफ़ फ़ोटो जोड़ें।`,
      reviewsNone: 'अभी कोई रिव्यू नहीं है — पहले 10 रिव्यू जुटाना सबसे ज़रूरी है।',
      reviewsActive: (r, c) => `${r}★ रेटिंग (${c} रिव्यू) और हाल के नए रिव्यू।`,
      reviewsSlow: (r, c) => `${r}★ रेटिंग (${c} रिव्यू), पर नए रिव्यू कम आ रहे हैं।`,
      reviewsUnknownRecency: (r, c) => `${r}★ रेटिंग (${c} रिव्यू — छोटे सैंपल से हाल की गतिविधि तय नहीं की जा सकती)।`,
      compExcluded: 'तुलना के लिए आसपास पर्याप्त समान दुकानें नहीं मिलीं (स्कोर से बाहर रखा गया)।',
      compAhead: 'रेटिंग और रिव्यू में आप आसपास की दुकानों से आगे या बराबर हैं।',
      compStrongRating: 'आपकी रेटिंग अच्छी है; थोड़े और रिव्यू से आप पड़ोसी दुकानों से आगे निकल सकते हैं।',
      compBehind: 'आसपास की कुछ दुकानों के पास अभी ज़्यादा रिव्यू या बेहतर रेटिंग है।',
    },
    checkNeighbourBtn: 'पड़ोसी दुकान को भी भेजें',
    checkNeighbourText: (url) =>
      `नमस्ते! अपनी दुकान गूगल मैप्स पर कैसी दिखती है, 10 सेकंड में मुफ़्त जाँचें: ${url}`,
    shareProgressBtn: 'अपना सुधार शेयर करें',
    shareProgressText: (shopName, prev, curr, url) =>
      `${shopName} का Google Maps स्कोर MapCheck पर ${prev}/100 से बढ़कर ${curr}/100 हो गया! अपनी दुकान भी जाँचें: ${url}`,
    guideLinkLabel: 'आसान गाइड देखें ->',
    fixItStartBtn: 'एक-एक करके सुधारें (Fix-it mode)',
    fixItExitBtn: 'सभी काम एक साथ देखें',
    fixItStepOf: (current, total) => `${total} में से ${current}वां काम`,
    fixItDoneNextBtn: 'हो गया — अगला काम',
    fixItSkipBtn: 'अभी छोड़ें',
    fixItAllDoneTitle: 'सभी काम पूरे हो गए!',
    fixItAllDoneBody:
      'शाबाश! Google Maps पर नई फ़ोटो और बदलाव दिखने में कुछ दिन लगते हैं — 30 दिन बाद दोबारा स्कोर जाँचने का रिमाइंडर लगाएँ।',
    helperSendBtn: 'स्टाफ़ या हेल्पर को भेजें',
    helperWaIntro: (shopName) =>
      `नमस्ते, कृपया *${shopName}* के Google Maps पर ये ज़रूरी सुधार कर दें:`,
    reminderTitle: '30 दिन बाद दोबारा जाँच रिमाइंडर',
    reminderSubtitle:
      'अगले महीने नए रिव्यू और फ़ोटो जुड़ने के बाद अपनी दुकान का स्कोर फिर जाँचें।',
    reminderGoogleCalBtn: 'Google Calendar में जोड़ें',
    reminderIcsBtn: 'रिमाइंडर फ़ाइल (.ics) डाउनलोड करें',
    feedbackWrongBtn: 'क्या यह गलत है?',
    feedbackSentLabel: 'सुझाव भेजा — धन्यवाद',
    reviewThemesTitle: 'ग्राहकों के रिव्यू में मुख्य बातें',
    reviewThemeLine: (count, total, themeLabel) =>
      `${total} में से ${count} रिव्यू में "${themeLabel}" का ज़िक्र है`,
    reviewThemes: {
      parking: 'पार्किंग',
      price: 'दाम / कीमत',
      cleanliness: 'सफ़ाई',
      wait: 'इंतज़ार का समय',
      staff: 'स्टाफ़ व व्यवहार',
      quality: 'क्वालिटी / स्वाद',
    },
    starterKitTitle: '4-in-1 शॉप स्टार्टर किट (A4 प्रिंट)',
    starterKitSubtitle:
      'रिव्यू QR, रास्ता (Directions) QR, WhatsApp QR और Instagram QR एक ही पेज पर प्रिंट करें।',
    starterKitInstaPlaceholder: 'Instagram यूज़रनेम (वैकल्पिक, जैसे myshop)',
    starterKitReviewLabel: '1. गूगल रिव्यू',
    starterKitDirectionsLabel: '2. दुकान का रास्ता',
    starterKitWhatsappLabel: '3. WhatsApp चैट',
    starterKitInstaLabel: '4. Instagram पेज',
    starterKitAddWaHint: 'इस QR के लिए ऊपर 10 अंकों का WhatsApp नंबर डालें',
    starterKitAddInstaHint: 'इस QR के लिए ऊपर Instagram यूज़रनेम लिखें',
    starterKitPrintBtn: '4-QR स्टार्टर किट प्रिंट करें',
    aeoTitle: 'AI सर्च व वॉइस तैयारी (AEO)',
    aeoSubtitle:
      'बिना AI की (API key) के सार्वजनिक जानकारी और ड्राफ़्ट Q&As की चेकलिस्ट। यह AI सर्च रैंकिंग की गारंटी नहीं देती।',
    aeoScoreLabel: (score) => `AI तैयारी: ${score}/100`,
    aeoPromptLabel: 'ग्राहक द्वारा AI में खोज का उदाहरण',
    aeoFaqTitle: '5 तैयार सवाल-जवाब (Google Q&A या वेबसाइट में डालें)',
    aeoFaqCopyBtn: 'सभी 5 Q&As कॉपी करें',
    aeoSchemaTitle: 'Schema.org JSON-LD (वेबसाइट / बायो पेज के लिए)',
    aeoSchemaCopyBtn: 'JSON-LD कोड कॉपी करें',
    aeoSignals: {
      entity: 'साफ़ नाम + श्रेणी',
      area: 'सही इलाके का पता',
      hours: 'खुलने का स्पष्ट समय',
      contact: 'फ़ोन या वेबसाइट लिंक',
      proof: 'रिव्यू व रेटिंग प्रमाण',
    },
    homeCreateCtaPrompt: 'आपकी दुकान अभी Google Maps पर नहीं है?',
    homeCreateCtaBtn: 'नई लिस्टिंग मुफ़्त तैयार करें ->',
    createPageTitle: 'नई Google Maps लिस्टिंग तैयार करें',
    createPageSubtitle:
      'नाम सस्पेंड होने या वीडियो वेरिफ़िकेशन फ़ेल होने से बचें। 2 मिनट में पूरी तैयारी करें, फिर सीधे Google पर सबमिट करें।',
    createZeroQuotaNote:
      'यह पूरी तरह आपके ब्राउज़र में चलता है — $0 खर्च, कोई Google API कोटा नहीं लगता और सर्वर पर कुछ सेव नहीं होता।',
    createStepDetailsTitle: 'चरण 1 · दुकान की मुख्य जानकारी भरें',
    createShopNameLabel: 'दुकान के असली बोर्ड वाला नाम',
    createShopNamePlaceholder: 'जैसे रमेश किराना स्टोर',
    createNameCleanOk: 'नाम साफ़ है — Google के फ़िल्टर में अटकने का ख़तरा कम है।',
    createCategoryLabel: 'दुकान का प्रकार',
    createAreaLabel: 'इलाका, लैंडमार्क व शहर',
    createAreaPlaceholder: 'जैसे बस स्टैंड के पास, कोथरूड, पुणे',
    createPhoneLabel: '10 अंकों का मोबाइल / WhatsApp नंबर',
    createHoursLabel: 'दुकान खुलने व बंद होने का समय',
    createVerifyTitle: 'चरण 2 · वीडियो वेरिफ़िकेशन के 3 ज़रूरी नियम',
    createVerifyItems: [
      'वीडियो में दुकान का शटर खोलते हुए दिखाएँ और बाहर लगा पक्का बोर्ड ऊपर लिखे नाम जैसा होना चाहिए।',
      'अंदर जाकर अपना काउंटर, सामान की अलमारियाँ या बिलिंग डेस्क दिखाएँ ताकि असली व्यापार साबित हो।',
      'उसी एक लगातार वीडियो में पास का सड़क बोर्ड या आस-पास की कोई प्रसिद्ध दुकान दिखाएँ।',
    ],
    createPackTitle: 'चरण 3 · तैयार विवरण, AI Q&As और सेटअप पैक',
    createOpenGoogleBtn: 'Google Business Profile खोलकर बनाएँ',
    createShareHelperBtn: 'सेटअप पैक WhatsApp पर हेल्पर को भेजें',
    createBackToScanner: 'MapCheck स्कैनर पर वापस जाएँ',
    createDefaultSampleName: 'रमेश किराना स्टोर',
    createCustomCategoryPlaceholder: 'दुकान का सटीक प्रकार लिखें (जैसे फूलों की दुकान)',
    createCustomHoursOption: 'अन्य / स्वयं समय लिखें...',
    createCustomHoursPlaceholder: 'जैसे सुबह 9:30 – रात 8:30 (मंगलवार बंद)',
    createCategoryOptions: {
      kirana: 'किराना व राशन स्टोर',
      eatery: 'चाय, कैफ़े व रेस्टोरेंट',
      bakery: 'बेकरी व मिठाई की दुकान',
      salon: 'सैलून व ब्यूटी पार्लर',
      pharmacy: 'मेडिकल स्टोर व फ़ार्मेसी',
      tailor: 'टेलर, बुटीक व कपड़े',
      repair: 'मोबाइल व इलेक्ट्रॉनिक्स रिपेयर',
      hardware: 'हार्डवेयर, बिजली व सैनिटरी',
      clinic: 'क्लिनिक, डॉक्टर व डेंटल',
      tuition: 'कोचिंग व ट्यूशन सेंटर',
      society: 'हाउसिंग सोसाइटी / अपार्टमेंट',
      custom: 'अन्य / कस्टम श्रेणी...',
    },
    createHoursPresets: [
      'सुबह 9:00 – रात 9:00 (रोज़ाना)',
      'सुबह 8:00 – रात 10:00 (रोज़ाना)',
      'सुबह 10:00 – रात 8:30 (सोम–शनि)',
      'सुबह 7:00 – रात 11:00 (रोज़ाना)',
      '24 घंटे खुला',
    ],
    createReadinessTitle: 'लॉन्च व AI तैयारी जांच',
    createReadinessSignals: {
      name: 'साफ़ बोर्ड नाम',
      area: 'इलाका व लैंडमार्क दर्ज',
      hours: 'खुलने का समय सेट',
      contact: 'WhatsApp लिंक तैयार',
      video: 'वीडियो चेकलिस्ट पूरी (3/3)',
    },
    createHelperPackHeader: (shopName) => `*${shopName}* के लिए Google लिस्टिंग सेटअप पैक`,
    createHelperCategoryPrefix: 'प्रकार:',
    createHelperAreaPrefix: 'इलाका:',
    createHelperHoursPrefix: 'समय:',
    createHelperPhonePrefix: 'फ़ोन:',
    createHelperWebsitePrefix: 'वेबसाइट बॉक्स लिंक:',
    createHelperDescPrefix: 'दुकान का विवरण:',
    createHelperCreateLinkPrefix: 'बनाने का लिंक:',
    aeoDraftBadge: 'ड्राफ़्ट — ब्रैकेट वाली जानकारी जाँच लें',
    aboutDisclosures: {
      sampleMode:
        'डेमो / सैंपल मोड सक्रिय है ($0 मोड) — लाइव Google डेटा की जगह उदाहरण डेटा दिखाया जा रहा है।',
      publicLimits:
        'सार्वजनिक Google Places डेटा में अधिकतम 5 शीर्ष रिव्यू और 10 फ़ोटो ही दिखती हैं।',
      reviewsDisabled:
        'सर्वर सेटिंग में रिव्यू सैंपल बंद हैं; इसलिए हाल की गतिविधि व थीम को विफल के बजाय N/A दिखाया गया है।',
      privateMetrics:
        'मालिक के जवाब, कुल फ़ोटो संख्या और निजी सर्च/कॉल आँकड़े सार्वजनिक API में उपलब्ध नहीं होते।',
    },
    footerNav: {
      createListing: 'नई लिस्टिंग बनाएँ',
      guides: 'गाइड्स',
      howWeCalculate: 'स्कोर कैसे बनता है',
      privacy: 'गोपनीयता',
      terms: 'नियम',
      notAffiliated:
        'MapCheck एक स्वतंत्र मुफ़्त टूल है — Google LLC से संबद्ध नहीं है।',
    },
  },
  actions: {
    act_reopen_shop: {
      title: 'Google Maps पर अपनी दुकान को फिर से "खुला (Open)" करें',
      whatToDo:
        'Google Maps -> "Your Business Profile" -> "Edit profile" -> "Business status" में जाकर दुकान को Open मार्क करें।',
      whyItMatters:
        'बंद (Closed) दिखने वाली दुकानों को Google ग्राहकों को नहीं दिखाता।',
    },
    act_clean_name: {
      title: 'सिर्फ़ दुकान के असली बोर्ड वाला नाम रखें (फालतू शब्द जांचें)',
      whatToDo:
        '"Edit profile" -> "Business name" में देख लें कि नाम आपके असली दुकान बोर्ड से मेल खाता हो और "near me", "24x7" या "|" जैसे अतिरिक्त शब्द न हों।',
      whyItMatters:
        'असली बोर्ड जैसा नाम रखने से Google लिस्टिंग सस्पेंड होने का ख़तरा कम होता है।',
    },
    act_hours: {
      title: 'दुकान खुलने और बंद होने का समय जोड़ें',
      whatToDo:
        'Google Maps में "Your Business Profile" -> "Edit profile" -> "Hours" खोलें और रोज़ का समय (रविवार व छुट्टी सहित) भरें।',
      whyItMatters:
        'समय न दिखने पर ग्राहक सोचते हैं कि दुकान बंद हो सकती है और दूसरी जगह चले जाते हैं।',
    },
    act_phone: {
      title: 'चालू फ़ोन या WhatsApp नंबर जोड़ें',
      whatToDo:
        'अपने Google Business Profile में "Contact" के अंदर दुकान का मोबाइल या लैंडलाइन नंबर डालें।',
      whyItMatters:
        'आसपास के कई ग्राहक आने से पहले सामान या रास्ता पूछने के लिए फ़ोन करते हैं।',
    },
    act_photos: {
      title: 'कम से कम 6–8 साफ़ फ़ोटो अपलोड करें',
      whatToDo:
        'दिन के उजाले में दुकान के बाहर का बोर्ड, अंदर का हिस्सा और मुख्य सामान/मेनू की साफ़ फ़ोटो डालें।',
      whyItMatters:
        'अच्छी फ़ोटो देखकर ग्राहकों का भरोसा बढ़ता है और दुकान पहचानना आसान होता है।',
    },
    act_photo_quality: {
      title: 'साफ़ और हाई-रिज़ॉल्यूशन (720px+) फ़ोटो डालें',
      whatToDo:
        'अभी दिख रही फ़ोटो छोटे आकार की हैं; WhatsApp या स्क्रीनशॉट की जगह फ़ोन कैमरे की असली फ़ोटो अपलोड करें।',
      whyItMatters: 'हाई-रिज़ॉल्यूशन फ़ोटो बड़े फ़ोन स्क्रीन पर साफ़ दिखती हैं और भरोसा बढ़ाती हैं।',
    },
    act_get_reviews: {
      title: 'सभी ग्राहकों को निष्पक्ष Google रिव्यू के लिए आमंत्रित करें',
      whatToDo:
        'काउंटर पर रिव्यू QR पोस्टर लगाएँ या WhatsApp लिंक साझा करें ताकि हर ग्राहक अपना सच्चा अनुभव लिख सके।',
      whyItMatters:
        'नियमित और सच्चे रिव्यू से नए ग्राहकों को सही जानकारी मिलती है।',
    },
    act_competitiveness: {
      title: 'आस-पास की दुकानों की तुलना में अंतर कम करें',
      whatToDo:
        'देखें कि आस-पास की दुकानों में समय, फ़ोटो और रिव्यू कैसे हैं, और सभी ग्राहकों को ईमानदार रिव्यू लिखने का विकल्प दें।',
      whyItMatters:
        'ग्राहक दुकान चुनने से पहले रेटिंग और रिव्यू की तुलना करते हैं। (ज़्यादा रिव्यू से रैंकिंग की गारंटी नहीं होती।)',
    },
    act_fix_rating: {
      title: 'कम रेटिंग वाले रिव्यू पढ़कर मुख्य शिकायतें सुधारें',
      whatToDo:
        '1 या 2 स्टार वाले रिव्यू देखें (देरी, सफ़ाई, गलत लोकेशन पिन या व्यवहार) और उन्हें सुधारें।',
      whyItMatters:
        '3.8★ से कम रेटिंग होने पर कई ग्राहक ज़्यादा स्टार वाली पड़ोसी दुकान चुन लेते हैं।',
    },
    act_website: {
      title: 'वेबसाइट, Instagram या WhatsApp लिंक जोड़ें',
      whatToDo:
        'Website वाले हिस्से में अपनी वेबसाइट, Instagram या WhatsApp चैट लिंक (wa.me/91...) डालें।',
      whyItMatters:
        'ग्राहक बिना कॉल किए एक टैप में आपका मेनू, सामान या मैसेज देख सकते हैं।',
    },
    act_category: {
      title: 'अपनी दुकान की सही मुख्य कैटेगरी चुनें',
      whatToDo:
        '"Edit profile" -> "Business category" में जाकर सही नाम चुनें (जैसे "Kirana Store", "Tea Store" या "Hair Salon")।',
      whyItMatters: 'सही कैटेगरी से गूगल सही ग्राहकों को आपकी दुकान दिखाता है।',
    },
    act_reply_reviews: {
      title: 'ग्राहकों के हाल के रिव्यू का जवाब दें',
      whatToDo:
        'Google Maps -> "Reviews" में जाकर अच्छे रिव्यू पर धन्यवाद कहें और शिकायत पर विनम्र जवाब लिखें (नीचे तैयार जवाब कॉपी कर सकते हैं)।',
      whyItMatters: 'दुकान मालिक का जवाब देखकर नए ग्राहकों का भरोसा बढ़ता है।',
    },
    act_verify_pin: {
      title: 'मैप पर अपनी दुकान की पिन लोकेशन जाँचें',
      whatToDo:
        'किसी दोस्त के फ़ोन से 1 किमी दूर से "Directions" चलाकर देखें कि रास्ता सीधे आपकी दुकान के गेट पर आता है या नहीं।',
      whyItMatters: 'सही पिन होने से ग्राहक और डिलीवरी वाले भटकते नहीं हैं।',
    },
    act_fresh_photos: {
      title: 'हर महीने 1–2 नई फ़ोटो डालते रहें',
      whatToDo: 'नए सामान, त्यौहार की सजावट या साफ़ दुकान की नई फ़ोटो हर कुछ हफ़्तों में जोड़ें।',
      whyItMatters: 'नई फ़ोटो से पता चलता है कि दुकान अभी सक्रिय और खुली है।',
    },
    act_description_services: {
      title: 'Google Maps ऐप में दुकान का छोटा विवरण जोड़ें',
      whatToDo:
        'नीचे तैयार विवरण कॉपी करके अपने Business Profile में पेस्ट करें।',
      whyItMatters: 'नए ग्राहकों को एक नज़र में समझ आता है कि आपके पास क्या मिलता है।',
    },
    act_holiday_hours: {
      title: 'त्यौहार और छुट्टी के दिन का समय अपडेट रखें',
      whatToDo: 'बड़े त्यौहार या छुट्टी से पहले Google Business Profile में विशेष समय दर्ज करें।',
      whyItMatters: 'ग्राहक बंद दुकान पर आकर निराश नहीं होंगे और 1-स्टार रिव्यू से बचाव होगा।',
    },
  },
  societyReviewAction: {
    title: 'सोसायटी के लोगों से Google रिव्यू देने को कहें',
    whatToDo:
      'सोसायटी के WhatsApp ग्रुप में एक बार Google Maps रिव्यू लिंक शेयर करें ताकि मेहमान और डिलीवरी वाले सही गेट पहचान सकें।',
    whyItMatters:
      'ताज़ा रिव्यू से नए मेहमानों को सही प्रवेश द्वार और पार्किंग की जानकारी मिलती है।',
  },
  missingPhotosTitle: (n) => `कम से कम ${n} और साफ़ फ़ोटो जोड़ें`,
  reviewGoalSuffix: (t) => ` (अगला लक्ष्य: ${t}+ रिव्यू)`,
  whatsappHeader: (n, s) => `*MapCheck दुकान स्कोर (${n}): ${s}/100*`,
  whatsappSub: 'ग्राहक बढ़ाने के लिए सबसे ज़रूरी कदम:',
  whatsappFooterPrefix: 'अपनी दुकान मुफ़्त जाँचें:',
};

export default hiLocale;
