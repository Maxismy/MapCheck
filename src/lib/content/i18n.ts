import type { ActionItem, ScoreBand, SectionScore } from '@/types';

export type Lang = 'en' | 'hi' | 'mr' | 'ta' | 'te' | 'kn';

export interface LanguageOption {
  code: Lang;
  nativeLabel: string;
  speechLang: string;
}

export const LANGUAGE_OPTIONS: readonly LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', speechLang: 'en-IN' },
  { code: 'hi', nativeLabel: 'हिंदी', speechLang: 'hi-IN' },
  { code: 'mr', nativeLabel: 'मराठी', speechLang: 'mr-IN' },
  { code: 'ta', nativeLabel: 'தமிழ்', speechLang: 'ta-IN' },
  { code: 'te', nativeLabel: 'తెలుగు', speechLang: 'te-IN' },
  { code: 'kn', nativeLabel: 'ಕನ್ನಡ', speechLang: 'kn-IN' },
];

export interface UiCopySet {
  tagline: string;
  freeBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  inputLabel: string;
  inputPlaceholder: string;
  clear: string;
  checkButton: string;
  checking: string;
  howToTitle: string;
  howToStep1: string;
  howToStep2: string;
  samplesTitle: string;
  samplesSubtitle: string;
  demoBannerTitle: string;
  demoBannerBody: string;
  outOf100: string;
  reviewsWord: string;
  photosWord: string;
  listen: string;
  stopVoice: string;
  shareWhatsApp: string;
  savePdf: string;
  checkAnother: string;
  openOnMaps: string;
  stepsTitle: string;
  stepsSubtitle: string;
  whyHelps: string;
  markDone: string;
  doneLabel: string;
  doneCount: (done: number, total: number) => string;
  scoreBreakdownTitle: string;
  scoreBreakdownSubtitle: string;
  nearbyTitle: string;
  nearbyEmpty: string;
  starRatingLabel: string;
  customerReviewsLabel: string;
  nearbyAvg: string;
  nearbyListingsPrefix: string;
  qrTitle: string;
  qrSubtitle: string;
  qrPrintBtn: string;
  qrScanHint: string;
  qrDemoNote: string;
  replyTitle: string;
  replySubtitle: string;
  replyPositiveLabel: string;
  replyPositiveText: string;
  replyNegativeLabel: string;
  replyNegativeText: string;
  copyBtn: string;
  copiedBtn: string;
  descTitle: string;
  descSubtitle: string;
  descShuffle: string;
  descCopy: string;
  photoListTitle: string;
  photoListSubtitle: string;
  aboutTitle: string;
  verdicts: Record<ScoreBand, string>;
  effort: { low: string; medium: string; high: string };
  impact: { high: string; medium: string; low: string };
  sections: Record<SectionScore['id'], string>;
}

export const UI_COPY: Record<Lang, UiCopySet> = {
  en: {
    tagline: 'Free Google Maps checkup',
    freeBadge: 'Free · No Login',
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
      'Print this and keep it near your billing counter so happy customers can scan and leave a Google review.',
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
  },

  hi: {
    tagline: 'मुफ़्त गूगल मैप्स जाँच',
    freeBadge: 'मुफ़्त · बिना लॉगिन',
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
  },

  mr: {
    tagline: 'मोफत गुगल मॅप्स तपासणी',
    freeBadge: 'मोफत · लॉगिन नाही',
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
  },

  ta: {
    tagline: 'இலவச Google Maps பரிசோதனை',
    freeBadge: 'இலவசம் · லாகின் இல்லை',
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
  },

  te: {
    tagline: 'ఉచిత Google Maps తనిఖీ',
    freeBadge: 'ఉచితం · లాగిన్ లేదు',
    heroTitle: 'కస్టమర్లు మీ షాపును Google Maps‌లో సులభంగా కనుగొంటున్నారా?',
    heroSubtitle:
      'మీ Google Maps లింక్ పేస్ట్ చేయండి లేదా షాపు పేరు + ప్రాంతం టైప్ చేయండి. ఏమి లోపం ఉందో, ఎలా సరిచేయాలో సులభంగా చూపిస్తాము.',
    inputLabel: 'Google Maps లింక్ లేదా షాపు పేరు + ప్రాంతం',
    inputPlaceholder:
      'ఉదా. https://maps.app.goo.gl/... లేదా శ్రీ లక్ష్మి కిరాణా కూకట్‌పల్లి హైదరాబాద్',
    clear: 'క్లియర్',
    checkButton: 'షాపును తనిఖీ చేయి',
    checking: 'తనిఖీ చేస్తోంది...',
    howToTitle: 'తనిఖీ చేయడానికి రెండు సులభమైన మార్గాలు:',
    howToStep1: 'Google Maps నుండి Share లింక్ కాపీ చేసి పైన వేయండి, లేదా',
    howToStep2: 'నేరుగా షాపు పేరు + ప్రాంతం టైప్ చేయండి.',
    samplesTitle: 'ముందు ఒక ఉదాహరణ రిపోర్ట్ చూడండి',
    samplesSubtitle: 'క్రింది ఉదాహరణలలో ఒకదానిపై ట్యాప్ చేయండి:',
    demoBannerTitle: 'నమూనా ప్రివ్యూ మోడ్',
    demoBannerBody:
      'ఇది ఉచిత డెమో డేటా. అసలు షాపు డేటా కోసం .env.local లో GOOGLE_PLACES_API_KEY పెట్టండి.',
    outOf100: '100 కి',
    reviewsWord: 'రివ్యూలు',
    photosWord: 'ఫోటోలు',
    listen: 'వినండి',
    stopVoice: 'ఆపండి',
    shareWhatsApp: 'WhatsApp లో పంపండి',
    savePdf: 'PDF సేవ్',
    checkAnother: 'మరో షాపు తనిఖీ',
    openOnMaps: 'Google Maps లో తెరవండి',
    stepsTitle: 'మీ షాపును మెరుగుపరిచే సులభమైన దశలు',
    stepsSubtitle: 'దశ 1 నుండి ప్రారంభించండి. ఇవి త్వరగా ఫలితం ఇచ్చే మార్పులు.',
    whyHelps: 'దీని వల్ల లాభం:',
    markDone: 'పూర్తయింది',
    doneLabel: 'చేయబడింది',
    doneCount: (done, total) => `${total} లో ${done} పూర్తయ్యాయి`,
    scoreBreakdownTitle: 'మీ స్కోర్ ఎలా లెక్కించబడింది',
    scoreBreakdownSubtitle: 'వివరాల కోసం ఏదైనా వరుసపై ట్యాప్ చేయండి.',
    nearbyTitle: 'మీ దగ్గరలోని షాపులు',
    nearbyEmpty: 'పోల్చడానికి దగ్గరలో తగినన్ని షాపులు దొరకలేదు.',
    starRatingLabel: 'స్టార్ రేటింగ్',
    customerReviewsLabel: 'కస్టమర్ రివ్యూలు',
    nearbyAvg: 'దగ్గర సగటు:',
    nearbyListingsPrefix: 'దగ్గరలోని షాపులు',
    qrTitle: 'కౌంటర్ కోసం ఉచిత రివ్యూ పోస్టర్',
    qrSubtitle:
      'దీనిని ప్రింట్ చేసి బిల్లింగ్ కౌంటర్ వద్ద పెడితే కస్టమర్లు స్కాన్ చేసి Google రివ్యూ ఇస్తారు.',
    qrPrintBtn: 'రివ్యూ పోస్టర్ ప్రింట్ చేయి',
    qrScanHint: 'Google Maps లో రివ్యూ ఇవ్వడానికి కెమెరాతో స్కాన్ చేయండి',
    qrDemoNote:
      'ఇది డెమో లింక్. లైవ్ Google Places కీ ఉన్నప్పుడు ఇది నేరుగా మీ షాపు రివ్యూ పేజీని తెరుస్తుంది.',
    replyTitle: 'సిద్ధంగా ఉన్న రివ్యూ సమాధానాలు',
    replySubtitle: 'Google Maps లో కస్టమర్లకు రిప్లై ఇవ్వడానికి కాపీ చేయండి.',
    replyPositiveLabel: '4★ లేదా 5★ సంతోషకరమైన కస్టమర్ కోసం',
    replyPositiveText:
      'మా షాపును సందర్శించి మంచి రివ్యూ ఇచ్చినందుకు చాలా ధన్యవాదాలు! త్వరలో మళ్లీ మీకు సేవ చేయడానికి ఎదురుచూస్తున్నాము.',
    replyNegativeLabel: 'తక్కువ రేటింగ్ లేదా ఫిర్యాదు కోసం',
    replyNegativeText:
      'మీ అనుభవాన్ని తెలిపినందుకు ధన్యవాదాలు. కలిగిన అసౌకర్యానికి క్షమించండి, వెంటనే సరిచేస్తాము. దయచేసి మాకు ఫోన్ చేయండి.',
    copyBtn: 'కాపీ చేయి',
    copiedBtn: 'కాపీ అయింది!',
    descTitle: 'షాపు కోసం సిద్ధమైన వివరణ (Description)',
    descSubtitle:
      'దీనిని కాపీ చేసి Google Maps లోని "Edit profile -> Description" లో పేస్ట్ చేయండి.',
    descShuffle: 'మరో రకం చూడండి',
    descCopy: 'వివరణ కాపీ చేయి',
    photoListTitle: 'ఈరోజు తీయాల్సిన 4 ఫోటోలు',
    photoListSubtitle:
      'పగటి వెలుతురులో ఈ 4 స్పష్టమైన ఫోటోలు తీసి Google Maps లో అప్‌లోడ్ చేయండి:',
    aboutTitle: 'ఈ తనిఖీ గురించి',
    verdicts: {
      good: 'మీ లిస్టింగ్ బాగుంది!',
      okay: 'బాగానే ఉంది, కానీ కొన్ని వివరాలు జోడించాలి.',
      needs_work: 'సరిచేయాలి — కస్టమర్లు మిమ్మల్ని కోల్పోవచ్చు.',
    },
    effort: { low: 'సులభం (2 నిమిషాలు)', medium: '10 నిమిషాల పని', high: 'కొంత సమయం పడుతుంది' },
    impact: { high: 'చాలా ఉపయోగకరం', medium: 'ఉపయోగకరం', low: 'బాగుంటుంది' },
    sections: {
      profile: 'షాపు ప్రాథమిక వివరాలు',
      photos: 'షాపు ఫోటోలు',
      reviews: 'రేటింగ్ & రివ్యూలు',
      competitiveness: 'దగ్గరలోని షాపులతో పోలిక',
    },
  },

  kn: {
    tagline: 'ಉಚಿತ Google Maps ತಪಾಸಣೆ',
    freeBadge: 'ಉಚಿತ · ಲಾಗಿನ್ ಇಲ್ಲ',
    heroTitle: 'ಗ್ರಾಹಕರು ನಿಮ್ಮ ಅಂಗಡಿಯನ್ನು Google Maps ನಲ್ಲಿ ಸುಲಭವಾಗಿ ಹುಡುಕುತ್ತಿದ್ದಾರೆಯೇ?',
    heroSubtitle:
      'ನಿಮ್ಮ Google Maps ಲಿಂಕ್ ಪೇಸ್ಟ್ ಮಾಡಿ ಅಥವಾ ಅಂಗಡಿಯ ಹೆಸರು + ಪ್ರದೇಶ ಟೈಪ್ ಮಾಡಿ. ಏನು ಕೊರತೆ ಇದೆ ಮತ್ತು ಹೇಗೆ ಸರಿಪಡಿಸುವುದು ಎಂದು ಸುಲಭವಾಗಿ ತಿಳಿಸುತ್ತೇವೆ.',
    inputLabel: 'Google Maps ಲಿಂಕ್ ಅಥವಾ ಅಂಗಡಿ ಹೆಸರು + ಪ್ರದೇಶ',
    inputPlaceholder:
      'ಉದಾ. https://maps.app.goo.gl/... ಅಥವಾ ಚಾಯ್ ಕಾರ್ನರ್ ಇಂದಿರಾನಗರ ಬೆಂಗಳೂರು',
    clear: 'ಅಳಿಸಿ',
    checkButton: 'ಅಂಗಡಿ ಪರಿಶೀಲಿಸಿ',
    checking: 'ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
    howToTitle: 'ಪರಿಶೀಲಿಸಲು ಎರಡು ಸುಲಭ ಮಾರ್ಗಗಳು:',
    howToStep1: 'Google Maps ನಿಂದ Share ಲಿಂಕ್ ಕಾಪಿ ಮಾಡಿ ಮೇಲೆ ಹಾಕಿ, ಅಥವಾ',
    howToStep2: 'ನೇರವಾಗಿ ಅಂಗಡಿ ಹೆಸರು + ಪ್ರದೇಶ ಟೈಪ್ ಮಾಡಿ.',
    samplesTitle: 'ಮೊದಲು ಮಾದರಿ ವರದಿಯನ್ನು ನೋಡಿ',
    samplesSubtitle: 'ಕೆಳಗಿನ ಯಾವುದಾದರೂ ಉದಾಹರಣೆಯನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ:',
    demoBannerTitle: 'ಮಾದರಿ ಮುನ್ನೋಟ',
    demoBannerBody:
      'ಇದು ಉಚಿತ ಡೆಮೊ ಡೇಟಾ. ನಿಜವಾದ ಅಂಗಡಿ ಡೇಟಾಗಾಗಿ .env.local ನಲ್ಲಿ GOOGLE_PLACES_API_KEY ಸೇರಿಸಿ.',
    outOf100: '100 ಕ್ಕೆ',
    reviewsWord: 'ರಿವ್ಯೂಗಳು',
    photosWord: 'ಫೋಟೋಗಳು',
    listen: 'ಕೇಳಿ',
    stopVoice: 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ',
    shareWhatsApp: 'WhatsApp ನಲ್ಲಿ ಕಳುಹಿಸಿ',
    savePdf: 'PDF ಉಳಿಸಿ',
    checkAnother: 'ಮತ್ತೊಂದು ಅಂಗಡಿ',
    openOnMaps: 'Google Maps ನಲ್ಲಿ ತೆರೆಯಿರಿ',
    stepsTitle: 'ಅಂಗಡಿ ಸುಧಾರಿಸಲು ಸುಲಭ ಹಂತಗಳು',
    stepsSubtitle: 'ಹಂತ 1 ರಿಂದ ಪ್ರಾರಂಭಿಸಿ. ಇವು ಬೇಗನೆ ಸಹಾಯ ಮಾಡುವ ಬದಲಾವಣೆಗಳು.',
    whyHelps: 'ಇದರಿಂದ ಏನು ಲಾಭ:',
    markDone: 'ಮುಗಿಯಿತು',
    doneLabel: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
    doneCount: (done, total) => `${total} ರಲ್ಲಿ ${done} ಮುಗಿದಿದೆ`,
    scoreBreakdownTitle: 'ನಿಮ್ಮ ಸ್ಕೋರ್ ಹೇಗೆ ಲೆಕ್ಕಹಾಕಲಾಗಿದೆ',
    scoreBreakdownSubtitle: 'ವಿವರಗಳನ್ನು ನೋಡಲು ಯಾವುದೇ ಸಾಲನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.',
    nearbyTitle: 'ನಿಮ್ಮ ಹತ್ತಿರದ ಅಂಗಡಿಗಳು',
    nearbyEmpty: 'ಹೋಲಿಸಲು ಹತ್ತಿರದಲ್ಲಿ ಸಾಕಷ್ಟು ಅಂಗಡಿಗಳು ಸಿಗಲಿಲ್ಲ.',
    starRatingLabel: 'ಸ್ಟಾರ್ ರೇಟಿಂಗ್',
    customerReviewsLabel: 'ಗ್ರಾಹಕರ ರಿವ್ಯೂಗಳು',
    nearbyAvg: 'ಹತ್ತಿರದ ಸರಾಸರಿ:',
    nearbyListingsPrefix: 'ಹತ್ತಿರದ ಅಂಗಡಿಗಳು',
    qrTitle: 'ಕೌಂಟರ್‌ಗಾಗಿ ಉಚಿತ ರಿವ್ಯೂ ಪೋಸ್ಟರ್',
    qrSubtitle:
      'ಇದನ್ನು ಪ್ರಿಂಟ್ ಮಾಡಿ ಬಿಲ್ಲಿಂಗ್ ಕೌಂಟರ್ ಬಳಿ ಇಟ್ಟರೆ ಗ್ರಾಹಕರು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ Google ರಿವ್ಯೂ ನೀಡುತ್ತಾರೆ.',
    qrPrintBtn: 'ರಿವ್ಯೂ ಪೋಸ್ಟರ್ ಪ್ರಿಂಟ್ ಮಾಡಿ',
    qrScanHint: 'Google Maps ನಲ್ಲಿ ರಿವ್ಯೂ ಬರೆಯಲು ಕ್ಯಾಮರಾದಿಂದ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ',
    qrDemoNote:
      'ಇದು ಡೆಮೊ ಲಿಂಕ್. ಲೈವ್ Google Places ಕೀ ಇದ್ದಾಗ ಇದು ನೇರವಾಗಿ ನಿಮ್ಮ ಅಂಗಡಿಯ ರಿವ್ಯೂ ಪೆಟ್ಟಿಗೆಯನ್ನು ತೆರೆಯುತ್ತದೆ.',
    replyTitle: 'ಸಿದ್ಧವಿರುವ ರಿವ್ಯೂ ಉತ್ತರಗಳು',
    replySubtitle: 'Google Maps ನಲ್ಲಿ ಗ್ರಾಹಕರಿಗೆ ಉತ್ತರಿಸಲು ಕಾಪಿ ಮಾಡಿ.',
    replyPositiveLabel: '4★ ಅಥವಾ 5★ ಸಂತೋಷದ ಗ್ರಾಹಕರಿಗಾಗಿ',
    replyPositiveText:
      'ನಮ್ಮ ಅಂಗಡಿಗೆ ಭೇಟಿ ನೀಡಿದಕ್ಕೆ ಮತ್ತು ಉತ್ತಮ ರಿವ್ಯೂ ನೀಡಿದಕ್ಕೆ ತುಂಬಾ ಧನ್ಯವಾದಗಳು! ಮತ್ತೆ ನಿಮಗೆ ಸೇವೆ ಸಲ್ಲಿಸಲು ಸಂತೋಷವಾಗುತ್ತದೆ.',
    replyNegativeLabel: 'ಕಡಿಮೆ ರೇಟಿಂಗ್ ಅಥವಾ ದೂರಿಗಾಗಿ',
    replyNegativeText:
      'ನಿಮ್ಮ ಅನುಭವವನ್ನು ತಿಳಿಸಿದಕ್ಕೆ ಧನ್ಯವಾದಗಳು. ಉಂಟಾದ ಅನಾನುಕೂಲಕ್ಕೆ ಕ್ಷಮೆಯಾಚಿಸುತ್ತೇವೆ, ತಕ್ಷಣ ಸರಿಪಡಿಸುತ್ತೇವೆ. ದಯವಿಟ್ಟು ನಮಗೆ ಕರೆ ಮಾಡಿ.',
    copyBtn: 'ಕಾಪಿ ಮಾಡಿ',
    copiedBtn: 'ಕಾಪಿ ಆಯಿತು!',
    descTitle: 'ಅಂಗಡಿಗಾಗಿ ಸಿದ್ಧ ವಿವರಣೆ (Description)',
    descSubtitle:
      'ಇದನ್ನು ಕಾಪಿ ಮಾಡಿ Google Maps ನ "Edit profile -> Description" ನಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ.',
    descShuffle: 'ಬೇರೆ ಪದಗಳನ್ನು ನೋಡಿ',
    descCopy: 'ವಿವರಣೆ ಕಾಪಿ ಮಾಡಿ',
    photoListTitle: 'ಇಂದು ತೆಗೆಯಬೇಕಾದ 4 ಫೋಟೋಗಳು',
    photoListSubtitle:
      'ಹಗಲಿನ ಬೆಳಕಿನಲ್ಲಿ ಈ 4 ಸ್ಪಷ್ಟ ಫೋಟೋಗಳನ್ನು ತೆಗೆದು Google Maps ನಲ್ಲಿ ಹಾಕಿ:',
    aboutTitle: 'ಈ ತಪಾಸಣೆಯ ಬಗ್ಗೆ',
    verdicts: {
      good: 'ನಿಮ್ಮ ಪಟ್ಟಿ ಚೆನ್ನಾಗಿದೆ!',
      okay: 'ಪರವಾಗಿಲ್ಲ, ಇನ್ನೂ ಕೆಲವು ವಿವರಗಳನ್ನು ಸೇರಿಸಬೇಕು.',
      needs_work: 'ಸರಿಪಡಿಸುವುದು ಅಗತ್ಯ — ಗ್ರಾಹಕರು ತಪ್ಪಿಸಿಕೊಳ್ಳಬಹುದು.',
    },
    effort: { low: 'ಸುಲಭ (2 ನಿಮಿಷ)', medium: '10 ನಿಮಿಷದ ಕೆಲಸ', high: 'ಸ್ವಲ್ಪ ಸಮಯ ಬೇಕು' },
    impact: { high: 'ತುಂಬಾ ಸಹಾಯಕ', medium: 'ಸಹಾಯಕ', low: 'ಒಳ್ಳೆಯದು' },
    sections: {
      profile: 'ಅಂಗಡಿಯ ಮೂಲ ವಿವರಗಳು',
      photos: 'ಅಂಗಡಿ ಫೋಟೋಗಳು',
      reviews: 'ರೇಟಿಂಗ್ ಮತ್ತು ರಿವ್ಯೂಗಳು',
      competitiveness: 'ಹತ್ತಿರದ ಅಂಗಡಿಗಳೊಂದಿಗೆ ಹೋಲಿಕೆ',
    },
  },
};

type LocalizedActionText = { title: string; whatToDo: string; whyItMatters: string };

const ACTION_TRANSLATIONS: Partial<Record<Lang, Record<string, LocalizedActionText>>> = {
  hi: {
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
      title: 'धुंधली या अंधेरी फ़ोटो हटाकर दिन की साफ़ फ़ोटो डालें',
      whatToDo:
        'फ़ोन कैमरे से दिन में सीधी, साफ़ फ़ोटो लें (WhatsApp से आई धुंधली फ़ोटो या स्क्रीनशॉट न डालें)।',
      whyItMatters: 'साफ़ फ़ोटो से गूगल मैप्स पर पहली नज़र में अच्छा असर पड़ता है।',
    },
    act_get_reviews: {
      title: 'हर हफ़्ते खुश ग्राहकों से गूगल रिव्यू माँगें',
      whatToDo:
        'नीचे दिया रिव्यू QR पोस्टर काउंटर पर लगाएँ या WhatsApp पर लिंक भेजकर ग्राहकों से रिव्यू देने को कहें।',
      whyItMatters:
        'नए और ज़्यादा रिव्यू होने से ग्राहक आसपास की दुकानों की जगह आपको चुनते हैं।',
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
  mr: {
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
      title: 'अंधुक फोटो काढून दिवसाचे स्पष्ट फोटो टाका',
      whatToDo: 'दिवसा फोन कॅमेऱ्याने थेट स्पष्ट फोटो काढा (WhatsApp चे धुसर फोटो टाळा).',
      whyItMatters: 'स्पष्ट फोटोंमुळे दुकानाची पहिली छाप चांगली पडते.',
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
  ta: {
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
      title: 'மங்கலான புகைப்படங்களை நீக்கி தெளிவான படங்கள் சேர்க்கவும்',
      whatToDo: 'பகலில் போன் கேமராவில் நேராகப் படம் எடுக்கவும்.',
      whyItMatters: 'தெளிவான படங்கள் முதல் பார்வையிலேயே நல்ல எண்ணத்தைத் தரும்.',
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
  te: {
    act_hours: {
      title: 'షాపు తెరిచే మరియు మూసే సమయాలను జోడించండి',
      whatToDo: 'Google Maps -> "Edit profile" -> "Hours" లో ప్రతి రోజు సమయాలను నమోదు చేయండి.',
      whyItMatters: 'సమయం లేకపోతే షాపు మూసి ఉందేమోనని కస్టమర్లు రాకపోవచ్చు.',
    },
    act_phone: {
      title: 'పనిచేసే ఫోన్ లేదా WhatsApp నంబర్ జోడించండి',
      whatToDo: 'Google Business Profile లో "Contact" కింద మీ మొబైల్ నంబర్ వేయండి.',
      whyItMatters: 'చాలా మంది వచ్చే ముందు వస్తువులు లేదా దారి తెలుసుకోవడానికి కాల్ చేస్తారు.',
    },
    act_photos: {
      title: 'కనీసం 6–8 స్పష్టమైన ఫోటోలు అప్‌లోడ్ చేయండి',
      whatToDo: 'పగటి వెలుతురులో షాపు బోర్డు, లోపలి భాగం మరియు వస్తువుల ఫోటోలు పెట్టండి.',
      whyItMatters: 'మంచి ఫోటోలు ఉంటే కస్టమర్లకు నమ్మకం పెరుగుతుంది.',
    },
    act_photo_quality: {
      title: 'మసక ఫోటోలను తీసేసి పగటి ఫోటోలు పెట్టండి',
      whatToDo: 'పగటిపూట ఫోన్ కెమెరాతో స్పష్టమైన ఫోటోలు తీయండి.',
      whyItMatters: 'స్పష్టమైన ఫోటోలు మొదటి చూపులోనే మంచి అభిప్రాయాన్ని ఇస్తాయి.',
    },
    act_get_reviews: {
      title: 'ప్రతి వారం సంతోషంగా ఉన్న కస్టమర్లను Google రివ్యూ అడగండి',
      whatToDo: 'క్రింది రివ్యూ QR పోస్టర్‌ను కౌంటర్ వద్ద పెట్టండి లేదా WhatsApp లో పంపండి.',
      whyItMatters: 'కొత్త మరియు ఎక్కువ రివ్యూలు ఉంటే కస్టమర్లు మీ షాపును ఎంచుకుంటారు.',
    },
    act_fix_rating: {
      title: 'తక్కువ రేటింగ్ రివ్యూలను చదివి లోపాలను సరిచేయండి',
      whatToDo: '1 లేదా 2 స్టార్ రివ్యూలలోని ఫిర్యాదులను (ఆలస్యం, శుభ్రత, తప్పు పిన్) సరిచేయండి.',
      whyItMatters: '3.8★ కంటే తక్కువ ఉంటే చాలా మంది పక్క షాపుకు వెళ్తారు.',
    },
    act_website: {
      title: 'వెబ్‌సైట్, Instagram లేదా WhatsApp లింక్ జోడించండి',
      whatToDo: 'Website విభాగంలో మీ సైట్ లేదా wa.me/91... లింక్ పెట్టండి.',
      whyItMatters: 'కస్టమర్లు ఒక్క ట్యాప్‌తో మీతో మాట్లాడగలరు.',
    },
    act_category: {
      title: 'మీ షాపుకు సరిపోయే సరైన కేటగిరీని ఎంచుకోండి',
      whatToDo: '"Edit profile" -> "Business category" లో సరైన పేరును ఎంచుకోండి.',
      whyItMatters: 'సరైన కేటగిరీ ఉంటే Google సరైన కస్టమర్లకు మీ షాపును చూపిస్తుంది.',
    },
    act_reply_reviews: {
      title: 'కస్టమర్ల తాజా రివ్యూలకు సమాధానం ఇవ్వండి',
      whatToDo: 'Google Maps -> "Reviews" లో మంచి రివ్యూలకు ధన్యవాదాలు చెప్పండి.',
      whyItMatters: 'యజమాని స్పందిస్తే కొత్త కస్టమర్లకు నమ్మకం కలుగుతుంది.',
    },
    act_verify_pin: {
      title: 'మ్యాప్‌లో మీ షాపు పిన్ లొకేషన్ సరిగ్గా ఉందో చూడండి',
      whatToDo: '1 కి.మీ దూరం నుండి Directions పెట్టి సరిగ్గా మీ గేటు దగ్గరకు వస్తుందో చూడండి.',
      whyItMatters: 'సరైన పిన్ ఉంటే కస్టమర్లు దారి తప్పకుండా వస్తారు.',
    },
    act_fresh_photos: {
      title: 'ప్రతి నెల 1–2 కొత్త ఫోటోలు పెట్టండి',
      whatToDo: 'కొత్త సరుకు లేదా శుభ్రమైన షాపు ఫోటోలను అప్పుడప్పుడు వేయండి.',
      whyItMatters: 'షాపు చురుకుగా నడుస్తోందని కొత్త ఫోటోలు చూపిస్తాయి.',
    },
    act_description_services: {
      title: 'Google Maps యాప్‌లో షాపు గురించి చిన్న వివరణ వేయండి',
      whatToDo: 'క్రింది సిద్ధమైన వివరణను కాపీ చేసి మీ ప్రొఫైల్‌లో పేస్ట్ చేయండి.',
      whyItMatters: 'మీ వద్ద ఏమి దొరుకుతాయో కొత్తవారికి వెంటనే అర్థమవుతుంది.',
    },
    act_holiday_hours: {
      title: 'పండుగ మరియు సెలవు రోజుల సమయాలను అప్‌డేట్ చేయండి',
      whatToDo: 'పండుగల ముందు Google Business Profile లో ప్రత్యేక సమయాలు పెట్టండి.',
      whyItMatters: 'మూసి ఉన్న షాపు వద్దకు వచ్చి కస్టమర్లు నిరాశ చెందరు.',
    },
  },
  kn: {
    act_hours: {
      title: 'ಅಂಗಡಿ ತೆರೆಯುವ ಮತ್ತು ಮುಚ್ಚುವ ಸಮಯ ಸೇರಿಸಿ',
      whatToDo: 'Google Maps -> "Edit profile" -> "Hours" ನಲ್ಲಿ ಪ್ರತಿದಿನದ ಸಮಯವನ್ನು ನಮೂದಿಸಿ.',
      whyItMatters: 'ಸಮಯವಿಲ್ಲದಿದ್ದರೆ ಅಂಗಡಿ ಮುಚ್ಚಿರಬಹುದೆಂದು ಗ್ರಾಹಕರು ಬರದಿರಬಹುದು.',
    },
    act_phone: {
      title: 'ಚಾಲನೆಯಲ್ಲಿರುವ ಫೋನ್ ಅಥವಾ WhatsApp ಸಂಖ್ಯೆ ಸೇರಿಸಿ',
      whatToDo: 'Google Business Profile ನ "Contact" ವಿಭಾಗದಲ್ಲಿ ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಹಾಕಿ.',
      whyItMatters: 'ಬರುವ ಮೊದಲು ಸಾಮಾನು ಅಥವಾ ದಾರಿ ಕೇಳಲು ಹಲವರು ಕರೆ ಮಾಡುತ್ತಾರೆ.',
    },
    act_photos: {
      title: 'ಕನಿಷ್ಠ 6–8 ಸ್ಪಷ್ಟ ಫೋಟೋಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
      whatToDo: 'ಹಗಲಿನಲ್ಲಿ ಅಂಗಡಿಯ ಬೋರ್ಡ್, ಒಳಭಾಗ ಮತ್ತು ಸಾಮಾನುಗಳ ಸ್ಪಷ್ಟ ಫೋಟೋ ಹಾಕಿ.',
      whyItMatters: 'ಉತ್ತಮ ಫೋಟೋಗಳು ಗ್ರಾಹಕರ ನಂಬಿಕೆಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತವೆ.',
    },
    act_photo_quality: {
      title: 'ಮಸುಕಾದ ಫೋಟೋ ತೆಗೆದು ಹಗಲಿನ ಸ್ಪಷ್ಟ ಫೋಟೋ ಹಾಕಿ',
      whatToDo: 'ಹಗಲಿನಲ್ಲಿ ಫೋನ್ ಕ್ಯಾಮರಾದಿಂದ ನೇರವಾಗಿ ಸ್ಪಷ್ಟ ಫೋಟೋ ತೆಗೆಯಿರಿ.',
      whyItMatters: 'ಸ್ಪಷ್ಟ ಫೋಟೋಗಳು ಮೊದಲ ನೋಟದಲ್ಲೇ ಒಳ್ಳೆಯ ಭಾವನೆ ಮೂಡಿಸುತ್ತವೆ.',
    },
    act_get_reviews: {
      title: 'ಪ್ರತಿ ವಾರ ಸಂತೋಷದ ಗ್ರಾಹಕರಿಂದ Google ರಿವ್ಯೂ ಕೇಳಿ',
      whatToDo: 'ಕೆಳಗಿನ ರಿವ್ಯೂ QR ಪೋಸ್ಟರ್ ಅನ್ನು ಕೌಂಟರ್‌ನಲ್ಲಿ ಇಡಿ ಅಥವಾ WhatsApp ನಲ್ಲಿ ಕಳುಹಿಸಿ.',
      whyItMatters: 'ಹೊಸ ಮತ್ತು ಹೆಚ್ಚು ರಿವ್ಯೂಗಳಿದ್ದರೆ ಗ್ರಾಹಕರು ನಿಮ್ಮನ್ನು ಆಯ್ಕೆ ಮಾಡುತ್ತಾರೆ.',
    },
    act_fix_rating: {
      title: 'ಕಡಿಮೆ ರೇಟಿಂಗ್ ರಿವ್ಯೂಗಳನ್ನು ಓದಿ ದೂರುಗಳನ್ನು ಸರಿಪಡಿಸಿ',
      whatToDo: '1 ಅಥವಾ 2 ಸ್ಟಾರ್ ರಿವ್ಯೂಗಳಲ್ಲಿರುವ ಸಮಸ್ಯೆಗಳನ್ನು (ವಿಳಂಬ, ಸ್ವಚ್ಛತೆ, ತಪ್ಪು ಪಿನ್) ಸರಿಪಡಿಸಿ.',
      whyItMatters: '3.8★ ಗಿಂತ ಕಡಿಮೆ ಇದ್ದರೆ ಹಲವರು ಪಕ್ಕದ ಅಂಗಡಿಗೆ ಹೋಗುತ್ತಾರೆ.',
    },
    act_website: {
      title: 'ವೆಬ್‌ಸೈಟ್, Instagram ಅಥವಾ WhatsApp ಲಿಂಕ್ ಸೇರಿಸಿ',
      whatToDo: 'Website ವಿಭಾಗದಲ್ಲಿ ನಿಮ್ಮ ಸೈಟ್ ಅಥವಾ wa.me/91... ಲಿಂಕ್ ಹಾಕಿ.',
      whyItMatters: 'ಗ್ರಾಹಕರು ಒಂದೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು.',
    },
    act_category: {
      title: 'ಅಂಗಡಿಗೆ ಸರಿಯಾದ ಮುಖ್ಯ ವಿಭಾಗ (Category) ಆಯ್ಕೆಮಾಡಿ',
      whatToDo: '"Edit profile" -> "Business category" ನಲ್ಲಿ ನಿಖರವಾದ ವರ್ಗವನ್ನು ಆರಿಸಿ.',
      whyItMatters: 'ಸರಿಯಾದ ವಿಭಾಗವಿದ್ದರೆ Google ಸರಿಯಾದ ಗ್ರಾಹಕರಿಗೆ ಅಂಗಡಿಯನ್ನು ತೋರಿಸುತ್ತದೆ.',
    },
    act_reply_reviews: {
      title: 'ಗ್ರಾಹಕರ ಇತ್ತೀಚಿನ ರಿವ್ಯೂಗಳಿಗೆ ಉತ್ತರಿಸಿ',
      whatToDo: 'Google Maps -> "Reviews" ನಲ್ಲಿ ಒಳ್ಳೆಯ ರಿವ್ಯೂಗೆ ಧನ್ಯವಾದ ಹೇಳಿ.',
      whyItMatters: 'ಮಾಲೀಕರ ಉತ್ತರ ನೋಡಿದರೆ ಹೊಸ ಗ್ರಾಹಕರಿಗೆ ನಂಬಿಕೆ ಬರುತ್ತದೆ.',
    },
    act_verify_pin: {
      title: 'ಮ್ಯಾಪ್‌ನಲ್ಲಿ ಅಂಗಡಿಯ ಪಿನ್ ಸ್ಥಳ ಸರಿಯಾಗಿದೆಯೇ ಪರಿಶೀಲಿಸಿ',
      whatToDo: '1 ಕಿ.ಮೀ ದೂರದಿಂದ Directions ಹಾಕಿ ಸರಿಯಾಗಿ ನಿಮ್ಮ ಬಾಗಿಲಿಗೆ ಬರುತ್ತದೆಯೇ ನೋಡಿ.',
      whyItMatters: 'ಸರಿಯಾದ ಪಿನ್ ಇದ್ದರೆ ಗ್ರಾಹಕರು ದಾರಿ ತಪ್ಪುವುದಿಲ್ಲ.',
    },
    act_fresh_photos: {
      title: 'ಪ್ರತಿ ತಿಂಗಳು 1–2 ಹೊಸ ಫೋಟೋಗಳನ್ನು ಸೇರಿಸಿ',
      whatToDo: 'ಹೊಸ ಸಾಮಾನು ಅಥವಾ ಸ್ವಚ್ಛ ಅಂಗಡಿಯ ತಾಜಾ ಫೋಟೋಗಳನ್ನು ಹಾಕುತ್ತಿರಿ.',
      whyItMatters: 'ಅಂಗಡಿ ಸಕ್ರಿಯವಾಗಿದೆ ಎಂದು ಹೊಸ ಫೋಟೋಗಳು ತೋರಿಸುತ್ತವೆ.',
    },
    act_description_services: {
      title: 'Google Maps ಆ್ಯಪ್‌ನಲ್ಲಿ ಅಂಗಡಿಯ ಚಿಕ್ಕ ವಿವರಣೆ ಸೇರಿಸಿ',
      whatToDo: 'ಕೆಳಗೆ ಸಿದ್ಧವಿರುವ ವಿವರಣೆಯನ್ನು ಕಾಪಿ ಮಾಡಿ ಪ್ರೊಫೈಲ್‌ನಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ.',
      whyItMatters: 'ನಿಮ್ಮಲ್ಲಿ ಏನು ಸಿಗುತ್ತದೆ ಎಂದು ಹೊಸಬರಿಗೆ ತಕ್ಷಣ ತಿಳಿಯುತ್ತದೆ.',
    },
    act_holiday_hours: {
      title: 'ಹಬ್ಬ ಮತ್ತು ರಜಾದಿನಗಳ ಸಮಯವನ್ನು ನವೀಕರಿಸಿ',
      whatToDo: 'ಪ್ರಮುಖ ಹಬ್ಬಗಳ ಮೊದಲು Google Profile ನಲ್ಲಿ ವಿಶೇಷ ಸಮಯ ನಮೂದಿಸಿ.',
      whyItMatters: 'ಮುಚ್ಚಿದ ಅಂಗಡಿಗೆ ಬಂದು ಗ್ರಾಹಕರು ನಿರಾಶರಾಗುವುದನ್ನು ತಪ್ಪಿಸಬಹುದು.',
    },
  },
};

export function localizeAction(action: ActionItem, lang: Lang): ActionItem {
  if (lang === 'en') return action;
  const translated = ACTION_TRANSLATIONS[lang]?.[action.id];
  if (!translated) return action;
  return {
    ...action,
    title: translated.title,
    whatToDo: translated.whatToDo,
    whyItMatters: translated.whyItMatters,
  };
}
