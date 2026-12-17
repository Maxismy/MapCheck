import type { Lang } from './i18n';
import { BANK_BY_LANG } from './templates';
import type { ListingCategoryBucket, VisibilityReport } from '@/types';

const FALLBACK_AREA_BY_LANG: Record<Lang, string> = {
  en: 'your neighborhood',
  hinglish: 'aapke ilake',
  hi: 'आपके इलाके',
  mr: 'तुमच्या परिसरात',
  ta: 'உங்கள் பகுதியில்',
  te: 'మీ ప్రాంతంలో',
  kn: 'ನಿಮ್ಮ ಪ್ರದೇಶದಲ್ಲಿ',
};

const PHOTO_SHOTS: Record<
  Lang,
  Record<'eatery' | 'society' | 'default', string[]>
> = {
  en: {
    eatery: [
      'Outside shopfront & signboard in clear daylight',
      'Clean tea/food counter or kitchen prep area',
      'Menu board with prices easy to read',
      'Seating area or entrance where customers stand',
    ],
    society: [
      'Main entry gate with the society nameboard visible',
      'Gate view from the main road so drivers spot it easily',
      'Security cabin & visitor parking entrance',
      'Clean common garden, lobby, or walking area',
    ],
    default: [
      'Outside shopfront & signboard from across the street',
      'Inside view showing neat shelves or work area',
      'Billing counter and clean entrance',
      'Close-up of your 2–3 most popular items/services',
    ],
  },
  hinglish: {
    eatery: [
      'Din ke ujaale mein dukaan ke bahar ka naam board',
      'Chai / khaana banane ka saaf counter',
      'Menu board aur rate list ki clear photo',
      'Customers ke baithne ya khade hone ki jagah',
    ],
    society: [
      'Main entry gate aur society ka naam board',
      'Main road se gate dikhne wali photo taaki driver samajh sake',
      'Security cabin aur visitor parking entry',
      'Andar ka saaf garden, lobby ya walking area',
    ],
    default: [
      'Sadak ke paar se poora dukaan signboard aur front door',
      'Dukaan ke andar saaf shelves ya kaam karne ki jagah',
      'Billing counter aur saaf-suthri entry',
      'Sabse zyada bikne wale 2–3 items ya services ka close-up',
    ],
  },
  hi: {
    eatery: [
      'दुकान के बाहर का नाम बोर्ड (दिन के उजाले में)',
      'खाने / चाय बनाने का साफ़ काउंटर',
      'मेन्यू कार्ड और रेट लिस्ट की साफ़ फ़ोटो',
      'ग्राहकों के बैठने की जगह (अंदर और बाहर)',
    ],
    society: [
      'मुख्य प्रवेश द्वार और सोसायटी का नाम बोर्ड',
      'बाहर सड़क से गेट दिखने वाली फ़ोटो',
      'मेहमानों की पार्किंग / सुरक्षा केबिन',
      'अंदर का बगीचा या कॉमन एरिया',
    ],
    default: [
      'सड़क से दुकान का साइनबोर्ड और मुख्य दरवाज़ा',
      'दुकान के अंदर सामान से भरी अलमारियाँ / शेल्फ़',
      'बिलिंग काउंटर और साफ़ काम करने की जगह',
      'आपकी सबसे ज़्यादा बिकने वाली 2–3 चीज़ें',
    ],
  },
  mr: {
    eatery: [
      'दिवसाच्या उजेडात दुकानाचे बाहेरील नाव बोर्ड',
      'चहा / नाश्ता बनवण्याचा स्वच्छ काउंटर',
      'मेनू कार्ड आणि दरांची स्पष्ट फोटो',
      'ग्राहकांना बसण्याची किंवा उभे राहण्याची जागा',
    ],
    society: [
      'मुख्य गेट आणि सोसायटीचा नामफलक',
      'मुख्य रस्त्यावरून गेट दिसणारा फोटो',
      'सुरक्षा केबिन आणि पाहुण्यांचे पार्किंग गेट',
      'आतील बाग किंवा मोकळी जागा',
    ],
    default: [
      'रस्त्यावरून दुकानाचे बोर्ड आणि मुख्य प्रवेशद्वार',
      'दुकानातील व्यवस्थित ठेवलेला माल / शेल्फ',
      'बिलिंग काउंटर आणि स्वच्छ आतील भाग',
      'सर्वात जास्त विकल्या जाणाऱ्या 2–3 वस्तू',
    ],
  },
  ta: {
    eatery: [
      'பகல் வெளிச்சத்தில் கடையின் பெயர்ப்பலகை மற்றும் முகப்பு',
      'சுத்தமான தேநீர் / உணவுத் தயாரிப்பு கவுண்டர்',
      'விலைகளுடன் கூடிய தெளிவான மெனு போர்டு',
      'வாடிக்கையாளர்கள் அமரும் இடம் மற்றும் வாசல்',
    ],
    society: [
      'குடியிருப்பின் பெயர்ப்பலகையுடன் கூடிய பிரதான கேட்',
      'பிரதான சாலையிலிருந்து கேட் தெரியும் காட்சி',
      'பாதுகாவலர் அறை மற்றும் வாகன நிறுத்துமிடம்',
      'சுத்தமான பூங்கா அல்லது பொது நடைபாதை',
    ],
    default: [
      'சாலையிலிருந்து கடையின் பெயர்ப்பலகை மற்றும் வாசல்',
      'கடையின் உள்ளே அடுக்கி வைக்கப்பட்டுள்ள பொருட்கள்',
      'பில்லிங் கவுண்டர் மற்றும் சுத்தமான உள்பகுதி',
      'அதிகம் விற்பனையாகும் 2–3 முக்கிய பொருட்கள்',
    ],
  },
  te: {
    eatery: [
      'పగటి వెలుతురులో షాపు బయటి బోర్డు మరియు ముందు భాగం',
      'శుభ్రమైన టీ / ఆహార తయారీ కౌంటర్',
      'ధరలతో స్పష్టంగా కనిపించే మెనూ బోర్డు',
      'కస్టమర్లు కూర్చునే లేదా నిలబడే స్థలం',
    ],
    society: [
      'సొసైటీ నేమ్‌బోర్డుతో కూడిన ప్రధాన గేటు',
      'ప్రధాన రోడ్డు నుండి గేటు కనిపించే ఫోటో',
      'సెక్యూరిటీ క్యాబిన్ మరియు అతిథుల పార్కింగ్',
      'లోపలి గార్డెన్ లేదా కామన్ ఏరియా',
    ],
    default: [
      'రోడ్డు నుండి షాపు బోర్డు మరియు ప్రధాన ద్వారం',
      'షాపు లోపల సర్ది ఉంచిన సరుకులు / షెల్ఫ్‌లు',
      'బిల్లింగ్ కౌంటర్ మరియు శుభ్రమైన ప్రవేశం',
      'ఎక్కువగా అమ్ముడయ్యే 2–3 ముఖ్యమైన వస్తువులు',
    ],
  },
  kn: {
    eatery: [
      'ಹಗಲಿನ ಬೆಳಕಿನಲ್ಲಿ ಅಂಗಡಿಯ ಹೊರಗಿನ ನಾಮಫಲಕ',
      'ಸ್ವಚ್ಛವಾದ ಚಹಾ / ಆಹಾರ ತಯಾರಿಕಾ ಕೌಂಟರ್',
      'ದರಗಳು ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುವ ಮೆನು ಬೋರ್ಡ್',
      'ಗ್ರಾಹಕರು ಕುಳಿತುಕೊಳ್ಳುವ ಅಥವಾ ನಿಲ್ಲುವ ಜಾಗ',
    ],
    society: [
      'ಸೊಸೈಟಿ ನಾಮಫಲಕವಿರುವ ಮುಖ್ಯ ಪ್ರವೇಶ ಗೇಟ್',
      'ಮುಖ್ಯ ರಸ್ತೆಯಿಂದ ಗೇಟ್ ಕಾಣುವ ಫೋಟೋ',
      'ಸೆಕ್ಯುರಿಟಿ ಕ್ಯಾಬಿನ್ ಮತ್ತು ಅತಿಥಿ ಪಾರ್ಕಿಂಗ್',
      'ಒಳಗಿನ ಉದ್ಯಾನ ಅಥವಾ ಸಾಮಾನ್ಯ ಪ್ರದೇಶ',
    ],
    default: [
      'ರಸ್ತೆಯಿಂದ ಕಾಣುವ ಅಂಗಡಿ ಬೋರ್ಡ್ ಮತ್ತು ಮುಖ್ಯ ಬಾಗಿಲು',
      'ಅಂಗಡಿಯ ಒಳಗೆ ಜೋಡಿಸಿಟ್ಟ ಸಾಮಾನುಗಳು',
      'ಬಿಲ್ಲಿಂಗ್ ಕೌಂಟರ್ ಮತ್ತು ಸ್ವಚ್ಛ ಒಳಾಂಗಣ',
      'ಹೆಚ್ಚು ಮಾರಾಟವಾಗುವ 2–3 ಪ್ರಮುಖ ವಸ್ತುಗಳು',
    ],
  },
};

export function fnv1aHash(text: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export function extractFriendlyArea(
  formattedAddress: string | undefined,
  lang: Lang,
): string {
  const fallback = FALLBACK_AREA_BY_LANG[lang];
  if (!formattedAddress || formattedAddress.startsWith('Simulated preview')) {
    return fallback;
  }

  const parts = formattedAddress
    .split(',')
    .map((p) => p.trim())
    .filter(
      (p) =>
        p.length > 2 &&
        !/^india$/i.test(p) &&
        !/^\d{6}$/.test(p) &&
        !/\d{6}/.test(p),
    );

  if (parts.length >= 2) {
    return `${parts[parts.length - 2]}, ${parts[parts.length - 1]}`;
  }
  if (parts.length === 1) {
    return parts[0];
  }
  return fallback;
}

export function getTemplateCombinationCount(
  bucket: ListingCategoryBucket,
  lang: Lang,
): number {
  const bank = BANK_BY_LANG[lang][bucket];
  return (
    bank.openers.length *
    bank.offerings.length *
    bank.trusts.length *
    bank.closings.length
  );
}

/**
 * Generates a deterministic, unique shop description from 1,200+ template combinations
 * per category/language ($0 cost, zero AI keys, guaranteed <= 750 Google limit).
 */
export function generateShopDescription(
  listing: VisibilityReport['listing'],
  bucket: ListingCategoryBucket,
  lang: Lang,
  variantOffset = 0,
): string {
  const bank = BANK_BY_LANG[lang][bucket];
  const area = extractFriendlyArea(listing.formattedAddress, lang);
  const seed = fnv1aHash(`${listing.placeId}|${listing.displayName}`);

  const totalOpeners = bank.openers.length;
  const totalOfferings = bank.offerings.length;
  const totalTrusts = bank.trusts.length;
  const totalClosings = bank.closings.length;
  const totalCombos = totalOpeners * totalOfferings * totalTrusts * totalClosings;

  const comboIndex = (seed + variantOffset * 173) % totalCombos;

  const closingIdx = comboIndex % totalClosings;
  const trustIdx = Math.floor(comboIndex / totalClosings) % totalTrusts;
  const offeringIdx =
    Math.floor(comboIndex / (totalClosings * totalTrusts)) % totalOfferings;
  const openerIdx =
    Math.floor(comboIndex / (totalClosings * totalTrusts * totalOfferings)) %
    totalOpeners;

  const opener = bank.openers[openerIdx](
    listing.displayName,
    listing.categoryLabel || 'business',
    area,
  );
  const offering = bank.offerings[offeringIdx];
  const trust = bank.trusts[trustIdx];
  const closing = bank.closings[closingIdx];

  const full = `${opener} ${offering} ${trust} ${closing}`.trim();
  return full.length <= 750 ? full : full.slice(0, 747).trimEnd() + '...';
}

export function getPhotoShotChecklist(
  bucket: ListingCategoryBucket,
  lang: Lang,
): string[] {
  const set = PHOTO_SHOTS[lang];
  if (bucket === 'eatery') return set.eatery;
  if (bucket === 'society') return set.society;
  return set.default;
}
