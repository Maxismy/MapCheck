import type { LocaleBundle } from '../i18n-types';

const mrLocale: LocaleBundle = {
  ui: {
    tagline: 'मोफत गुगल मॅप्स तपासणी',
    freeBadge: 'मोफत · लॉगिन नाही',
    demoDataBadge: 'SAMPLE DATA · डेमो',
    heroTitle: 'ग्राहकांना तुमचे दुकान गुगल मॅप्सवर सहज सापडते का ते तपासा',
    heroSubtitle:
      'तुमच्या दुकानाची गुगल मॅप्स लिंक पेस्ट करा किंवा दुकानाचे नाव आणि परिसर लिहा. काय कमी आहे आणि ते कसे सुधारायचे ते सोप्या भाषेत कळेल.',
    inputLabel: 'गुगल मॅप्स लिंक किंवा दुकानाचे नाव + परिसर',
    inputPlaceholder:
      'उदा. https://maps.app.goo.gl/... किंवा रमेश किराणा कोथरूड पुणे',
    clear: 'पुसा',
    checkButton: 'दुकान तपासा',
    checking: 'तपासणी सुरू आहे...',
    howToTitle: 'तपासणी करण्याचे दोन सोपे मार्ग:',
    howToStep1: 'गुगल मॅप्सवरून Share लिंक कॉपी करून वर टाका, किंवा',
    howToStep2: 'थेट दुकानाचे नाव + परिसर लिहा (उदा. "गणेश चहा कोथरूड").',
    samplesTitle: 'आधी एक उदाहरण रिपोर्ट पहा',
    samplesSubtitle: 'खालीलपैकी कोणत्याही उदाहरणावर टॅप करा:',
    demoBannerTitle: 'नमुना प्रीव्ह्यू मोड',
    demoBannerBody:
      'हा मोफत नमुना डेटा आहे. खऱ्या दुकानाच्या माहितीसाठी .env.local मध्ये GOOGLE_PLACES_API_KEY टाका.',
    outOf100: '100 पैकी',
    reviewsWord: 'रिव्ह्यू',
    photosWord: 'फोटो',
    listen: 'ऐका',
    stopVoice: 'आवाज थांबवा',
    shareWhatsApp: 'WhatsApp वर पाठवा',
    savePdf: 'PDF सेव्ह करा',
    checkAnother: 'दुसरे दुकान तपासा',
    openOnMaps: 'Google Maps वर उघडा',
    stepsTitle: 'दुकान सुधारण्यासाठी सोपे टप्पे',
    stepsSubtitle:
      'पायरी 1 पासून सुरुवात करा. हे सर्वात सोपे आणि जास्त फायदेशीर बदल आहेत.',
    whyHelps: 'याचा फायदा:',
    markDone: 'पूर्ण झाले',
    doneLabel: 'झाले',
    doneCount: (done, total) => `${total} पैकी ${done} पूर्ण`,
    scoreBreakdownTitle: 'तुमचा स्कोअर कसा ठरला',
    scoreBreakdownSubtitle: 'तपशील पाहण्यासाठी कोणत्याही भागावर टॅप करा.',
    nearbyTitle: 'तुमच्या जवळपासची दुकाने',
    nearbyEmpty: 'तुलनेसाठी जवळपास पुरेशी दुकाने आढळली नाहीत.',
    starRatingLabel: 'स्टार रेटिंग',
    customerReviewsLabel: 'ग्राहकांचे रिव्ह्यू',
    nearbyAvg: 'जवळपासची सरासरी:',
    nearbyListingsPrefix: 'जवळपासची दुकाने',
    qrTitle: 'काउंटरसाठी मोफत रिव्ह्यू पोस्टर',
    qrSubtitle:
      'हे प्रिंट करून बिलिंग काउंटरवर ठेवा जेणेकरून ग्राहक स्कॅन करून गुगल रिव्ह्यू देतील.',
    qrPrintBtn: 'रिव्ह्यू पोस्टर प्रिंट करा',
    qrScanHint: 'गुगल मॅप्सवर रिव्ह्यू देण्यासाठी कॅमेऱ्याने स्कॅन करा',
    qrDemoNote:
      'ही डेमो लिंक आहे. लाइव्ह Google Places की वापरल्यास हा QR थेट तुमच्या दुकानाच्या रिव्ह्यूवर उघडेल.',
    replyTitle: 'रिव्ह्यूसाठी तयार उत्तरे (कॉपी करा)',
    replySubtitle:
      'गुगल मॅप्सवर ग्राहकांना उत्तर देण्यासाठी खालील मजकूर कॉपी करा.',
    replyPositiveLabel: '4★ किंवा 5★ आनंदी ग्राहकासाठी',
    replyPositiveText:
      'आमच्या दुकानाला भेट दिल्याबद्दल आणि छान रिव्ह्यूबद्दल खूप धन्यवाद! तुम्हाला पुन्हा सेवा द्यायला आम्हाला नक्की आवडेल.',
    replyNegativeLabel: 'कमी रेटिंग किंवा तक्रारीसाठी',
    replyNegativeText:
      'तुमचा अनुभव सांगितल्याबद्दल धन्यवाद. झालेल्या गैरसोयीबद्दल आम्ही दिलगीर आहोत आणि यात लगेच सुधारणा करू. कृपया आम्हाला संपर्क साधा.',
    copyBtn: 'उत्तर कॉपी करा',
    copiedBtn: 'कॉपी झाले!',
    descTitle: 'दुकानासाठी तयार माहिती (Description)',
    descSubtitle:
      'हे कॉपी करून Google Maps मधील "Edit profile -> Description" मध्ये पेस्ट करा.',
    descShuffle: 'दुसरा मजकूर पहा',
    descCopy: 'माहिती कॉपी करा',
    photoListTitle: 'आज काढायचे 4 महत्त्वाचे फोटो',
    photoListSubtitle:
      'दिवसाच्या उजेडात हे 4 स्पष्ट फोटो काढून Google Maps वर टाका:',
    aboutTitle: 'या तपासणीबद्दल',
    claimShopPrompt: 'हे तुमचे दुकान आहे का? Google वर क्लेम किंवा एडिट करा ->',
    progressBaselineLabel: 'या फोनवर सेव्ह झाले — प्रगती पाहण्यासाठी पुढच्या आठवड्यात पुन्हा तपासा.',
    progressDeltaLabel: (delta, prevScore) =>
      delta > 0
        ? `मागील तपासणीपेक्षा +${delta} गुण वाढले (आधी ${prevScore})`
        : delta < 0
          ? `मागील तपासणीपेक्षा ${delta} गुण (आधी ${prevScore})`
          : `गुण पूर्वीसारखेच (${prevScore})`,
    beatGoalTitle: 'सर्वात पुढच्या दुकानाची बरोबरी करण्यासाठी',
    beatGoalNeedReviews: (needed, targetName) =>
      `${targetName} सारखे होण्यासाठी आणखी ${needed} रिव्ह्यू हवेत`,
    beatGoalNeedRating: (targetRating, targetName) =>
      `रेटिंग ${targetRating.toFixed(1)}★ पर्यंत न्या (${targetName})`,
    beatGoalAhead: 'जवळच्या दुकानांमध्ये तुम्ही सध्या आघाडीवर आहात!',
    reviewHighlightsTitle: 'ग्राहकांचे ताजे अनुभव',
    waSiteTitle: 'वेबसाइट नाही? मोफत WhatsApp शॉप लिंक बनवा',
    waSiteSubtitle:
      'तुमचा 10 अंकी WhatsApp नंबर टाका आणि तयार लिंक Google Maps मधील Website बॉक्समध्ये पेस्ट करा.',
    waPhonePlaceholder: '98XXXXXXXX (10 अंकी नंबर)',
    waInvalidPhoneHint: '6 ते 9 ने सुरू होणारा 10 अंकी अचूक मोबाईल नंबर टाका.',
    waAskReviewTitle: 'समाधानी ग्राहकाला WhatsApp वर रिव्ह्यू लिंक पाठवा',
    waAskReviewBtn: 'WhatsApp वर पाठवा',
    waReviewMessageTemplate: (shopName, url) =>
      `नमस्कार! ${shopName} ला भेट दिल्याबद्दल धन्यवाद. आमची सेवा आवडल्यास कृपया Google Maps वर छोटेसे रेटिंग द्या: ${url}`,
    permClosedBadge: 'कायमस्वरूपी बंद',
    permClosedNotice:
      'Google Maps वर हे दुकान "Permanently Closed" दिसत आहे — तुम्ही ते पुन्हा सुरू करेपर्यंत ग्राहक येऊ शकणार नाहीत.',
    confirmShopHeading: 'हेच तुमचे दुकान आहे का?',
    confirmShopYes: 'हो, माझा रिपोर्ट दाखवा',
    confirmShopNo: 'नाही, पुन्हा शोधा',
    actionKindFinding: 'तुमच्या लिस्टिंगमधून',
    actionKindTip: 'उपयुक्त टीप',
    sectionExcluded: 'वगळले (जवळची माहिती नाही)',
    verdicts: {
      good: 'तुमची माहिती छान आहे!',
      okay: 'माहिती ठीक आहे, पण थोड्या सुधारणा बाकी आहेत.',
      needs_work: 'सुधारणा गरजेची आहे — ग्राहक तुम्हाला चुकवू शकतात.',
    },
    effort: { low: 'सोपे (2 मिनिटे)', medium: '10 मिनिटांचे काम', high: 'थोडा वेळ लागेल' },
    impact: { high: 'खूप उपयुक्त', medium: 'उपयुक्त', low: 'चांगले राहील' },
    sections: {
      profile: 'दुकानाची मूलभूत माहिती',
      photos: 'दुकानाचे फोटो',
      reviews: 'रेटिंग आणि रिव्ह्यू',
      competitiveness: 'जवळच्या दुकानांशी तुलना',
    },
    checks: {
      profile_operational: 'दुकान सुरू असल्याची स्थिती',
      profile_phone: 'फोन नंबर दिलेला आहे',
      profile_hours: 'उघडण्याची व बंद होण्याची वेळ',
      profile_website: 'वेबसाइट किंवा WhatsApp लिंक',
      profile_category: 'अचूक व्यवसाय श्रेणी',
      profile_name_clean: 'नावाची तपासणी (पाटीप्रमाणे)',
      photos_count: 'फोटो संख्या (10 पर्यंत दिसतात)',
      photos_quality: 'स्पष्ट फोटो आकार (720px+)',
      reviews_rating: 'एकूण स्टार रेटिंग',
      reviews_volume: 'एकूण रिव्ह्यू संख्या',
      reviews_recency: 'ताजे रिव्ह्यू',
      comp_unavailable: 'जवळपासची तुलना',
      comp_rating: 'रेटिंग विरुद्ध शेजारची दुकाने',
      comp_reviews: 'रिव्ह्यू विरुद्ध शेजारची दुकाने',
    },
    sectionSummaries: {
      profileComplete: 'संपर्क आणि मूलभूत माहिती पूर्ण आहे.',
      profileMissing: (n) => `${n} महत्त्वाची माहिती भरणे बाकी आहे.`,
      photosNone: 'अजून कोणताही फोटो नाही — फोटोमुळे विश्वास वाढतो.',
      photosGood: 'दुकानाचे पुरेसे स्पष्ट फोटो दिसत आहेत.',
      photosLow: (n) => `सध्या फक्त ${n} फोटो दिसत आहेत; आणखी स्पष्ट फोटो टाका.`,
      reviewsNone: 'अजून रिव्ह्यू नाहीत — पहिले 10 रिव्ह्यू मिळवणे सर्वात महत्त्वाचे आहे.',
      reviewsActive: (r, c) => `${r}★ रेटिंग (${c} रिव्ह्यू) आणि अलीकडील ताजे रिव्ह्यू.`,
      reviewsSlow: (r, c) => `${r}★ रेटिंग (${c} रिव्ह्यू), पण नवीन रिव्ह्यू कमी आहेत.`,
      reviewsUnknownRecency: (r, c) => `${r}★ रेटिंग (${c} रिव्ह्यू — उपलब्ध नमुन्यावरून ताजेपणा ठरवता येत नाही).`,
      compExcluded: 'तुलनेसाठी जवळपास पुरेशी दुकाने नाहीत (स्कोअरमधून वगळले).',
      compAhead: 'रेटिंग आणि रिव्ह्यूमध्ये तुम्ही जवळच्या दुकानांपेक्षा पुढे आहात.',
      compStrongRating: 'तुमची रेटिंग उत्तम आहे; अधिक रिव्ह्यू मिळवल्यास तुम्ही आघाडीवर जाल.',
      compBehind: 'जवळच्या दुकानांकडे सध्या जास्त रिव्ह्यू किंवा चांगली रेटिंग आहे.',
    },
    checkNeighbourBtn: 'शेजारच्या दुकानालाही पाठवा',
    checkNeighbourText: (url) =>
      `नमस्कार! तुमचे दुकान Google Maps वर कसे दिसते ते 10 सेकंदांत मोफत तपासा: ${url}`,
    shareProgressBtn: 'प्रगती शेअर करा',
    shareProgressText: (shopName, prev, curr, url) =>
      `आमच्या ${shopName} चा Google Maps स्कोअर MapCheck वर ${prev}/100 वरून ${curr}/100 झाला! तुम्हीही तपासा: ${url}`,
    guideLinkLabel: 'सोपी माहिती पहा ->',
    fixItStartBtn: 'एक-एक काम पूर्ण करा (Fix-it mode)',
    fixItExitBtn: 'सर्व कामे एकत्र पहा',
    fixItStepOf: (current, total) => `${total} पैकी ${current} वे काम`,
    fixItDoneNextBtn: 'झाले — पुढचे काम',
    fixItSkipBtn: 'सध्या पुढे जा',
    fixItAllDoneTitle: 'सर्व कामे पूर्ण झाली!',
    fixItAllDoneBody:
      'छान! Google Maps वर नवीन फोटो आणि माहिती दिसायला काही दिवस लागतात — 30 दिवसांनी पुन्हा तपासण्यासाठी रिमाइंडर लावा.',
    helperSendBtn: 'मदतनीस / स्टाफला पाठवा',
    helperWaIntro: (shopName) =>
      `नमस्कार, कृपया *${shopName}* च्या Google Maps वर हे बदल पूर्ण करा:`,
    reminderTitle: '30 दिवसांचा पुन्हा तपासणी रिमाइंडर',
    reminderSubtitle:
      'पुढच्या महिन्यात नवीन रिव्ह्यू आणि फोटो जोडल्यावर तुमचा स्कोअर पुन्हा तपासा.',
    reminderGoogleCalBtn: 'Google Calendar मध्ये जोडा',
    reminderIcsBtn: 'रिमाइंडर (.ics) डाउनलोड करा',
    feedbackWrongBtn: 'हे चुकीचे आहे का?',
    feedbackSentLabel: 'नोंदवले — धन्यवाद',
    reviewThemesTitle: 'ग्राहकांच्या रिव्ह्यूमधील प्रमुख मुद्दे',
    reviewThemeLine: (count, total, themeLabel) =>
      `${total} पैकी ${count} रिव्ह्यूमध्ये "${themeLabel}" चा उल्लेख आहे`,
    reviewThemes: {
      parking: 'पार्किंग',
      price: 'किंमत / दर',
      cleanliness: 'स्वच्छता',
      wait: 'प्रतीक्षा वेळ',
      staff: 'स्टाफ व सेवा',
      quality: 'दर्जा / चव',
    },
    starterKitTitle: '4-in-1 शॉप स्टार्टर किट (A4 प्रिंट)',
    starterKitSubtitle:
      'रिव्ह्यू QR, पत्ता (Directions) QR, WhatsApp QR आणि Instagram QR एकाच पानावर प्रिंट करा.',
    starterKitInstaPlaceholder: 'Instagram युजरनेम (ऐच्छिक, उदा. myshop)',
    starterKitReviewLabel: '1. Google रिव्ह्यू',
    starterKitDirectionsLabel: '2. दुकानाचा रस्ता',
    starterKitWhatsappLabel: '3. WhatsApp चॅट',
    starterKitInstaLabel: '4. Instagram पेज',
    starterKitAddWaHint: 'या QR साठी वर 10 अंकी WhatsApp नंबर टाका',
    starterKitAddInstaHint: 'या QR साठी वर Instagram युजरनेम टाका',
    starterKitPrintBtn: '4-QR स्टार्टर किट प्रिंट करा',
    aeoTitle: 'AI सर्च आणि व्हॉइस तयारी (AEO)',
    aeoSubtitle:
      'कोणत्याही AI की (key) शिवाय मोफत: ChatGPT, Perplexity आणि Google AI ने तुमचे दुकान सुचवण्यासाठी उपयुक्त माहिती व प्रश्नोत्तरे.',
    aeoScoreLabel: (score) => `AI तयारी: ${score}/100`,
    aeoPromptLabel: 'ग्राहकाच्या AI शोधाचे उदाहरण',
    aeoFaqTitle: '5 तयार प्रश्नोत्तरे (Google Q&A किंवा वेबसाइटवर वापरा)',
    aeoFaqCopyBtn: 'सर्व 5 Q&As कॉपी करा',
    aeoSchemaTitle: 'Schema.org JSON-LD (वेबसाइट / बायो पेजसाठी)',
    aeoSchemaCopyBtn: 'JSON-LD कोड कॉपी करा',
    aeoSignals: {
      entity: 'स्पष्ट नाव + प्रकार',
      area: 'योग्य परिसराचा पत्ता',
      hours: 'उघडण्याची स्पष्ट वेळ',
      contact: 'फोन किंवा वेबसाइट लिंक',
      proof: 'रिव्ह्यू आणि रेटिंग पुरावा',
    },
    homeCreateCtaPrompt: 'तुमचे दुकान अजून Google Maps वर नाही का?',
    homeCreateCtaBtn: 'नवीन लिस्टिंग मोफत तयार करा ->',
    createPageTitle: 'तुमची नवीन Google Maps लिस्टिंग तयार करा',
    createPageSubtitle:
      'लिस्टिंग सस्पेंड होणे किंवा व्हिडिओ व्हेरिफिकेशन फेल होणे टाळा. २ मिनिटांत तयारी करा आणि थेट Google वर सबमिट करा.',
    createZeroQuotaNote:
      'पूर्णपणे तुमच्या ब्राउझरमध्ये चालते — $0 खर्च, कोणताही Google API कोटा वापरला जात नाही व काहीही सेव्ह होत नाही.',
    createStepDetailsTitle: 'पायरी 1 · दुकानाची प्राथमिक माहिती भरा',
    createShopNameLabel: 'दुकानाच्या खऱ्या पाटीवरचे नाव',
    createShopNamePlaceholder: 'उदा. रमेश किराणा स्टोअर',
    createNameCleanOk: 'नाव स्वच्छ आहे — Google च्या फिल्टरमध्ये अडकण्याचा धोका कमी आहे.',
    createCategoryLabel: 'दुकानाचा प्रकार',
    createAreaLabel: 'परिसर, खूण आणि शहर',
    createAreaPlaceholder: 'उदा. बस स्टँड जवळ, कोथरूड, पुणे',
    createPhoneLabel: '10 अंकी मोबाईल / WhatsApp नंबर',
    createHoursLabel: 'उघडण्याची व बंद होण्याची वेळ',
    createVerifyTitle: 'पायरी 2 · व्हिडिओ व्हेरिफिकेशनसाठी 3 महत्त्वाच्या गोष्टी',
    createVerifyItems: [
      'व्हिडिओमध्ये दुकानाचे शटर उघडताना दाखवा आणि बाहेरचा पक्का बोर्ड वरच्या नावाशी तंतोतंत जुळणारा हवा.',
      'आत जाऊन काउंटर, मालाची मांडणी किंवा बिलिंग डेस्क दाखवा जेणेकरून खरे दुकान सिद्ध होईल.',
      'त्याच सलग व्हिडिओमध्ये जवळचा रस्त्याचा बोर्ड किंवा शेजारची ओळखीची खूण दाखवा.',
    ],
    createPackTitle: 'पायरी 3 · तयार वर्णन, AI Q&As आणि सेटअप पॅक',
    createOpenGoogleBtn: 'Google Business Profile उघडून सुरू करा',
    createShareHelperBtn: 'सेटअप पॅक मदतनीसाला WhatsApp वर पाठवा',
  },
  actions: {
    act_reopen_shop: {
      title: 'Google Maps वर तुमचे दुकान पुन्हा "Open" करा',
      whatToDo:
        'Google Maps -> "Your Business Profile" -> "Edit profile" -> "Business status" मध्ये जाऊन Open निवडा.',
      whyItMatters:
        'बंद (Closed) दिसणारी दुकाने Google ग्राहकांना दाखवत नाही.',
    },
    act_clean_name: {
      title: 'फक्त दुकानाच्या खऱ्या पाटीवरचे नाव ठेवा (जास्त शब्द टाळा)',
      whatToDo:
        '"Edit profile" -> "Business name" मधून "best", "near me", "24x7", "offer" किंवा "|" काढून दुकानाच्या बोर्डवरचेच नाव ठेवा.',
      whyItMatters:
        'नावात जाहिरातीचे शब्द घातल्यास Google तुमची लिस्टिंग सस्पेंड करू शकते.',
    },
    act_hours: {
      title: 'दुकानाची उघडण्याची आणि बंद होण्याची वेळ जोडा',
      whatToDo: 'Google Maps -> "Edit profile" -> "Hours" मध्ये रोजची वेळ (रविवारसह) भरा.',
      whyItMatters: 'वेळ न दिसल्यास दुकान बंद असेल असे वाटून ग्राहक येत नाहीत.',
    },
    act_phone: {
      title: 'चालू फोन किंवा WhatsApp नंबर जोडा',
      whatToDo: 'Google Business Profile मधील "Contact" मध्ये तुमचा मोबाईल नंबर टाका.',
      whyItMatters: 'अनेक ग्राहक येण्याआधी माल किंवा पत्ता विचारण्यासाठी कॉल करतात.',
    },
    act_photos: {
      title: 'किमान 6–8 स्पष्ट फोटो अपलोड करा',
      whatToDo: 'दिवसाच्या उजेडात दुकानाचे बोर्ड, आतील भाग आणि मालाचे स्पष्ट फोटो टाका.',
      whyItMatters: 'चांगल्या फोटोंमुळे ग्राहकांचा विश्वास वाढतो.',
    },
    act_photo_quality: {
      title: 'स्पष्ट आणि मोठ्या आकाराचे (720px+) फोटो टाका',
      whatToDo: 'सध्याचे फोटो लहान आहेत; स्क्रीनशॉटऐवजी फोन कॅमेऱ्यातील मूळ स्पष्ट फोटो अपलोड करा.',
      whyItMatters: 'चांगल्या रिझोल्यूशनचे फोटो मोबाइलवर स्पष्ट दिसतात.',
    },
    act_get_reviews: {
      title: 'दर आठवड्याला आनंदी ग्राहकांकडून Google रिव्ह्यू घ्या',
      whatToDo: 'खालील रिव्ह्यू QR पोस्टर काउंटरवर लावा किंवा WhatsApp वर लिंक पाठवा.',
      whyItMatters: 'नवीन आणि जास्त रिव्ह्यू असतील तर ग्राहक तुम्हाला निवडतात.',
    },
    act_fix_rating: {
      title: 'कमी रेटिंगचे रिव्ह्यू वाचून मुख्य तक्रारी सुधारा',
      whatToDo: '1 किंवा 2 स्टार रिव्ह्यूमधील अडचणी (वेळ, स्वच्छता, चुकीची पिन) तपासा.',
      whyItMatters: '3.8★ पेक्षा कमी रेटिंग असल्यास ग्राहक शेजारच्या दुकानात जातात.',
    },
    act_website: {
      title: 'वेबसाइट, Instagram किंवा WhatsApp लिंक जोडा',
      whatToDo: 'Website भागात तुमची वेबसाइट, Instagram किंवा wa.me/91... लिंक टाका.',
      whyItMatters: 'ग्राहक एका टॅपमध्ये संपर्क किंवा माहिती पाहू शकतात.',
    },
    act_category: {
      title: 'दुकानाची अचूक मुख्य श्रेणी (Category) निवडा',
      whatToDo: '"Edit profile" -> "Business category" मध्ये अचूक प्रकार निवडा (उदा. Kirana Store).',
      whyItMatters: 'योग्य श्रेणीनुसार Google तुमचे दुकान योग्य ग्राहकांना दाखवते.',
    },
    act_reply_reviews: {
      title: 'ग्राहकांच्या अलीकडील रिव्ह्यूना उत्तर द्या',
      whatToDo: 'Google Maps -> "Reviews" मध्ये चांगल्या रिव्ह्यूचे आभार माना आणि तक्रारीला नम्र उत्तर द्या.',
      whyItMatters: 'मालकाचे उत्तर पाहून नवीन ग्राहकांचा विश्वास वाढतो.',
    },
    act_verify_pin: {
      title: 'मॅपवरील दुकानाची पिन लोकेशन तपासा',
      whatToDo: '1 किमी दूरवरून Directions लावून पहा की रस्ता थेट तुमच्या दुकानापर्यंत येतो का.',
      whyItMatters: 'अचूक पिनमुळे ग्राहक आणि डिलिव्हरी चुकत नाहीत.',
    },
    act_fresh_photos: {
      title: 'दर महिन्याला 1–2 नवीन फोटो टाकत राहा',
      whatToDo: 'नवीन माल किंवा सणासुदीच्या सजावटीचे ताजे फोटो टाका.',
      whyItMatters: 'ताज्या फोटोंमुळे दुकान सक्रिय असल्याचे दिसते.',
    },
    act_description_services: {
      title: 'Google Maps अ‍ॅपमध्ये दुकानाची थोडक्यात माहिती टाका',
      whatToDo: 'खाली तयार केलेली माहिती कॉपी करून Business Profile मध्ये पेस्ट करा.',
      whyItMatters: 'नवीन ग्राहकांना तुमच्या दुकानात काय मिळते हे लगेच कळते.',
    },
    act_holiday_hours: {
      title: 'सण आणि सुट्टीच्या दिवसांची वेळ अपडेट ठेवा',
      whatToDo: 'मोठ्या सणाआधी Google Business Profile मध्ये खास वेळ नोंदवा.',
      whyItMatters: 'बंद दुकानामुळे ग्राहकांची निराशा होत नाही.',
    },
  },
  societyReviewAction: {
    title: 'रहिवाशांना Google वर अनुभव लिहिण्यास सांगा',
    whatToDo:
      'सोसायटीच्या WhatsApp ग्रुपवर Google Maps रिव्ह्यू लिंक एकदा शेअर करा जेणेकरून पाहुणे व डिलिव्हरीला मुख्य गेट अचूक सापडेल.',
    whyItMatters:
      'ताज्या रिव्ह्यूमुळे सोसायटीचा पत्ता आणि प्रवेशद्वार सहज सापडते.',
  },
  missingPhotosTitle: (n) => `आणखी ${n} स्पष्ट फोटो जोडा`,
  reviewGoalSuffix: (t) => ` (पुढचे लक्ष्य: ${t}+ रिव्ह्यू)`,
  whatsappHeader: (n, s) => `*MapCheck दुकान स्कोअर (${n}): ${s}/100*`,
  whatsappSub: 'ग्राहक वाढवण्यासाठी महत्त्वाचे टप्पे:',
  whatsappFooterPrefix: 'तुमचे दुकान मोफत तपासा:',
};

export default mrLocale;
