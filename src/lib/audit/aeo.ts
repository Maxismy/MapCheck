import { extractFriendlyArea } from '@/lib/content/description-generator';
import type { Lang } from '@/lib/content/i18n-types';
import type {
  CheckStatus,
  ListingCategoryBucket,
  VisibilityReport,
} from '@/types';

export type AeoSignalId = 'entity' | 'area' | 'hours' | 'contact' | 'proof';

export interface AeoSignalCheck {
  id: AeoSignalId;
  passed: boolean;
}

export interface AeoSignalsResult {
  score: number;
  checks: AeoSignalCheck[];
  promptExample: string;
}

export interface AeoFaqItem {
  q: string;
  a: string;
}

function getCheckStatusMap(report: VisibilityReport): Map<string, CheckStatus> {
  const map = new Map<string, CheckStatus>();
  for (const section of report.sections) {
    for (const check of section.checks) {
      map.set(check.id, check.status);
    }
  }
  return map;
}

/**
 * Evaluates deterministic Answer Engine Optimization (AEO) signals from public listing fields.
 * Zero AI keys required: ChatGPT Search, Perplexity, and Google AI Overviews rely on
 * clean entity identity, verified area, hours, direct contact/website links, and review proof.
 */
export function computeAeoSignals(
  report: VisibilityReport,
  lang: Lang = 'en',
): AeoSignalsResult {
  const checksMap = getCheckStatusMap(report);
  const entity =
    !report.isPermanentlyClosed &&
    checksMap.get('profile_name_clean') === 'pass' &&
    checksMap.get('profile_category') === 'pass';

  const area = Boolean(
    report.listing.formattedAddress &&
      !report.listing.formattedAddress.startsWith('Simulated preview') &&
      report.listing.formattedAddress.trim().length > 3,
  );

  const hours = checksMap.get('profile_hours') === 'pass';
  const contact =
    checksMap.get('profile_phone') === 'pass' ||
    checksMap.get('profile_website') === 'pass';

  const reviewCount = report.listing.userRatingCount ?? 0;
  const rating = report.listing.rating ?? 0;
  const hasRichReviewProof =
    (report.reviewThemes?.length ?? 0) > 0 ||
    (report.reviewHighlights?.length ?? 0) > 0;
  const proof = reviewCount >= 5 && rating >= 4.0 && hasRichReviewProof;

  const checks: AeoSignalCheck[] = [
    { id: 'entity', passed: entity },
    { id: 'area', passed: area },
    { id: 'hours', passed: hours },
    { id: 'contact', passed: contact },
    { id: 'proof', passed: proof },
  ];

  const passedCount = checks.filter((c) => c.passed).length;
  const score = Math.round((passedCount / checks.length) * 100);

  const friendlyArea = extractFriendlyArea(report.listing.formattedAddress, lang);
  const category = report.listing.categoryLabel || 'shop';
  const promptExample = `"Best ${category} near ${friendlyArea} open now"`;

  return {
    score,
    checks,
    promptExample,
  };
}

interface BuildAeoFaqsInput {
  shopName: string;
  categoryLabel: string;
  bucket: ListingCategoryBucket;
  area: string;
  phone?: string;
  hoursText?: string;
  lang: Lang;
}

/**
 * Generates 5 natural-language customer Q&As tuned for Google Business Profile Q&A
 * and AI answer engines in all 7 supported languages, with zero LLM calls.
 */
export function buildShopAeoFaqs(input: BuildAeoFaqsInput): AeoFaqItem[] {
  const name = input.shopName.trim() || 'Our Shop';
  const category = input.categoryLabel.trim() || 'Local business';
  const area = input.area.trim() || 'your area';
  const hours = input.hoursText?.trim();
  const phone = input.phone?.trim();

  switch (input.lang) {
    case 'hinglish':
      return [
        {
          q: `${name} (${area}) kis time open aur close hota hai?`,
          a: hours
            ? `${name} ${hours} tak open rehta hai. Festivals ya holiday timings ke liye visit karne se pehle Google Maps profile check kar lein.`
            : `${name} regular daily timings par open rehta hai — visit karne se pehle Google Maps par latest hours check kar lein.`,
        },
        {
          q: `${name} kis cheez ke liye jaana jaata hai?`,
          a: `${name} ${area} mein ek trusted ${category} hai jo clear pricing, clean service aur easy access ke liye popular hai.`,
        },
        {
          q: `Kya ${name} mein UPI / digital payment aur phone order milta hai?`,
          a: phone
            ? `Haan, aap ${phone} par call ya WhatsApp karke stock, price ya UPI payment options confirm kar sakte hain.`
            : `Visit ke time UPI, cash aur nearby phone inquiry suvidha uplabdh rehti hai — Google Maps par contact number zaroor dekhein.`,
        },
        {
          q: `${area} mein ${name} tak pahunchna kaise easy hai?`,
          a: `${name} Google Maps par "${name} ${area}" search karke direct pin directions se mil jata hai.`,
        },
        {
          q: `Customers ${name} par rating ya feedback kaise de sakte hain?`,
          a: `Visit ke baad Google Maps par ${name} kholkar "Reviews" par tap karein — aapka honest feedback local customers ki madad karta hai.`,
        },
      ];
    case 'hi':
      return [
        {
          q: `${name} (${area}) कितने बजे खुलता और बंद होता है?`,
          a: hours
            ? `${name} ${hours} तक खुला रहता है। त्योहार या छुट्टी के दिन आने से पहले कृपया Google Maps पर समय देख लें।`
            : `${name} नियमित दैनिक समय पर खुला रहता है — आने से पहले Google Maps पर ताज़ा समय देख लें।`,
        },
        {
          q: `${name} किस सेवा या सामान के लिए जाना जाता है?`,
          a: `${name} ${area} में एक भरोसेमंद ${category} है, जहाँ ग्राहक साफ़ जानकारी, उचित दाम और अच्छी सेवा के लिए आते हैं।`,
        },
        {
          q: `क्या ${name} में UPI भुगतान या फ़ोन पर जानकारी उपलब्ध है?`,
          a: phone
            ? `हाँ, आप सामान, दाम या UPI भुगतान की जानकारी के लिए ${phone} पर कॉल या WhatsApp कर सकते हैं।`
            : `दुकान पर UPI और नकद दोनों विकल्प आम तौर पर उपलब्ध रहते हैं — संपर्क के लिए Google Maps प्रोफ़ाइल देखें।`,
        },
        {
          q: `${area} में ${name} तक आसानी से कैसे पहुँचें?`,
          a: `Google Maps में "${name} ${area}" खोजें और सीधे दुकान के पिन पर नेविगेशन शुरू करें।`,
        },
        {
          q: `ग्राहक ${name} के लिए Google समीक्षा कैसे लिख सकते हैं?`,
          a: `Google Maps पर ${name} खोलें और "Reviews" चुनें — आपका एक अनुभव आस-पास के ग्राहकों की बड़ी मदद करता है।`,
        },
      ];
    case 'mr':
      return [
        {
          q: `${name} (${area}) किती वाजता सुरू आणि बंद होते?`,
          a: hours
            ? `${name} ${hours} या वेळेत सुरू असते. सुट्टीच्या दिवशी येण्यापूर्वी Google Maps वर वेळ तपासा.`
            : `${name} नियमित वेळेत सुरू असते — येण्यापूर्वी Google Maps वर अद्ययावत वेळ तपासा.`,
        },
        {
          q: `${name} कशासाठी ओळखले जाते?`,
          a: `${name} हे ${area} मधील विश्वासार्ह ${category} असून दर्जेदार सेवा व योग्य दरासाठी प्रसिद्ध आहे.`,
        },
        {
          q: `${name} येथे UPI पेमेंट किंवा फोनवर चौकशी करता येते का?`,
          a: phone
            ? `होय, दर, उपलब्धता किंवा UPI पेमेंटसाठी ${phone} वर कॉल किंवा WhatsApp करा.`
            : `येथे UPI आणि रोख दोन्ही पर्याय उपलब्ध असतात — संपर्कासाठी Google Maps वर नंबर पहा.`,
        },
        {
          q: `${area} मध्ये ${name} येथे कसे पोहोचावे?`,
          a: `Google Maps वर "${name} ${area}" शोधून थेट पिन लोकेशनचा मार्ग निवडा.`,
        },
        {
          q: `ग्राहक ${name} साठी Google रिव्ह्यू कसा देऊ शकतात?`,
          a: `Google Maps वर ${name} उघडून "Reviews" वर टॅप करा — तुमचा अभिप्राय स्थानिक ग्राहकांना मदत करतो.`,
        },
      ];
    case 'ta':
      return [
        {
          q: `${name} (${area}) எத்தனை மணிக்கு திறந்து மூடப்படும்?`,
          a: hours
            ? `${name} ${hours} நேரத்தில் திறந்திருக்கும். விடுமுறை நாட்களில் வருவதற்கு முன் Google Maps-ல் நேரத்தைச் சரிபார்க்கவும்.`
            : `${name} வழக்கமான நேரங்களில் திறந்திருக்கும் — வருவதற்கு முன் Google Maps-ல் நேரத்தைச் சரிபார்க்கவும்.`,
        },
        {
          q: `${name} எதற்காக பிரபலமானது?`,
          a: `${name} ${area} பகுதியில் நம்பகமான ${category} ஆகும்; தரமான சேவை மற்றும் தெளிவான விலைக்காக வாடிக்கையாளர்கள் வருகிறார்கள்.`,
        },
        {
          q: `${name}-ல் UPI கட்டணம் அல்லது தொலைபேசி விசாரணை உள்ளதா?`,
          a: phone
            ? `ஆம், பொருள் மற்றும் விலை விவரங்களுக்கு ${phone} எண்ணில் அழைக்கலாம் அல்லது WhatsApp செய்யலாம்.`
            : `UPI மற்றும் ரொக்க கட்டணம் கிடைக்கும் — தொடர்புக்கு Google Maps சுயவிவரத்தைப் பார்க்கவும்.`,
        },
        {
          q: `${area} பகுதியில் ${name}-க்கு எளிதாக எப்படி வருவது?`,
          a: `Google Maps-ல் "${name} ${area}" எனத் தேடி நேரடி வழிகாட்டியைப் பயன்படுத்தவும்.`,
        },
        {
          q: `${name}-க்கு Google மதிப்பீடு (Review) வழங்குவது எப்படி?`,
          a: `Google Maps-ல் ${name} பக்கத்தைத் திறந்து "Reviews" பிரிவில் உங்கள் கருத்தைப் பதிவிடவும்.`,
        },
      ];
    case 'te':
      return [
        {
          q: `${name} (${area}) ఎన్ని గంటలకు తెరిచి మూసివేస్తారు?`,
          a: hours
            ? `${name} ${hours} సమయంలో తెరిచి ఉంటుంది. పండుగలు లేదా సెలవు రోజుల్లో వచ్చే ముందు Google Mapsలో సమయం చూడండి.`
            : `${name} ప్రతిరోజూ సాధారణ వేళల్లో తెరిచి ఉంటుంది — వచ్చే ముందు Google Mapsలో సమయాన్ని తనిఖీ చేయండి.`,
        },
        {
          q: `${name} దేనికి ప్రసిద్ధి?`,
          a: `${name} ${area} లో విశ్వసనీయమైన ${category}; నాణ్యమైన సేవ మరియు స్పష్టమైన ధరలకు ఇది పేరుగాంచింది.`,
        },
        {
          q: `${name} లో UPI చెల్లింపు లేదా ఫోన్ విచారణ అందుబాటులో ఉందా?`,
          a: phone
            ? `అవును, వివరాలు మరియు లభ్యత కోసం ${phone} కు కాల్ లేదా WhatsApp చేయవచ్చు.`
            : `UPI మరియు నగదు చెల్లింపులు అందుబాటులో ఉంటాయి — సంప్రదింపు కోసం Google Maps ప్రొఫైల్ చూడండి.`,
        },
        {
          q: `${area} లో ${name} కు సులభంగా ఎలా చేరుకోవాలి?`,
          a: `Google Maps లో "${name} ${area}" అని శోధించి నేరుగా పిన్ దిశలను అనుసరించండి.`,
        },
        {
          q: `${name} కు Google రివ్యూ ఎలా ఇవ్వాలి?`,
          a: `Google Maps లో ${name} తెరిచి "Reviews" పై ట్యాప్ చేసి మీ అనుభవాన్ని పంచుకోండి.`,
        },
      ];
    case 'kn':
      return [
        {
          q: `${name} (${area}) ಎಷ್ಟು ಗಂಟೆಗೆ ತೆರೆದಿರುತ್ತದೆ ಮತ್ತು ಮುಚ್ಚುತ್ತದೆ?`,
          a: hours
            ? `${name} ${hours} ಸಮಯದಲ್ಲಿ ತೆರೆದಿರುತ್ತದೆ. ರಜೆ ದಿನಗಳಲ್ಲಿ ಬರುವ ಮೊದಲು Google Maps ನಲ್ಲಿ ಸಮಯವನ್ನು ಪರಿಶೀಲಿಸಿ.`
            : `${name} ದೈನಂದಿನ ಸಮಯದಲ್ಲಿ ತೆರೆದಿರುತ್ತದೆ — ಬರುವ ಮೊದಲು Google Maps ನಲ್ಲಿ ಇತ್ತೀಚಿನ ಸಮಯವನ್ನು ನೋಡಿ.`,
        },
        {
          q: `${name} ಯಾವ ಸೇವೆ ಅಥವಾ ಉತ್ಪನ್ನಗಳಿಗೆ ಹೆಸರುವಾಸಿಯಾಗಿದೆ?`,
          a: `${name} ${area} ಪ್ರದೇಶದಲ್ಲಿ ನಂಬಿಕಸ್ಥ ${category} ಆಗಿದ್ದು, ಉತ್ತಮ ಗುಣಮಟ್ಟ ಮತ್ತು ನ್ಯಾಯಯುತ ಬೆಲೆಗೆ ಹೆಸರಾಗಿದೆ.`,
        },
        {
          q: `${name} ನಲ್ಲಿ UPI ಪಾವತಿ ಅಥವಾ ಫೋನ್ ವಿಚಾರಣೆ ಲಭ್ಯವಿದೆಯೇ?`,
          a: phone
            ? `ಹೌದು, ಬೆಲೆ ಮತ್ತು ಲಭ್ಯತೆಗಾಗಿ ${phone} ಗೆ ಕರೆ ಅಥವಾ WhatsApp ಮಾಡಬಹುದು.`
            : `UPI ಮತ್ತು ನಗದು ಪಾವತಿಗಳು ಲಭ್ಯವಿವೆ — ಸಂಪರ್ಕ ಸಂಖ್ಯೆಗಾಗಿ Google Maps ಪ್ರೊಫೈಲ್ ನೋಡಿ.`,
        },
        {
          q: `${area} ನಲ್ಲಿ ${name} ಗೆ ಸುಲಭವಾಗಿ ಹೇಗೆ ತಲುಪಬಹುದು?`,
          a: `Google Maps ನಲ್ಲಿ "${name} ${area}" ಎಂದು ಹುಡುಕಿ ನೇರ ದಿಕ್ಕುಗಳನ್ನು ಅನುಸರಿಸಿ.`,
        },
        {
          q: `ಗ್ರಾಹಕರು ${name} ಗೆ Google ವಿಮರ್ಶೆ (Review) ಹೇಗೆ ನೀಡಬಹುದು?`,
          a: `Google Maps ನಲ್ಲಿ ${name} ತೆರೆದು "Reviews" ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ ನಿಮ್ಮ ಅನುಭವ ಹಂಚಿಕೊಳ್ಳಿ.`,
        },
      ];
    case 'en':
    default: {
      const featureAnswer =
        input.bucket === 'eatery'
          ? `${name} is a local ${category} in ${area}, known for fresh preparation, clean seating or takeaway, and straightforward pricing.`
          : input.bucket === 'society'
            ? `${name} is a residential complex in ${area} with clear gate navigation and visitor access details on Google Maps.`
            : `${name} is a local ${category} in ${area} serving nearby customers with transparent pricing and personal assistance.`;
      return [
        {
          q: `What are the opening hours for ${name} in ${area}?`,
          a: hours
            ? `${name} is open ${hours}. Please check the verified Google Maps profile before visiting on public holidays.`
            : `${name} follows regular daily timings — check the Google Maps listing for live open hours before visiting.`,
        },
        {
          q: `What is ${name} known for in ${area}?`,
          a: featureAnswer,
        },
        {
          q: `Can I call ahead or pay via UPI at ${name}?`,
          a: phone
            ? `Yes — customers can call or WhatsApp ${phone} before visiting to confirm availability or ask about UPI payment options.`
            : `Digital UPI and standard payments are widely supported — check the Google Maps contact box for phone inquiries.`,
        },
        {
          q: `How do I get exact directions to ${name}?`,
          a: `Search "${name} ${area}" on Google Maps to follow pin-accurate walking or driving directions right to the entrance.`,
        },
        {
          q: `How can visitors share feedback about ${name}?`,
          a: `After visiting, open ${name} on Google Maps and tap "Reviews" to add a star rating and a photo of your experience.`,
        },
      ];
    }
  }
}

interface BuildJsonLdInput {
  shopName: string;
  categoryLabel: string;
  bucket: ListingCategoryBucket;
  area: string;
  phone?: string;
  hoursText?: string;
  websiteUrl?: string;
  faqs: AeoFaqItem[];
}

function getSchemaBusinessType(bucket: ListingCategoryBucket): string {
  switch (bucket) {
    case 'eatery':
      return 'FoodEstablishment';
    case 'shop':
      return 'Store';
    case 'society':
      return 'Residence';
    case 'other':
    default:
      return 'LocalBusiness';
  }
}

/**
 * Builds valid Schema.org JSON-LD (@graph of LocalBusiness + FAQPage) ready to paste
 * into any shop website, bio page, or free static page for AI answer engines.
 */
export function buildShopJsonLd(input: BuildJsonLdInput): string {
  const businessEntity: Record<string, unknown> = {
    '@type': getSchemaBusinessType(input.bucket),
    name: input.shopName.trim() || 'Local Shop',
    description: `${input.categoryLabel.trim() || 'Local business'} in ${input.area.trim() || 'India'}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: input.area.trim() || 'India',
      addressCountry: 'IN',
    },
  };

  if (input.phone?.trim()) {
    businessEntity.telephone = input.phone.trim();
  }
  if (input.hoursText?.trim()) {
    businessEntity.openingHours = input.hoursText.trim();
  }
  if (input.websiteUrl?.trim()) {
    businessEntity.url = input.websiteUrl.trim();
  }

  const faqEntity = {
    '@type': 'FAQPage',
    mainEntity: input.faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@graph': [businessEntity, faqEntity],
    },
    null,
    2,
  );
}

/**
 * Formats generated AEO Q&As as clean copy-pasteable plain text.
 */
export function formatAeoFaqsPlainText(faqs: AeoFaqItem[]): string {
  return faqs
    .map((item, idx) => `Q${idx + 1}: ${item.q}\nA: ${item.a}`)
    .join('\n\n');
}

/**
 * Wraps JSON-LD safely in a script tag, neutralizing accidental `</script` sequences.
 */
export function wrapJsonLdScriptTag(jsonLd: string): string {
  const safeJson = jsonLd.replace(/<\/script/gi, '<\\/script');
  return `<script type="application/ld+json">\n${safeJson}\n</script>`;
}
