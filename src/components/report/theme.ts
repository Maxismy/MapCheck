import { UI_COPY, type Lang } from '@/lib/content/i18n';
import type { ScoreBand, VisibilityReport } from '@/types';

export function getBandTheme(band: ScoreBand, lang: Lang) {
  const verdictText = UI_COPY[lang].verdicts[band];
  switch (band) {
    case 'good':
      return {
        cardBg: 'border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/60',
        badge:
          'bg-emerald-100 text-emerald-950 dark:bg-emerald-900/80 dark:text-emerald-100',
        circleBg: 'bg-emerald-800 text-white dark:bg-emerald-500 dark:text-emerald-950',
        verdictText,
      };
    case 'okay':
      return {
        cardBg: 'border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/50',
        badge:
          'bg-amber-100 text-amber-950 dark:bg-amber-900/80 dark:text-amber-100',
        circleBg: 'bg-amber-600 text-white dark:bg-amber-400 dark:text-amber-950',
        verdictText,
      };
    case 'needs_work':
      return {
        cardBg: 'border-rose-200 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/50',
        badge:
          'bg-rose-100 text-rose-950 dark:bg-rose-900/80 dark:text-rose-100',
        circleBg: 'bg-rose-700 text-white dark:bg-rose-500 dark:text-white',
        verdictText,
      };
  }
}

export function getGoogleMapsOpenUrl(listing: VisibilityReport['listing']): string {
  const isMock = listing.placeId.startsWith('mock_');
  const query = encodeURIComponent(listing.displayName);
  if (!isMock) {
    return `https://www.google.com/maps/search/?api=1&query=${query}&query_place_id=${encodeURIComponent(listing.placeId)}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function getGoogleReviewUrl(listing: VisibilityReport['listing']): {
  url: string;
  isDemo: boolean;
} {
  const isMock = listing.placeId.startsWith('mock_');
  if (!isMock) {
    return {
      url: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(listing.placeId)}`,
      isDemo: false,
    };
  }
  return {
    url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(listing.displayName)}`,
    isDemo: true,
  };
}

const WHATSAPP_HEADERS: Record<Lang, (name: string, score: number) => string> = {
  en: (n, s) => `*MapCheck Shop Score for ${n}: ${s}/100*`,
  hi: (n, s) => `*MapCheck दुकान स्कोर (${n}): ${s}/100*`,
  mr: (n, s) => `*MapCheck दुकान स्कोअर (${n}): ${s}/100*`,
  ta: (n, s) => `*MapCheck கடை மதிப்பெண் (${n}): ${s}/100*`,
  te: (n, s) => `*MapCheck షాపు స్కోర్ (${n}): ${s}/100*`,
  kn: (n, s) => `*MapCheck ಅಂಗಡಿ ಸ್ಕೋರ್ (${n}): ${s}/100*`,
};

const WHATSAPP_SUBS: Record<Lang, string> = {
  en: 'Top steps to get more customers:',
  hi: 'ग्राहक बढ़ाने के लिए सबसे ज़रूरी कदम:',
  mr: 'ग्राहक वाढवण्यासाठी महत्त्वाचे टप्पे:',
  ta: 'அதிக வாடிக்கையாளர்களைப் பெற முக்கிய படிகள்:',
  te: 'ఎక్కువ కస్టమర్లను పొందడానికి ముఖ్యమైన దశలు:',
  kn: 'ಹೆಚ್ಚು ಗ್ರಾಹಕರನ್ನು ಪಡೆಯಲು ಪ್ರಮುಖ ಹಂತಗಳು:',
};

const WHATSAPP_FOOTER_PREFIX: Record<Lang, string> = {
  en: 'Check your shop free:',
  hi: 'अपनी दुकान मुफ़्त जाँचें:',
  mr: 'तुमचे दुकान मोफत तपासा:',
  ta: 'உங்கள் கடையை இலவசமாகச் சோதிக்கவும்:',
  te: 'మీ షాపును ఉచితంగా తనిఖీ చేయండి:',
  kn: 'ನಿಮ್ಮ ಅಂಗಡಿಯನ್ನು ಉಚಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ:',
};

export function buildWhatsAppShareUrl(
  report: VisibilityReport,
  lang: Lang,
  appOrigin = '',
): string {
  const topFixes = report.actions
    .slice(0, 3)
    .map((a, idx) => `${idx + 1}. ${a.title}`)
    .join('\n');

  const header = WHATSAPP_HEADERS[lang](report.listing.displayName, report.overallScore);
  const sub = WHATSAPP_SUBS[lang];
  const footer = appOrigin
    ? `${WHATSAPP_FOOTER_PREFIX[lang]} ${appOrigin}`
    : '';

  const text = [header, '', sub, topFixes, '', footer].filter(Boolean).join('\n');
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
