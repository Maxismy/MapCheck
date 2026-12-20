import { extractFriendlyArea } from '@/lib/content/description-generator';
import type { Lang } from '@/lib/content/i18n-types';
import type {
  CheckStatus,
  ListingCategoryBucket,
  VisibilityReport,
} from '@/types';

export type AeoSignalId = 'entity' | 'area' | 'hours' | 'contact' | 'proof';

export type AeoSignalStatus = 'pass' | 'missing' | 'unavailable';

export interface AeoSignalCheck {
  id: AeoSignalId;
  passed: boolean;
  status: AeoSignalStatus;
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
 * Evaluates deterministic structured-data readiness signals from public listing fields.
 * This is a transparent checklist of chosen public signals — it does not predict
 * or guarantee placement inside AI search engines.
 */
export function computeAeoSignals(
  report: VisibilityReport,
  lang: Lang = 'en',
): AeoSignalsResult {
  const checksMap = getCheckStatusMap(report);
  const entityPassed =
    !report.isPermanentlyClosed &&
    checksMap.get('profile_name_clean') === 'pass' &&
    checksMap.get('profile_category') === 'pass';

  const areaPassed = Boolean(
    report.listing.formattedAddress &&
      !report.listing.formattedAddress.startsWith('Simulated preview') &&
      report.listing.formattedAddress.trim().length > 3,
  );

  const hoursStatus = checksMap.get('profile_hours');
  const hoursCheck: AeoSignalCheck =
    hoursStatus === 'na'
      ? { id: 'hours', passed: false, status: 'unavailable' }
      : {
          id: 'hours',
          passed: hoursStatus === 'pass',
          status: hoursStatus === 'pass' ? 'pass' : 'missing',
        };

  const contactPassed =
    checksMap.get('profile_phone') === 'pass' ||
    checksMap.get('profile_website') === 'pass' ||
    Boolean(report.listing.nationalPhoneNumber?.trim());

  const reviewsDisabled = report.reviewsIncluded === false;
  const reviewCount = report.listing.userRatingCount ?? 0;
  const rating = report.listing.rating ?? 0;
  const hasRichReviewProof =
    (report.reviewThemes?.length ?? 0) > 0 ||
    (report.reviewHighlights?.length ?? 0) > 0;

  const proofCheck: AeoSignalCheck = reviewsDisabled
    ? { id: 'proof', passed: false, status: 'unavailable' }
    : {
        id: 'proof',
        passed: reviewCount >= 5 && rating >= 4.0 && hasRichReviewProof,
        status:
          reviewCount >= 5 && rating >= 4.0 && hasRichReviewProof
            ? 'pass'
            : 'missing',
      };

  const checks: AeoSignalCheck[] = [
    {
      id: 'entity',
      passed: entityPassed,
      status: entityPassed ? 'pass' : 'missing',
    },
    {
      id: 'area',
      passed: areaPassed,
      status: areaPassed ? 'pass' : 'missing',
    },
    hoursCheck,
    {
      id: 'contact',
      passed: contactPassed,
      status: contactPassed ? 'pass' : 'missing',
    },
    proofCheck,
  ];

  const applicable = checks.filter((c) => c.status !== 'unavailable');
  const passedCount = applicable.filter((c) => c.status === 'pass').length;
  const score =
    applicable.length > 0
      ? Math.round((passedCount / applicable.length) * 100)
      : 0;

  const friendlyArea = extractFriendlyArea(report.listing.formattedAddress, lang);
  const category = report.listing.categoryLabel || 'business';
  const promptExample = `"${category} in ${friendlyArea}"`;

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
  area?: string;
  phone?: string;
  hoursText?: string;
  lang: Lang;
}

/**
 * Generates 5 neutral, owner-confirmable FAQ drafts in all 7 supported languages.
 * Avoids asserting unverified qualities, payment methods, WhatsApp availability,
 * or exact gate directions until the owner confirms them.
 */
export function buildShopAeoFaqs(input: BuildAeoFaqsInput): AeoFaqItem[] {
  const name = input.shopName.trim() || '[Business Name]';
  const category = input.categoryLabel.trim() || '[Category]';
  const area = input.area?.trim();
  const hours = input.hoursText?.trim();
  const phone = input.phone?.trim();

  const areaLabel = area || '[Confirm area & landmark]';

  switch (input.lang) {
    case 'hinglish':
      return [
        {
          q: `${name} (${areaLabel}) ke khulne ka samay kya hai?`,
          a: hours
            ? `Listed timings: ${hours}. Holiday timings post karne se pehle confirm kar lein.`
            : '[Post karne se pehle sahi opening aur closing hours yahan likhein.]',
        },
        {
          q: `${name} mein kaun se products ya services milte hain?`,
          a: `${name} ek ${category} hai. [Post karne se pehle apne 2–3 main products ya services confirm karke likhein.]`,
        },
        {
          q: `${name} se contact kaise karein aur payment options kya hain?`,
          a: phone
            ? `Listed phone: ${phone}. [Accepted payment options jaise cash/UPI/card yahan confirm karke jodein.]`
            : '[Apna verified phone number aur accepted payment options yahan confirm karke likhein.]',
        },
        {
          q: `${name} tak kaise pahunchein?`,
          a: area
            ? `Location: ${area}. [Asli road/landmark ya entrance gate ki jankari yahan confirm karein.]`
            : '[Apna poora address aur nazdeeki landmark yahan likhein.]',
        },
        {
          q: `${name} ke baare mein feedback kaise share karein?`,
          a: `Google Maps par ${name} open karke "Reviews" section mein apna imaandaar anubhav share kar sakte hain.`,
        },
      ];
    case 'hi':
      return [
        {
          q: `${name} (${areaLabel}) के खुलने और बंद होने का समय क्या है?`,
          a: hours
            ? `दर्ज समय: ${hours}। छुट्टी के दिनों का समय पोस्ट करने से पहले जांच लें।`
            : '[पोस्ट करने से पहले खुलने और बंद होने का सही समय यहाँ लिखें।]',
        },
        {
          q: `${name} में कौन-सी सेवाएँ या सामान उपलब्ध हैं?`,
          a: `${name} एक ${category} है। [पोस्ट करने से पहले अपने 2–3 मुख्य सामान या सेवाएँ यहाँ जोड़ें।]`,
        },
        {
          q: `${name} से संपर्क कैसे करें और भुगतान के विकल्प क्या हैं?`,
          a: phone
            ? `दर्ज फ़ोन नंबर: ${phone}। [स्वीकार किए जाने वाले भुगतान विकल्प (जैसे नकद/UPI/कार्ड) यहाँ जोड़ें।]`
            : '[अपना सत्यापित फ़ोन नंबर और स्वीकार किए जाने वाले भुगतान विकल्प यहाँ लिखें।]',
        },
        {
          q: `${name} तक कैसे पहुँचें?`,
          a: area
            ? `पता / इलाका: ${area}। [मुख्य सड़क, लैंडमार्क या प्रवेश द्वार की जानकारी यहाँ जांचें।]`
            : '[अपना पूरा पता और नज़दीकी लैंडमार्क यहाँ लिखें।]',
        },
        {
          q: `${name} के बारे में अपना अनुभव कैसे साझा करें?`,
          a: `Google Maps पर ${name} खोलकर "Reviews" सेक्शन में अपना निष्पक्ष अनुभव लिख सकते हैं।`,
        },
      ];
    case 'mr':
      return [
        {
          q: `${name} (${areaLabel}) ची उघडण्याची वेळ काय आहे?`,
          a: hours
            ? `नोंदवलेली वेळ: ${hours}. सुट्टीच्या दिवसांची वेळ पोस्ट करण्यापूर्वी तपासा.`
            : '[पोस्ट करण्यापूर्वी अचूक उघडण्याची आणि बंद होण्याची वेळ येथे लिहा.]',
        },
        {
          q: `${name} येथे कोणती उत्पादने किंवा सेवा मिळतात?`,
          a: `${name} हे एक ${category} आहे. [पोस्ट करण्यापूर्वी तुमच्या 2–3 मुख्य सेवा किंवा वस्तू येथे जोडा.]`,
        },
        {
          q: `${name} शी संपर्क कसा साधावा आणि पेमेंट पर्याय काय आहेत?`,
          a: phone
            ? `नोंदवलेला फोन: ${phone}. [उपलब्ध पेमेंट पर्याय (रोख/UPI/कार्ड) येथे तपासून लिहा.]`
            : '[तुमचा संपर्क क्रमांक आणि उपलब्ध पेमेंट पर्याय येथे लिहा.]',
        },
        {
          q: `${name} येथे कसे पोहोचावे?`,
          a: area
            ? `परिसर / पत्ता: ${area}. [अचूक रस्ता किंवा जवळची खूण येथे तपासा.]`
            : '[तुमचा पूर्ण पत्ता आणि जवळची खूण येथे लिहा.]',
        },
        {
          q: `${name} बद्दल अभिप्राय कसा द्यावा?`,
          a: `Google Maps वर ${name} उघडून "Reviews" विभागात तुमचा प्रामाणिक अनुभव शेअर करू शकता.`,
        },
      ];
    case 'ta':
      return [
        {
          q: `${name} (${areaLabel}) திறந்திருக்கும் நேரம் என்ன?`,
          a: hours
            ? `பதிவு செய்யப்பட்ட நேரம்: ${hours}. விடுமுறை நேரங்களைப் பதிவிடும் முன் சரிபார்க்கவும்.`
            : '[பதிவிடும் முன் சரியான திறப்பு மற்றும் மூடும் நேரத்தை இங்கே குறிப்பிடவும்.]',
        },
        {
          q: `${name}-ல் என்ன பொருட்கள் அல்லது சேவைகள் கிடைக்கும்?`,
          a: `${name} ஒரு ${category}. [உங்கள் 2–3 முக்கிய பொருட்கள் அல்லது சேவைகளை இங்கே உறுதிசெய்து சேர்க்கவும்.]`,
        },
        {
          q: `${name}-ஐ எவ்வாறு தொடர்பு கொள்வது மற்றும் கட்டண முறைகள் என்ன?`,
          a: phone
            ? `பதிவு செய்யப்பட்ட எண்: ${phone}. [ஏற்கப்படும் கட்டண முறைகளை (ரொக்கம்/UPI/அட்டை) இங்கே உறுதிசெய்யவும்.]`
            : '[தொடர்பு எண்ணையும் ஏற்கப்படும் கட்டண முறைகளையும் இங்கே சேர்க்கவும்.]',
        },
        {
          q: `${name}-க்கு எப்படிச் செல்வது?`,
          a: area
            ? `பகுதி / முகவரி: ${area}. [சரியான தெரு அல்லது நுழைவாயில் அடையாளத்தை இங்கே சேர்க்கவும்.]`
            : '[முழு முகவரி மற்றும் அருகிலுள்ள அடையாளத்தை இங்கே எழுதவும்.]',
        },
        {
          q: `${name} பற்றிய கருத்தை எவ்வாறு பகிர்வது?`,
          a: `Google Maps-ல் ${name} பக்கத்தைத் திறந்து "Reviews" பிரிவில் உங்கள் நேர்மையான கருத்தைப் பதிவிடலாம்.`,
        },
      ];
    case 'te':
      return [
        {
          q: `${name} (${areaLabel}) తెరిచి ఉండే సమయాలు ఏమిటి?`,
          a: hours
            ? `నమోదైన సమయం: ${hours}. సెలవు రోజుల సమయాన్ని పోస్ట్ చేసే ముందు నిర్ధారించుకోండి.`
            : '[పోస్ట్ చేసే ముందు సరైన తెరిచే మరియు మూసే సమయాలను ఇక్కడ రాయండి.]',
        },
        {
          q: `${name} వద్ద ఏ వస్తువులు లేదా సేవలు అందుబాటులో ఉంటాయి?`,
          a: `${name} ఒక ${category}. [మీ 2–3 ప్రధాన సేవలు లేదా వస్తువులను ఇక్కడ నిర్ధారించి చేర్చండి.]`,
        },
        {
          q: `${name} ను ఎలా సంప్రదించాలి మరియు చెల్లింపు పద్ధతులు ఏమిటి?`,
          a: phone
            ? `నమోదైన ఫోన్: ${phone}. [అంగీకరించే చెల్లింపు పద్ధతులను (నగదు/UPI/కార్డు) ఇక్కడ చేర్చండి.]`
            : '[మీ ఫోన్ నంబర్ మరియు అంగీకరించే చెల్లింపు పద్ధతులను ఇక్కడ రాయండి.]',
        },
        {
          q: `${name} కు ఎలా చేరుకోవాలి?`,
          a: area
            ? `ప్రాంతం / చిరునామా: ${area}. [సరైన వీధి లేదా ప్రవేశ ద్వారం వివరాలను ఇక్కడ నిర్ధారించండి.]`
            : '[పూర్తి చిరునామా మరియు దగ్గరి ల్యాండ్‌మార్క్‌ను ఇక్కడ రాయండి.]',
        },
        {
          q: `${name} గురించి అభిప్రాయం ఎలా పంచుకోవాలి?`,
          a: `Google Maps లో ${name} తెరిచి "Reviews" విభాగంలో మీ నిజాయితీ గల అనుభవాన్ని రాయవచ్చు.`,
        },
      ];
    case 'kn':
      return [
        {
          q: `${name} (${areaLabel}) ತೆರೆಯುವ ಮತ್ತು ಮುಚ್ಚುವ ಸಮಯವೇನು?`,
          a: hours
            ? `ದಾಖಲಾದ ಸಮಯ: ${hours}. ರಜೆ ದಿನಗಳ ಸಮಯವನ್ನು ಪೋಸ್ಟ್ ಮಾಡುವ ಮೊದಲು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.`
            : '[ಪೋಸ್ಟ್ ಮಾಡುವ ಮೊದಲು ಸರಿಯಾದ ಸಮಯವನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ.]',
        },
        {
          q: `${name} ನಲ್ಲಿ ಯಾವ ಉತ್ಪನ್ನಗಳು ಅಥವಾ ಸೇವೆಗಳು ಲಭ್ಯವಿವೆ?`,
          a: `${name} ಒಂದು ${category}. [ನಿಮ್ಮ 2–3 ಪ್ರಮುಖ ಸೇವೆಗಳು ಅಥವಾ ವಸ್ತುಗಳನ್ನು ಇಲ್ಲಿ ಸೇರಿಸಿ.]`,
        },
        {
          q: `${name} ಅನ್ನು ಹೇಗೆ ಸಂಪರ್ಕಿಸುವುದು ಮತ್ತು ಪಾವತಿ ಆಯ್ಕೆಗಳೇನು?`,
          a: phone
            ? `ದಾಖಲಾದ ಫೋನ್: ${phone}. [ಸ್ವೀಕರಿಸುವ ಪಾವತಿ ವಿಧಾನಗಳನ್ನು (ನಗದು/UPI/ಕಾರ್ಡ್) ಇಲ್ಲಿ ಸೇರಿಸಿ.]`
            : '[ನಿಮ್ಮ ಫೋನ್ ಸಂಖ್ಯೆ ಮತ್ತು ಪಾವತಿ ವಿಧಾನಗಳನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ.]',
        },
        {
          q: `${name} ಗೆ ಹೇಗೆ ತಲುಪುವುದು?`,
          a: area
            ? `ಪ್ರದೇಶ / ವಿಳಾಸ: ${area}. [ನಿಖರವಾದ ರಸ್ತೆ ಅಥವಾ ಪ್ರವೇಶ ಗುರುತನ್ನು ಇಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.]`
            : '[ಪೂರ್ಣ ವಿಳಾಸ ಮತ್ತು ಹತ್ತಿರದ ಗುರುತನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ.]',
        },
        {
          q: `${name} ಕುರಿತು ನಿಮ್ಮ ಅಭಿಪ್ರಾಯವನ್ನು ಹೇಗೆ ಹಂಚಿಕೊಳ್ಳಬಹುದು?`,
          a: `Google Maps ನಲ್ಲಿ ${name} ತೆರೆದು "Reviews" ವಿಭಾಗದಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಾಮಾಣಿಕ ಅನುಭವ ಹಂಚಿಕೊಳ್ಳಬಹುದು.`,
        },
      ];
    case 'en':
    default:
      return [
        {
          q: `What are the opening hours for ${name}${area ? ` in ${area}` : ''}?`,
          a: hours
            ? `Listed hours: ${hours}. Confirm holiday timings before publishing.`
            : '[Confirm your daily opening and closing hours before publishing.]',
        },
        {
          q: `What products or services does ${name} offer?`,
          a: `${name} is listed as a ${category}. [Add 2–3 confirmed products, menu items, or services here.]`,
        },
        {
          q: `How can customers contact ${name} and what payment methods are accepted?`,
          a: phone
            ? `Listed phone: ${phone}. [Add accepted payment methods, e.g. cash/UPI/card, if applicable.]`
            : '[Add your verified phone number and accepted payment methods before publishing.]',
        },
        {
          q: `Where is ${name} located?`,
          a: area
            ? `Listed location: ${area}. [Confirm exact entrance or landmark directions before publishing.]`
            : '[Add your exact street address and nearby landmark before publishing.]',
        },
        {
          q: `How can customers leave feedback about ${name}?`,
          a: `Open ${name} on Google Maps and use the Reviews section to share honest feedback about your experience.`,
        },
      ];
  }
}

interface BuildJsonLdInput {
  shopName: string;
  categoryLabel: string;
  bucket: ListingCategoryBucket;
  area?: string;
  streetAddress?: string;
  phone?: string;
  structuredHours?: string;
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

const STRUCTURED_HOURS_RE =
  /^(Mo|Tu|We|Th|Fr|Sa|Su)(-(Mo|Tu|We|Th|Fr|Sa|Su))?(,(Mo|Tu|We|Th|Fr|Sa|Su)(-(Mo|Tu|We|Th|Fr|Sa|Su))?)*\s+\d{2}:\d{2}-\d{2}:\d{2}$/;

/**
 * Builds valid Schema.org JSON-LD (@graph of LocalBusiness + FAQPage).
 * Omits unknown or unstructured fields so broad locality labels are never mislabeled
 * as streetAddress and free-form text is never placed in openingHours.
 */
export function buildShopJsonLd(input: BuildJsonLdInput): string {
  const businessEntity: Record<string, unknown> = {
    '@type': getSchemaBusinessType(input.bucket),
    name: input.shopName.trim() || 'Local Business',
  };

  const trimmedArea = input.area?.trim();
  const trimmedStreet = input.streetAddress?.trim();
  if (input.categoryLabel.trim()) {
    businessEntity.description = trimmedArea
      ? `${input.categoryLabel.trim()} in ${trimmedArea}`
      : input.categoryLabel.trim();
  }

  if (trimmedStreet || (trimmedArea && trimmedArea.toLowerCase() !== 'india')) {
    const address: Record<string, string> = {
      '@type': 'PostalAddress',
      addressCountry: 'IN',
    };
    if (trimmedStreet) {
      address.streetAddress = trimmedStreet;
    }
    if (trimmedArea && trimmedArea.toLowerCase() !== 'india') {
      address.addressLocality = trimmedArea;
    }
    businessEntity.address = address;
  }

  if (input.phone?.trim()) {
    businessEntity.telephone = input.phone.trim();
  }

  const candidateHours = input.structuredHours?.trim();
  if (candidateHours && STRUCTURED_HOURS_RE.test(candidateHours)) {
    businessEntity.openingHours = candidateHours;
  }

  const candidateUrl = input.websiteUrl?.trim();
  if (candidateUrl && /^https?:\/\//i.test(candidateUrl)) {
    businessEntity.url = candidateUrl;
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
