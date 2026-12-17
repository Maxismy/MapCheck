import type { ActionId } from '@/types';
import type { Lang } from './i18n-types';

export type GuideSlug =
  | 'hours'
  | 'photos'
  | 'reviews'
  | 'whatsapp-link'
  | 'claim-profile'
  | 'reopen';

export interface GuidePageContent {
  slug: GuideSlug;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  steps: Record<Lang, string[]>;
  tip: Record<Lang, string>;
}

export const ACTION_TO_GUIDE: Partial<Record<ActionId, GuideSlug>> = {
  act_reopen_shop: 'reopen',
  act_hours: 'hours',
  act_holiday_hours: 'hours',
  act_photos: 'photos',
  act_photo_quality: 'photos',
  act_fresh_photos: 'photos',
  act_get_reviews: 'reviews',
  act_reply_reviews: 'reviews',
  act_website: 'whatsapp-link',
  act_clean_name: 'claim-profile',
  act_category: 'claim-profile',
  act_description_services: 'claim-profile',
};

export const GUIDES: Record<GuideSlug, GuidePageContent> = {
  hours: {
    slug: 'hours',
    title: {
      en: 'How to Add Opening & Closing Hours on Google Maps',
      hinglish: 'Google Maps par Dukaan Khulne-Band Hone ka Time Kaise Jodein',
      hi: 'Google Maps पर दुकान खुलने-बंद होने का समय कैसे जोड़ें',
      mr: 'Google Maps वर दुकानाची वेळ कशी जोडावी',
      ta: 'Google Maps-இல் கடை திறக்கும் நேரத்தைச் சேர்ப்பது எப்படி',
      te: 'Google Maps లో షాపు సమయాలను ఎలా జోడించాలి',
      kn: 'Google Maps ನಲ್ಲಿ ಅಂಗಡಿ ಸಮಯವನ್ನು ಸೇರಿಸುವುದು ಹೇಗೆ',
    },
    summary: {
      en: 'Shops showing daily timings get far more visits and calls because customers know before walking or driving over.',
      hinglish: 'Timing dikhne se customer bharose ke saath aate hain aur band dukaan dekhkar wapas nahi lautte.',
      hi: 'समय दिखने से ग्राहक निश्चिंत होकर दुकान आते हैं और बिना वजह बंद दुकान पर नहीं पहुँचते।',
      mr: 'दुकान केव्हा उघडे असते हे दिसल्यास ग्राहक नक्की येतात.',
      ta: 'திறந்திருக்கும் நேரம் தெரிந்தால்தான் வாடிக்கையாளர்கள் நம்பிக்கையுடன் வருவார்கள்.',
      te: 'షాపు తెరిచే సమయం కనిపిస్తే కస్టమర్లు నమ్మకంగా వస్తారు.',
      kn: 'ಅಂಗಡಿ ತೆರೆಯುವ ಸಮಯ ಕಾಣಿಸಿದರೆ ಗ್ರಾಹಕರು ಖಚಿತವಾಗಿ ಬರುತ್ತಾರೆ.',
    },
    steps: {
      en: [
        'Open Google Maps on your phone and tap Business (or search your shop name while signed in).',
        'Tap Edit profile -> Hours.',
        'Turn on each open day (Monday–Sunday) and set exact opening and closing times.',
        'Tap Save. Updates usually appear on Maps within 10–30 minutes.',
      ],
      hinglish: [
        'Phone mein Google Maps kholein aur apna Business Profile chunein.',
        'Edit profile -> Hours par tap karein.',
        'Har open day select karke subah khulne aur raat band hone ka sahi time bharein.',
        'Save dabayein. 10–30 minute mein naya time dikhne lagega.',
      ],
      hi: [
        'फ़ोन में Google Maps खोलें और अपने Business Profile पर जाएँ।',
        'Edit profile -> Hours पर टैप करें।',
        'हर खुले दिन को चुनें और सुबह खुलने व रात बंद होने का सही समय भरें।',
        'Save दबाएँ। 10–30 मिनट में नया समय दिखने लगेगा।',
      ],
      mr: [
        'फोनमध्ये Google Maps उघडून तुमच्या Business Profile वर जा.',
        'Edit profile -> Hours वर टॅप करा.',
        'प्रत्येक दिवसाची उघडण्याची व बंद होण्याची वेळ अचूक भरा.',
        'Save करा. 10–30 मिनिटांत बदल दिसू लागतील.',
      ],
      ta: [
        'Google Maps-இல் உங்கள் Business Profile பகுதியைத் திறக்கவும்.',
        'Edit profile -> Hours என்பதைத் தட்டவும்.',
        'ஒவ்வொரு நாளும் திறக்கும் மற்றும் மூடும் நேரத்தைச் சரியாக உள்ளிடவும்.',
        'Save செய்யவும். 10–30 நிமிடங்களில் புதுப்பிக்கப்படும்.',
      ],
      te: [
        'మీ ఫోన్‌లో Google Maps తెరిచి Business Profile లోకి వెళ్ళండి.',
        'Edit profile -> Hours పై ట్యాప్ చేయండి.',
        'ప్రతి రోజు తెరిచే మరియు మూసే సమయాన్ని నమోదు చేయండి.',
        'Save నొక్కండి. 10–30 నిమిషాల్లో Maps లో కనిపిస్తుంది.',
      ],
      kn: [
        'ಫೋನ್‌ನಲ್ಲಿ Google Maps ತೆರೆದು ನಿಮ್ಮ Business Profile ಗೆ ಹೋಗಿ.',
        'Edit profile -> Hours ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ.',
        'ಪ್ರತಿದಿನ ತೆರೆಯುವ ಮತ್ತು ಮುಚ್ಚುವ ಸಮಯವನ್ನು ನಮೂದಿಸಿ.',
        'Save ಒತ್ತಿರಿ. 10–30 ನಿಮಿಷಗಳಲ್ಲಿ ಅಪ್‌ಡೇಟ್ ಕಾಣಿಸುತ್ತದೆ.',
      ],
    },
    tip: {
      en: 'If you close for afternoon lunch breaks, add two split slots for the same day instead of leaving hours blank.',
      hinglish: 'Dopahar lunch break ke liye dukaan band hoti ho toh ek hi din mein subah aur shaam ke 2 slots daal sakte hain.',
      hi: 'दोपहर में दुकान बंद रहती हो तो एक ही दिन में सुबह और शाम के दो अलग समय डाल सकते हैं।',
      mr: 'दुपारी दुकान बंद असल्यास एकाच दिवसात सकाळ व संध्याकाळच्या दोन वेळा टाका.',
      ta: 'மதியம் கடை மூடப்பட்டால் ஒரே நாளில் காலை, மாலை என இரு நேரங்களைச் சேர்க்கலாம்.',
      te: 'మధ్యాహ్నం షాపు మూసి ఉంచితే ఉదయం మరియు సాయంత్రం రెండు వేర్వేరు స్లాట్‌లు ఇవ్వవచ్చు.',
      kn: 'ಮಧ್ಯಾಹ್ನ ವಿರಾಮವಿದ್ದರೆ ಒಂದೇ ದಿನಕ್ಕೆ ಬೆಳಿಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ಎರಡು ಸಮಯ ಸೇರಿಸಬಹುದು.',
    },
  },
  photos: {
    slug: 'photos',
    title: {
      en: 'Which 4 Shop Photos Attract the Most Customers',
      hinglish: 'Kaun si 4 Shop Photos Sabse Zyada Customers Laati Hain',
      hi: 'कौन सी 4 फ़ोटो दुकान पर सबसे ज़्यादा ग्राहक लाती हैं',
      mr: 'कोणते 4 फोटो ग्राहकांचा विश्वास वाढवतात',
      ta: 'வாடிக்கையாளர்களை ஈர்க்கும் 4 முக்கிய புகைப்படங்கள்',
      te: 'కస్టమర్లను ఆకర్షించే 4 ముఖ్య ఫోటోలు',
      kn: 'ಗ್ರಾಹಕರನ್ನು ಸೆಳೆಯುವ 4 ಮುಖ್ಯ ಅಂಗಡಿ ಫೋಟೋಗಳು',
    },
    summary: {
      en: 'Clear camera shots of your entrance sign and inside shelves prove your shop is real, clean, and open today.',
      hinglish: 'Dukaan ke bahar ka board aur andar ki saaf photo grahakon ka bharosa turant badhati hai.',
      hi: 'दुकान के बाहर का बोर्ड और अंदर का साफ़ दृश्य ग्राहकों का भरोसा तुरंत बढ़ाता है।',
      mr: 'बाहेरील बोर्ड आणि आतील स्पष्ट फोटो ग्राहकांचा विश्वास वाढवतात.',
      ta: 'கடையின் முகப்புப் பலகையும் உள்புறமும் வாடிக்கையாளர் நம்பிக்கையைக் கூட்டும்.',
      te: 'షాపు బోర్డు మరియు లోపలి స్పష్టమైన ఫోటోలు నమ్మకాన్ని పెంచుతాయి.',
      kn: 'ಬೋರ್ಡ್ ಮತ್ತು ಒಳಭಾಗದ ಸ್ಪಷ್ಟ ಫೋಟೋಗಳು ನಂಬಿಕೆ ಮೂಡಿಸುತ್ತವೆ.',
    },
    steps: {
      en: [
        'Shot 1: Step across the road in daylight and capture your full shopfront with the nameboard clearly readable.',
        'Shot 2: Clean inside counter, seating, or main product racks.',
        'Shot 3: Best-selling items, menu board, or price board close-up.',
        'Shot 4: Landmark or street view so first-time visitors recognize the turn.',
      ],
      hinglish: [
        'Shot 1: Din ke ujaale mein sadak ke paar se poora dukaan board saaf naam ke saath khinchein.',
        'Shot 2: Andar ka saaf counter aur samaan ki shelves.',
        'Shot 3: Best-selling items ya rate/menu board ki close-up photo.',
        'Shot 4: Paas ka main mod ya landmark taaki naye grahak rasta pehchan sakein.',
      ],
      hi: [
        'फ़ोटो 1: दिन में सड़क पार से पूरा दुकान बोर्ड साफ़ नाम के साथ खींचें।',
        'फ़ोटो 2: अंदर का साफ़ काउंटर और सामान की रैक।',
        'फ़ोटो 3: मुख्य सामान या रेट/मेनू बोर्ड की नज़दीकी फ़ोटो।',
        'फ़ोटो 4: पास का मुख्य मोड़ या लैंडमार्क ताकि ग्राहक रास्ता पहचान सकें।',
      ],
      mr: [
        'फोटो 1: दिवसाच्या उजेडात दुकानाचे संपूर्ण नाव दिसणारा समोरचा फोटो.',
        'फोटो 2: आतील स्वच्छ काउंटर आणि मालाची मांडणी.',
        'फोटो 3: प्रसिद्ध वस्तू किंवा दरपत्रक/मेनू कार्ड.',
        'फोटो 4: शेजारील ओळखीची खूण जेणेकरून पत्ता सहज सापडेल.',
      ],
      ta: [
        'படம் 1: பகலில் சாலையிலிருந்து கடைப் பெயர்ப்பலகை தெளிவாகத் தெரியும்படி எடுக்கவும்.',
        'படம் 2: உள்பகுதி கவுண்டர் மற்றும் பொருட்கள் அடுக்கு.',
        'படம் 3: முக்கிய விற்பனைப் பொருட்கள் அல்லது விலைப்பட்டியல்.',
        'படம் 4: அருகிலுள்ள அடையாளம் தெரியும்படி தெருக் காட்சி.',
      ],
      te: [
        'ఫోటో 1: పగటిపూట రోడ్డుపై నుండి షాపు బోర్డు స్పష్టంగా కనిపించేలా తీయండి.',
        'ఫోటో 2: లోపల శుభ్రమైన కౌంటర్ మరియు సరుకుల రాక్స్.',
        'ఫోటో 3: ఎక్కువగా అమ్ముడయ్యే వస్తువులు లేదా రేటు/మెనూ బోర్డు.',
        'ఫోటో 4: దారి గుర్తుపట్టడానికి పక్క ల్యాండ్‌మార్క్ ఫోటో.',
      ],
      kn: [
        'ಫೋಟೋ 1: ಹಗಲಿನಲ್ಲಿ ಅಂಗಡಿ ಬೋರ್ಡ್ ಸ್ಪಷ್ಟವಾಗಿ ಓದುವಂತೆ ಹೊರಗಿನ ಫೋಟೋ.',
        'ಫೋಟೋ 2: ಒಳಗಿನ ಸ್ವಚ್ಛ ಕೌಂಟರ್ ಮತ್ತು ಸಾಮಾನುಗಳ ರಾಕ್.',
        'ಫೋಟೋ 3: ಜನಪ್ರಿಯ ವಸ್ತುಗಳು ಅಥವಾ ದರ/ಮೆನು ಬೋರ್ಡ್.',
        'ಫೋಟೋ 4: ದಾರಿ ಗುರುತಿಸಲು ಹತ್ತಿರದ ಲ್ಯಾಂಡ್‌ಮಾರ್ಕ್ ದೃಶ್ಯ.',
      ],
    },
    tip: {
      en: 'Avoid uploading WhatsApp-forwarded images or phone screenshots — upload directly from your phone camera gallery so photos stay over 720px wide.',
      hinglish: 'WhatsApp forward ya screenshots ki jagah seedhe camera gallery ki original photo upload karein taaki photo saaf rahe.',
      hi: 'WhatsApp पर आई या स्क्रीनशॉट फ़ोटो की जगह सीधे कैमरे की असली फ़ोटो डालें ताकि फ़ोटो धुंधली न हों।',
      mr: 'WhatsApp फॉरवर्ड किंवा स्क्रीनशॉटऐवजी थेट कॅमेऱ्यातील मूळ फोटो अपलोड करा.',
      ta: 'WhatsApp படங்களைத் தவிர்த்து கேமரா மூலப் படங்களைப் பதிவேற்றவும்.',
      te: 'WhatsApp ఫార్వార్డ్ ఫోటోలు కాకుండా నేరుగా కెమెరా గ్యాలరీ ఫోటోలు అప్‌లోడ్ చేయండి.',
      kn: 'WhatsApp ಚಿತ್ರಗಳ ಬದಲು ನೇರವಾಗಿ ಕ್ಯಾಮರಾ ಗ್ಯಾಲರಿಯ ಫೋಟೋಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
    },
  },
  reviews: {
    slug: 'reviews',
    title: {
      en: 'How to Get More Genuine Google Reviews Weekly',
      hinglish: 'Har Hafte Customers se Asli Google Reviews Kaise Paayein',
      hi: 'हर हफ़्ते ग्राहकों से असली गूगल रिव्यू कैसे पाएँ',
      mr: 'दर आठवड्याला खऱ्या ग्राहकांकडून Google रिव्ह्यू कसे मिळवावे',
      ta: 'வாரம் தோறும் வாடிக்கையாளர்களிடம் Google விமர்சனம் பெறுவது எப்படி',
      te: 'ప్రతి వారం కస్టమర్ల నుండి Google రివ్యూలు ఎలా పొందాలి',
      kn: 'ಪ್ರತಿ ವಾರ ಗ್ರಾಹಕರಿಂದ ನಿಜವಾದ Google ರಿವ್ಯೂಗಳನ್ನು ಪಡೆಯುವುದು ಹೇಗೆ',
    },
    summary: {
      en: 'Steady, honest reviews from recent customers matter much more than asking everyone on one single day.',
      hinglish: 'Ek hi din sabse maangne se behtar hai ki har hafte 2–3 khush customers se review lein.',
      hi: 'एक ही दिन बहुत सारे रिव्यू लेने से बेहतर है कि हर हफ़्ते 2–3 खुश ग्राहकों से रिव्यू लें।',
      mr: 'एकाच दिवशी सर्व रिव्ह्यू घेण्यापेक्षा दर आठवड्याला थोडे-थोडे नवीन रिव्ह्यू घ्या.',
      ta: 'ஒரே நாளில் கேட்பதை விட வாரம் 2–3 மகிழ்ச்சியான வாடிக்கையாளர்களிடம் கேளுங்கள்.',
      te: 'ఒకే రోజు కాకుండా ప్రతి వారం కొంతమంది సంతోషించిన కస్టమర్లను రివ్యూ అడగండి.',
      kn: 'ಒಂದೇ ದಿನದ ಬದಲು ಪ್ರತಿ ವಾರ 2–3 ಸಂತೋಷದ ಗ್ರಾಹಕರನ್ನು ಕೇಳುವುದು ಉತ್ತಮ.',
    },
    steps: {
      en: [
        'Print your MapCheck Review QR Poster and keep it next to your UPI / billing QR stand.',
        'Right after a happy customer compliments your food or service, tap "Send on WhatsApp" in MapCheck.',
        'Reply politely to every new review inside Google Maps within 2–3 days.',
      ],
      hinglish: [
        'MapCheck se apna Review QR Poster print karke UPI / billing stand ke paas lagayein.',
        'Jab koi grahak khush hokar tareef kare, MapCheck ke "WhatsApp par Bhejein" button se link bhej dein.',
        'Har naye review par 2–3 din mein pyar se shukriya reply zaroor likhein.',
      ],
      hi: [
        'MapCheck से अपना रिव्यू QR पोस्टर प्रिंट करके UPI स्टैंड के पास लगाएँ।',
        'जब कोई ग्राहक खुश होकर तारीफ़ करे, तो MapCheck के "WhatsApp पर भेजें" बटन से लिंक भेज दें।',
        'हर नए रिव्यू का 2–3 दिन में धन्यवाद के साथ जवाब ज़रूर दें।',
      ],
      mr: [
        'MapCheck मधील QR पोस्टर प्रिंट करून UPI स्टँडशेजारी लावा.',
        'ग्राहक खुश झाल्यावर MapCheck मधून WhatsApp वर रिव्ह्यू लिंक पाठवा.',
        'प्रत्येक नवीन रिव्ह्यूला 2–3 दिवसांत आभार मानून उत्तर द्या.',
      ],
      ta: [
        'MapCheck QR போஸ்டரை அச்சிட்டு UPI ஸ்டாண்ட் அருகில் வைக்கவும்.',
        'மகிழ்ச்சியான வாடிக்கையாளருக்கு MapCheck WhatsApp பொத்தான் மூலம் இணைப்பை அனுப்பவும்.',
        'ஒவ்வொரு விமர்சனத்திற்கும் 2–3 நாட்களில் நன்றி தெரிவித்துப் பதிலளிக்கவும்.',
      ],
      te: [
        'MapCheck రివ్యూ QR పోస్టర్‌ను ప్రింట్ చేసి UPI స్టాండ్ పక్కన పెట్టండి.',
        'కస్టమర్ సంతోషించిన వెంటనే MapCheck WhatsApp బటన్‌తో లింక్ పంపండి.',
        'ప్రతి కొత్త రివ్యూకు 2–3 రోజుల్లో ధన్యవాదాలు తెలియజేయండి.',
      ],
      kn: [
        'MapCheck ರಿವ್ಯೂ QR ಪೋಸ್ಟರ್ ಪ್ರಿಂಟ್ ಮಾಡಿ UPI ಸ್ಟ್ಯಾಂಡ್ ಪಕ್ಕ ಇಡಿ.',
        'ಗ್ರಾಹಕರು ಖುಷಿಪಟ್ಟಾಗ MapCheck WhatsApp ಬಟನ್ ಮೂಲಕ ಲಿಂಕ್ ಕಳುಹಿಸಿ.',
        'ಪ್ರತಿ ಹೊಸ ರಿವ್ಯೂಗೆ 2–3 ದಿನಗಳಲ್ಲಿ ಧನ್ಯವಾದಗಳೊಂದಿಗೆ ಉತ್ತರಿಸಿ.',
      ],
    },
    tip: {
      en: 'Never buy fake reviews or offer cash discounts for 5-star ratings — Google detects spikes and may remove your reviews or suspend the profile.',
      hinglish: 'Fake reviews kabhi na kharidein — Google turant pakad leta hai aur profile suspend ho sakti hai.',
      hi: 'नकली रिव्यू कभी न ख़रीदें — Google तुरंत पकड़ लेता है और रिव्यू या लिस्टिंग हटा सकता है।',
      mr: 'बनावट रिव्ह्यू कधीही विकत घेऊ नका — Google असे रिव्ह्यू काढून टाकते.',
      ta: 'போலி விமர்சனங்களை ஒருபோதும் வாங்காதீர்கள் — Google அவற்றை நீக்கிவிடும்.',
      te: 'నకిలీ రివ్యూలు ఎప్పుడూ కొనకండి — Google వాటిని తొలగిస్తుంది.',
      kn: 'ನಕಲಿ ರಿವ್ಯೂಗಳನ್ನು ಎಂದಿಗೂ ಖರೀದಿಸಬೇಡಿ — Google ಅವುಗಳನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ.',
    },
  },
  'whatsapp-link': {
    slug: 'whatsapp-link',
    title: {
      en: 'Add a Free WhatsApp Link When You Have No Website',
      hinglish: 'Website Nahi Hai toh Free WhatsApp Link Kaise Jodein',
      hi: 'वेबसाइट न हो तो मुफ़्त WhatsApp लिंक कैसे जोड़ें',
      mr: 'वेबसाइट नसेल तर मोफत WhatsApp लिंक कशी जोडावी',
      ta: 'வெப்சைட் இல்லாதபோது இலவச WhatsApp இணைப்பு சேர்ப்பது எப்படி',
      te: 'వెబ్‌సైట్ లేకపోతే ఉచిత WhatsApp లింక్ ఎలా వేయాలి',
      kn: 'ವೆಬ್‌ಸೈಟ್ ಇಲ್ಲದಿದ್ದರೆ ಉಚಿತ WhatsApp ಲಿಂಕ್ ಸೇರಿಸುವುದು ಹೇಗೆ',
    },
    summary: {
      en: 'Customers prefer messaging before calling. Placing a wa.me/91... link in your Website field lets them message in one tap.',
      hinglish: 'Website box mein wa.me/91... link daalne se customer call se pehle ek tap mein aapko WhatsApp message kar sakte hain.',
      hi: 'कई ग्राहक कॉल से पहले WhatsApp पर पूछना पसंद करते हैं। Website बॉक्स में wa.me लिंक डालने से वे एक टैप में जुड़ते हैं।',
      mr: 'Website बॉक्समध्ये wa.me लिंक टाकल्यास ग्राहक एका क्लिकवर WhatsApp वर संपर्क करतात.',
      ta: 'Website பகுதியில் wa.me இணைப்பைச் சேர்த்தால் வாடிக்கையாளர்கள் ஒரே தட்டில் செய்தி அனுப்புவார்கள்.',
      te: 'Website బాక్స్‌లో wa.me లింక్ పెడితే కస్టమర్లు ఒక్క ట్యాప్‌తో WhatsApp లో మాట్లాడతారు.',
      kn: 'Website ಬಾಕ್ಸ್‌ನಲ್ಲಿ wa.me ಲಿಂಕ್ ಹಾಕಿದರೆ ಗ್ರಾಹಕರು ಒಂದೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ ಮೆಸೇಜ್ ಮಾಡುತ್ತಾರೆ.',
    },
    steps: {
      en: [
        'Use MapCheck’s WhatsApp Shop Link builder on your report and enter your 10-digit Indian mobile number.',
        'Tap Copy to copy your https://wa.me/91... link.',
        'Open Google Maps -> Your Business Profile -> Edit profile -> Contact -> Website and paste the link.',
      ],
      hinglish: [
        'MapCheck report mein apna 10-digit mobile number daalkar WhatsApp link banayein.',
        'Copy dabakar https://wa.me/91... link copy karein.',
        'Google Maps -> Edit profile -> Contact -> Website mein jaakar paste kar dein.',
      ],
      hi: [
        'MapCheck रिपोर्ट में अपना 10 अंकों का मोबाइल नंबर डालकर WhatsApp लिंक बनाएँ।',
        'Copy दबाकर https://wa.me/91... लिंक कॉपी करें।',
        'Google Maps -> Edit profile -> Contact -> Website में जाकर पेस्ट करें।',
      ],
      mr: [
        'MapCheck रिपोर्टमध्ये 10 अंकी मोबाईल नंबर टाकून WhatsApp लिंक तयार करा.',
        'Copy दाबून https://wa.me/91... लिंक कॉपी करा.',
        'Google Maps -> Edit profile -> Contact -> Website मध्ये पेस्ट करा.',
      ],
      ta: [
        'MapCheck அறிக்கையில் உங்கள் 10 இலக்க எண்ணை இட்டு WhatsApp இணைப்பை உருவாக்கவும்.',
        'Copy தட்டி https://wa.me/91... இணைப்பை நகலெடுக்கவும்.',
        'Google Maps -> Edit profile -> Contact -> Website பகுதியில் ஒட்டவும்.',
      ],
      te: [
        'MapCheck రిపోర్ట్‌లో 10 అంకెల నంబర్ వేసి WhatsApp లింక్ చేయండి.',
        'Copy నొక్కి https://wa.me/91... లింక్ కాపీ చేయండి.',
        'Google Maps -> Edit profile -> Contact -> Website లో పేస్ట్ చేయండి.',
      ],
      kn: [
        'MapCheck ವರದಿಯಲ್ಲಿ 10 ಅಂಕಿಯ ಸಂಖ್ಯೆ ಹಾಕಿ WhatsApp ಲಿಂಕ್ ತಯಾರಿಸಿ.',
        'Copy ಒತ್ತಿ https://wa.me/91... ಲಿಂಕ್ ಕಾಪಿ ಮಾಡಿ.',
        'Google Maps -> Edit profile -> Contact -> Website ನಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ.',
      ],
    },
    tip: {
      en: 'Test the copied link on your own phone before pasting into Google Maps to confirm WhatsApp opens cleanly.',
      hinglish: 'Save karne se pehle link apne phone par open karke check karein ki aapki chat sahi khul rahi hai.',
      hi: 'सेव करने से पहले लिंक अपने फ़ोन में चलाकर देख लें कि सही WhatsApp चैट खुल रही है।',
      mr: 'पेस्ट करण्याआधी स्वतःच्या फोनवर लिंक उघडून खात्री करा.',
      ta: 'சேர்ப்பதற்கு முன் உங்கள் போனிலேயே இணைப்பைத் திறந்து சரிபார்க்கவும்.',
      te: 'జోడించే ముందు మీ ఫోన్‌లోనే లింక్ పనిచేస్తుందో లేదో చూడండి.',
      kn: 'ಸೇರಿಸುವ ಮೊದಲು ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಲಿಂಕ್ ಸರಿಯಾಗಿ ತೆರೆಯುತ್ತದೆಯೇ ಪರೀಕ್ಷಿಸಿ.',
    },
  },
  'claim-profile': {
    slug: 'claim-profile',
    title: {
      en: 'Keep Your Name Clean, Category Exact & Profile Claimed',
      hinglish: 'Naam Saaf, Category Sahi aur Profile Claim Kaise Rakhein',
      hi: 'दुकान का नाम साफ़, सही कैटेगरी और प्रोफ़ाइल क्लेम कैसे करें',
      mr: 'नाव अचूक, श्रेणी योग्य आणि प्रोफाइल क्लेम कसे ठेवावे',
      ta: 'கடைப் பெயர், பிரிவு மற்றும் உரிமையைச் சரியாக அமைப்பது எப்படி',
      te: 'షాపు పేరు, కేటగిరీ మరియు క్లెయిమ్ ఎలా సరిగ్గా ఉంచాలి',
      kn: 'ಹೆಸರು, ವಿಭಾಗ ಮತ್ತು ಪ್ರೊಫೈಲ್ ಕ್ಲೈಮ್ ಸರಿಯಾಗಿ ಇಡುವುದು ಹೇಗೆ',
    },
    summary: {
      en: 'Using your real signboard name (without extra spam keywords) prevents sudden suspensions and improves local search rank.',
      hinglish: 'Asli board wala naam aur exact category rakhne se listing suspend nahi hoti aur sahi search mein upar dikhti hai.',
      hi: 'असली बोर्ड वाला नाम और सही कैटेगरी रखने से दुकान सस्पेंड नहीं होती और सही ग्राहकों को दिखती है।',
      mr: 'बोर्डवरील खरे नाव आणि अचूक श्रेणी दिल्यास प्रोफाइल सस्पेंड होत नाही.',
      ta: 'உண்மையான பலகைப் பெயரும் சரியான பிரிவும் பட்டியலைப் பாதுகாக்கும்.',
      te: 'అసలు బోర్డు పేరు మరియు సరైన కేటగిరీ ఉంటే సస్పెండ్ అవ్వదు.',
      kn: 'ನಿಜವಾದ ಬೋರ್ಡ್ ಹೆಸರು ಮತ್ತು ಸರಿಯಾದ ವಿಭಾಗ ಪ್ರೊಫೈಲ್ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡುತ್ತದೆ.',
    },
    steps: {
      en: [
        'If you haven’t claimed your pin yet, tap "Own this shop? Claim or manage on Google" in MapCheck.',
        'Set Business name strictly to what appears on your physical shop board (skip "near me" or "24x7" tags).',
        'Pick a specific Primary category like "Grocery store" or "Tea store" instead of generic "Store".',
      ],
      hinglish: [
        'Agar profile claimed nahi hai toh MapCheck mein "Own this shop?" par tap karein.',
        'Business name bilkul apne asli shop signboard jaisa rakhein (bina "near me" ya "24x7" ke).',
        'Generic "Store" ki jagah sahi Primary category jaise "Grocery store" ya "Tea store" chunein.',
      ],
      hi: [
        'अगर प्रोफ़ाइल क्लेम नहीं है तो MapCheck में "Own this shop?" लिंक दबाएँ।',
        'नाम बिल्कुल अपनी असली दुकान की पट्टी जैसा रखें।',
        'सही Primary category चुनें (जैसे "Grocery store" या "Tea store")।',
      ],
      mr: [
        'अजून क्लेम केले नसल्यास MapCheck मधील "Own this shop?" वर क्लिक करा.',
        'नाव अगदी दुकानाच्या पाटीप्रमाणे ठेवा.',
        'जनरल "Store" ऐवजी नेमकी श्रेणी निवडा.',
      ],
      ta: [
        'இன்னும் உரிமை கோரவில்லை என்றால் MapCheck-இல் உள்ள இணைப்பைத் தட்டவும்.',
        'பெயர்ப்பலகையில் உள்ள பெயரை மட்டும் இடவும்.',
        'பொதுவான "Store" என்பதற்குப் பதிலாக சரியான பிரிவைத் தேர்ந்தெடுக்கவும்.',
      ],
      te: [
        'ఇంకా క్లెయిమ్ చేయకపోతే MapCheck లోని "Own this shop?" పై ట్యాప్ చేయండి.',
        'బోర్డుపై ఉన్న అసలు పేరు మాత్రమే ఉంచండి.',
        'సాధారణ "Store" కాకుండా ఖచ్చితమైన కేటగిరీ ఎంచుకోండి.',
      ],
      kn: [
        'ಇನ್ನೂ ಕ್ಲೈಮ್ ಮಾಡದಿದ್ದರೆ MapCheck ನಲ್ಲಿ "Own this shop?" ಒತ್ತಿರಿ.',
        'ಬೋರ್ಡ್‌ನಲ್ಲಿರುವ ನಿಜವಾದ ಹೆಸರನ್ನು ಮಾತ್ರ ಇಡಿ.',
        'ಸಾಮಾನ್ಯ "Store" ಬದಲಿಗೆ ನಿಖರ ವಿಭಾಗ ಆರಿಸಿ.',
      ],
    },
    tip: {
      en: 'Only make one big profile change at a time if your listing is new, to avoid triggering automated video re-verification.',
      hinglish: 'Nayi listing mein ek saath bahut saare bade changes na karein taaki dobara video verification na maanga jaye.',
      hi: 'नई लिस्टिंग में एक साथ कई बड़े बदलाव न करें, ताकि दोबारा वीडियो वेरिफिकेशन न माँगा जाए।',
      mr: 'नवीन प्रोफाइलवर एकाच वेळी खूप बदल करू नका.',
      ta: 'புதிய பட்டியலில் ஒரே நேரத்தில் பல பெரிய மாற்றங்களைத் தவிர்க்கவும்.',
      te: 'కొత్త ప్రొఫైల్‌లో ఒకేసారి ఎక్కువ మార్పులు చేయకండి.',
      kn: 'ಹೊಸ ಪಟ್ಟಿಯಲ್ಲಿ ಒಂದೇ ಬಾರಿಗೆ ಹಲವು ದೊಡ್ಡ ಬದಲಾವಣೆ ಮಾಡಬೇಡಿ.',
    },
  },
  reopen: {
    slug: 'reopen',
    title: {
      en: 'How to Fix a Shop Marked "Permanently Closed"',
      hinglish: '"Permanently Closed" Dikh Rahi Shop ko Phir se Open Kaise Karein',
      hi: '"Permanently Closed" दिख रही दुकान को फिर से Open कैसे करें',
      mr: '"Permanently Closed" दिसणारे दुकान पुन्हा Open कसे करावे',
      ta: '"Permanently Closed" என உள்ள கடையை மீண்டும் திறப்பது எப்படி',
      te: '"Permanently Closed" అని ఉన్న షాపును మళ్లీ Open చేయడం ఎలా',
      kn: '"Permanently Closed" ಎಂದು ಇರುವ ಅಂಗಡಿಯನ್ನು ಮತ್ತೆ Open ಮಾಡುವುದು ಹೇಗೆ',
    },
    summary: {
      en: 'Listings marked closed drop out of searches immediately and show a red warning banner to everyone.',
      hinglish: 'Closed dikhne par log dukaan par aana band kar dete hain — isey aap 2 minute mein Open kar sakte hain.',
      hi: 'बंद दिखने पर ग्राहक दुकान पर आना बंद कर देते हैं — इसे तुरंत ठीक किया जा सकता है।',
      mr: 'दुकान बंद दिसल्यास ग्राहक येत नाहीत — हे काही मिनिटांत बदलता येते.',
      ta: 'மூடியதாகத் தெரிந்தால் வாடிக்கையாளர்கள் வர மாட்டார்கள் — உடனே மாற்றலாம்.',
      te: 'మూసి ఉన్నట్లు చూపితే కస్టమర్లు రారు — దీనిని సులభంగా సరిచేయవచ్చు.',
      kn: 'ಮುಚ್ಚಿದೆ ಎಂದು ತೋರಿಸಿದರೆ ಗ್ರಾಹಕರು ಬರುವುದಿಲ್ಲ — ತಕ್ಷಣ ಸರಿಪಡಿಸಬಹುದು.',
    },
    steps: {
      en: [
        'Open Google Maps and tap Your Business Profile -> Edit profile.',
        'Scroll to Business status / Opening status.',
        'Change status from "Permanently closed" or "Temporarily closed" back to "Open with main hours".',
        'Upload 1 recent daylight shopfront photo to help Google confirm the reopening quickly.',
      ],
      hinglish: [
        'Google Maps mein Your Business Profile -> Edit profile kholein.',
        'Business status par scroll karein.',
        'Status ko "Open with main hours" par badalkar Save karein.',
        'Turant confirm karwane ke liye aaj ki ek shopfront photo bhi upload karein.',
      ],
      hi: [
        'Google Maps में Your Business Profile -> Edit profile खोलें।',
        'Business status में जाएँ।',
        'स्थिति को "Open" पर बदलकर Save करें।',
        'तुरंत पुष्टि के लिए आज की एक दुकान फ़ोटो भी अपलोड करें।',
      ],
      mr: [
        'Google Maps मध्ये Business Profile -> Edit profile उघडा.',
        'Business status निवडा आणि "Open" करा.',
        'लगेच पडताळणीसाठी आजचा एक फोटो अपलोड करा.',
      ],
      ta: [
        'Google Maps -> Edit profile பகுதியைத் திறக்கவும்.',
        'Business status என்பதை "Open" என மாற்றவும்.',
        'உடனே உறுதிப்படுத்த இன்றைய கடைப் படம் ஒன்றைச் சேர்க்கவும்.',
      ],
      te: [
        'Google Maps -> Edit profile తెరవండి.',
        'Business status ను "Open" కి మార్చండి.',
        'త్వరగా ఆమోదం కోసం ఈరోజు షాపు ఫోటో ఒకటి పెట్టండి.',
      ],
      kn: [
        'Google Maps -> Edit profile ತೆರೆಯಿರಿ.',
        'Business status ಅನ್ನು "Open" ಎಂದು ಬದಲಿಸಿ.',
        'ತ್ವರಿತ ಪರಿಶೀಲನೆಗಾಗಿ ಇಂದಿನ ಒಂದು ಅಂಗಡಿ ಫೋಟೋ ಸೇರಿಸಿ.',
      ],
    },
    tip: {
      en: 'Wait 15–30 minutes after saving and re-check your shop link on MapCheck to confirm status changed to OPERATIONAL.',
      hinglish: 'Save karne ke 15–30 minute baad MapCheck par dobara check karein ki status Open hua ya nahi.',
      hi: 'बदलाव सेव करने के 15–30 मिनट बाद MapCheck पर फिर से जाँच करें।',
      mr: 'बदल केल्यानंतर 15–30 मिनिटांनी MapCheck वर पुन्हा तपासा.',
      ta: 'மாற்றிய 15–30 நிமிடங்களுக்குப் பிறகு MapCheck-இல் மீண்டும் சரிபார்க்கவும்.',
      te: 'మార్పు చేసిన 15–30 నిమిషాల తర్వాత MapCheck లో మళ్లీ చెక్ చేయండి.',
      kn: 'ಬದಲಾವಣೆಯ 15–30 ನಿಮಿಷಗಳ ನಂತರ MapCheck ನಲ್ಲಿ ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ.',
    },
  },
};
