export interface SocialLinkItem {
  platform: 'Instagram' | 'YouTube' | 'TikTok' | 'Facebook';
  url: string;
}

export interface CreatorProfile {
  id: string;
  nameAr: string;
  nameEn: string;
  initialsAr: string;
  initialsEn: string;
  /** Locally stored, visually verified authentic creator photograph */
  photo?: string;
  /** CSS object-position override for optimal facial framing */
  photoPosition?: string;
  /** Verified official social account URL only */
  socialUrl?: string;
  /** Verified platform label */
  socialPlatform?: 'Instagram' | 'YouTube' | 'TikTok' | 'Facebook';
  /** Multiple verified primary social accounts (when explicitly specified) */
  socialLinks?: SocialLinkItem[];
  /** Editorial specialty label (strictly separated by language) */
  specialtyAr: string;
  specialtyEn: string;
  /** Optional creator bio/description (strictly separated by language) */
  descriptionAr?: string;
  descriptionEn?: string;
}

export const CREATORS: Record<string, CreatorProfile> = {
  'el-zozaat': {
    id: 'el-zozaat',
    nameAr: 'الزوزات',
    nameEn: 'El Zozaat',
    initialsAr: 'زز',
    initialsEn: 'EZ',
    photo: '/assets/media/elzozaat-portrait.jpg',
    photoPosition: 'center 20%',
    socialUrl: 'https://www.instagram.com/elzuzzat/',
    socialPlatform: 'Instagram',
    specialtyAr: 'الترفيه والسفر وأسلوب الحياة',
    specialtyEn: 'Entertainment, Travel & Lifestyle',
  },
  'mohamed-el-hagan': {
    id: 'mohamed-el-hagan',
    nameAr: 'محمد الهجان',
    nameEn: 'Mohamed El Hagan',
    initialsAr: 'مه',
    initialsEn: 'MH',
    photo: '/assets/creators/mohamed-el-hagan.jpg',
    photoPosition: 'center 25%',
    socialLinks: [
      {
        platform: 'Facebook',
        url: 'https://www.facebook.com/MohamedElhaganPromedia',
      },
      {
        platform: 'Instagram',
        url: 'https://www.instagram.com/m.ellhagan',
      },
    ],
    specialtyAr: 'الأعمال والقيادة والسفر والتأثير المجتمعي',
    specialtyEn: 'Business, Travel & Social Impact',
  },
  'karim-el-sayed': {
    id: 'karim-el-sayed',
    nameAr: 'كريم السيد',
    nameEn: 'Kareem El Sayed',
    initialsAr: 'كس',
    initialsEn: 'KS',
    photo: '/assets/creators/karim-el-sayed.jpg',
    photoPosition: 'center 20%',
    socialUrl: 'https://www.youtube.com/@kareemelsayedvlogs',
    socialPlatform: 'YouTube',
    specialtyAr: 'السفر والسياحة والتجارب',
    specialtyEn: 'Travel, Tourism & Experiences',
  },
  'ahmed-badawy': {
    id: 'ahmed-badawy',
    nameAr: 'أحمد بدوي',
    nameEn: 'Ahmed Badawy',
    initialsAr: 'أب',
    initialsEn: 'AB',
    photo: '/assets/creators/ahmed-badawy.jpg',
    photoPosition: 'center 22%',
    socialUrl: 'https://www.youtube.com/@AhmedElbadawy1',
    socialPlatform: 'YouTube',
    specialtyAr: 'السفر والاستكشاف والمغامرات',
    specialtyEn: 'Travel & Exploration',
  },
  'nesma-khedr': {
    id: 'nesma-khedr',
    nameAr: 'نسمة خضر',
    nameEn: 'Nesma Khedr',
    initialsAr: 'نخ',
    initialsEn: 'NK',
    photo: '/assets/creators/nesma-khedr.jpg',
    photoPosition: 'center 22%',
    socialUrl: 'https://www.instagram.com/nesma_khedr_/',
    socialPlatform: 'Instagram',
    specialtyAr: 'السفر والعلاقات وأسلوب الحياة',
    specialtyEn: 'Travel, Relationships & Lifestyle',
  },
  'karim-el-shazly': {
    id: 'karim-el-shazly',
    nameAr: 'كريم الشاذلي',
    nameEn: 'Karim El Shazly',
    initialsAr: 'كش',
    initialsEn: 'KE',
    photo: '/assets/creators/karim-el-shazly.jpg',
    photoPosition: 'center 20%',
    socialUrl: 'https://www.youtube.com/@Karim_Alshazley',
    socialPlatform: 'YouTube',
    specialtyAr: 'الأسرة والإدارة وتطوير المهارات',
    specialtyEn: 'Family, Management & Development',
  },
  'amr-sherif': {
    id: 'amr-sherif',
    nameAr: 'عمرو شريف',
    nameEn: 'Amr Sherif',
    initialsAr: 'عش',
    initialsEn: 'AS',
    photo: '/assets/creators/amr-sherif.jpg',
    photoPosition: 'center 18%',
    socialUrl: 'https://www.youtube.com/@AmrSherif',
    socialPlatform: 'YouTube',
    specialtyAr: 'الطعام وتقييم المطاعم',
    specialtyEn: 'Food & Restaurant Reviews',
  },
  'mohamed-salah': {
    id: 'mohamed-salah',
    nameAr: 'محمد صلاح',
    nameEn: 'Mohamed Salah',
    initialsAr: 'مص',
    initialsEn: 'MS',
    photo: '/assets/creators/mohamed-salah.jpg',
    photoPosition: 'center 20%',
    socialUrl: 'https://www.tiktok.com/@mohamedsalahofficial1',
    socialPlatform: 'TikTok',
    specialtyAr: 'الطعام والمطاعم',
    specialtyEn: 'Food & Restaurants',
  },
  'heikal-twins': {
    id: 'heikal-twins',
    nameAr: 'هيكل توينز',
    nameEn: 'Heikal Twins',
    initialsAr: 'هت',
    initialsEn: 'HT',
    photo: '/assets/creators/heikal-twins.jpg',
    photoPosition: 'center 15%',
    socialUrl: 'https://www.youtube.com/@HekalTwins',
    socialPlatform: 'YouTube',
    specialtyAr: 'الترفيه والكوميديا والتحديات',
    specialtyEn: 'Entertainment, Comedy & Challenges',
  },
  'bebeto': {
    id: 'bebeto',
    nameAr: 'بيبتو',
    nameEn: 'Bebeto',
    initialsAr: 'بب',
    initialsEn: 'BB',
    photo: '/assets/creators/bebeto.jpg',
    photoPosition: 'center 20%',
    socialUrl: 'https://www.youtube.com/@bibito77',
    socialPlatform: 'YouTube',
    specialtyAr: 'الترفيه والكوميديا',
    specialtyEn: 'Entertainment & Comedy',
  },
  'marina': {
    id: 'marina',
    nameAr: 'مارينا',
    nameEn: 'Marina',
    initialsAr: 'مر',
    initialsEn: 'MR',
    photo: '/assets/creators/marina.jpg',
    photoPosition: 'center 20%',
    socialUrl: 'https://www.tiktok.com/@marina_ukranian_girl',
    socialPlatform: 'TikTok',
    specialtyAr: 'السفر والسياحة والتجارب',
    specialtyEn: 'Travel & Experiences',
  },
  'ahmed-karim': {
    id: 'ahmed-karim',
    nameAr: 'أحمد كريم',
    nameEn: 'Ahmed Karim',
    initialsAr: 'أك',
    initialsEn: 'AK',
    photo: '/assets/creators/ahmed-karim.jpg',
    photoPosition: 'center 20%',
    socialUrl: 'https://www.youtube.com/@AhmedKarimoo',
    socialPlatform: 'YouTube',
    specialtyAr: 'الترفيه والكوميديا',
    specialtyEn: 'Entertainment & Comedy',
  },
  'kabro-fawzy': {
    id: 'kabro-fawzy',
    nameAr: 'كيرو فوزي',
    nameEn: 'Kiro Fawzy',
    initialsAr: 'كف',
    initialsEn: 'KF',
    photo: '/assets/creators/kiro-fawzy.jpg',
    photoPosition: 'center 22%',
    socialUrl: 'https://www.instagram.com/kiro_fawzy/',
    socialPlatform: 'Instagram',
    specialtyAr: 'الترفيه والكوميديا',
    specialtyEn: 'Entertainment & Comedy',
  },
  'ali-ghozlan': {
    id: 'ali-ghozlan',
    nameAr: 'علي غزلان',
    nameEn: 'Ali Ghozlan',
    initialsAr: 'عغ',
    initialsEn: 'AG',
    photo: '/assets/creators/ali-ghozlan.jpg',
    photoPosition: 'center 18%',
    socialUrl: 'https://www.youtube.com/@alighozlan1890',
    socialPlatform: 'YouTube',
    specialtyAr: 'القطاع الطبي والأعمال والتعليم',
    specialtyEn: 'Healthcare, Business & Education',
  },
  'ahlam-mohamed-osama': {
    id: 'ahlam-mohamed-osama',
    nameAr: 'أحلام ومحمد أسامة',
    nameEn: 'Ahlam & Mohamed Osama',
    initialsAr: 'أم',
    initialsEn: 'AM',
    photo: '/assets/creators/ahlam-mohamed-osama.jpg',
    photoPosition: 'center 22%',
    socialUrl: 'https://www.tiktok.com/@ahlamadelsobhy2',
    socialPlatform: 'TikTok',
    specialtyAr: 'الأسرة والعلاقات وأسلوب الحياة',
    specialtyEn: 'Family & Lifestyle',
  },
  'amr-olo': {
    id: 'amr-olo',
    nameAr: 'عمرو أولو',
    nameEn: 'Amr Olo',
    initialsAr: 'عأ',
    initialsEn: 'AO',
    photo: '/assets/creators/amr-olo.jpg',
    photoPosition: 'center 20%',
    socialUrl: 'https://www.tiktok.com/@omarelomostafa1',
    socialPlatform: 'TikTok',
    specialtyAr: 'الترفيه والكوميديا',
    specialtyEn: 'Entertainment & Comedy',
  },
  'shad-el-habl': {
    id: 'shad-el-habl',
    nameAr: 'استديوهات شد الحبل',
    nameEn: 'Shad El Habl Studios',
    initialsAr: 'شح',
    initialsEn: 'SH',
    photo: '/assets/creators/shad-el-habl.jpg',
    photoPosition: 'center center',
    socialUrl: 'https://www.tiktok.com/@shadaalhabl',
    socialPlatform: 'TikTok',
    specialtyAr: 'الترفيه والكوميديا',
    specialtyEn: 'Entertainment & Comedy',
  },
  'mahmoud-el-sisy': {
    id: 'mahmoud-el-sisy',
    nameAr: 'محمود السيسي',
    nameEn: 'Mahmoud El Sisy',
    initialsAr: 'مس',
    initialsEn: 'MS',
    photo: '/assets/creators/mahmoud-el-sisy.jpg',
    photoPosition: 'center 18%',
    socialUrl: 'https://www.tiktok.com/@mahmoudalsisiofficial',
    socialPlatform: 'TikTok',
    specialtyAr: 'الترفيه والكوميديا',
    specialtyEn: 'Entertainment & Comedy',
  },
  'kahraba': {
    id: 'kahraba',
    nameAr: 'كهربا',
    nameEn: 'Kahraba',
    initialsAr: 'كه',
    initialsEn: 'KB',
    photo: '/assets/creators/kahraba.jpg',
    photoPosition: 'center 20%',
    socialUrl: 'https://www.tiktok.com/@kahraba931',
    socialPlatform: 'TikTok',
    specialtyAr: 'الترفيه والكوميديا',
    specialtyEn: 'Entertainment & Comedy',
  },
  'tamer-el-gayar': {
    id: 'tamer-el-gayar',
    nameAr: 'تامر الجيار',
    nameEn: 'Tamer El Gayar',
    initialsAr: 'تج',
    initialsEn: 'TG',
    photo: '/assets/creators/tamer-el-gayar.jpg',
    photoPosition: 'center 18%',
    socialUrl: 'https://www.tiktok.com/@tamer.elgayar',
    socialPlatform: 'TikTok',
    specialtyAr: 'الترفيه والطعام',
    specialtyEn: 'Entertainment & Food',
  },
  'mohamed-el-hady': {
    id: 'mohamed-el-hady',
    nameAr: 'محمد الهادي',
    nameEn: 'Mohamed El Hady',
    initialsAr: 'مه',
    initialsEn: 'ME',
    photo: '/assets/creators/mohamed-el-hady.jpg',
    photoPosition: 'center 20%',
    socialUrl: 'https://www.youtube.com/@moeelhady',
    socialPlatform: 'YouTube',
    specialtyAr: 'السفر والسياحة',
    specialtyEn: 'Travel & Tourism',
  },
  'moneim-el-qersh': {
    id: 'moneim-el-qersh',
    nameAr: 'منعم القرش',
    nameEn: 'Moneim El Qersh',
    initialsAr: 'مق',
    initialsEn: 'MQ',
    photo: '/assets/creators/moneim-el-qersh.jpg',
    photoPosition: 'center 18%',
    socialUrl: 'https://www.youtube.com/@MoneimAlqersh',
    socialPlatform: 'YouTube',
    specialtyAr: 'السفر والسياحة',
    specialtyEn: 'Travel & Tourism',
  },
  'asmaa-raouf': {
    id: 'asmaa-raouf',
    nameAr: 'أسماء رؤوف',
    nameEn: 'Asmaa Raouf',
    initialsAr: 'أر',
    initialsEn: 'AR',
    photo: '/assets/creators/asmaa-raouf.jpg',
    photoPosition: 'center 20%',
    socialUrl: 'https://www.youtube.com/@asmaraouf1700',
    socialPlatform: 'YouTube',
    specialtyAr: 'السياحة والتراث والتجارب',
    specialtyEn: 'Tourism & Cultural Heritage',
  },
  'amr-el-agizy': {
    id: 'amr-el-agizy',
    nameAr: 'عمرو العجيزي',
    nameEn: 'Amr El Agizy',
    initialsAr: 'عع',
    initialsEn: 'AA',
    photo: '/assets/creators/amr-el-agizy.jpg',
    photoPosition: 'center 20%',
    socialUrl: 'https://www.youtube.com/@Agizytraveller',
    socialPlatform: 'YouTube',
    specialtyAr: 'السفر والسياحة',
    specialtyEn: 'Travel & Tourism',
  },
  'mahmoud-helail': {
    id: 'mahmoud-helail',
    nameAr: 'محمود هليل',
    nameEn: 'Mahmoud Helail',
    initialsAr: 'مح',
    initialsEn: 'MH',
    photo: '/assets/creators/mahmoud-helail.jpg',
    photoPosition: 'center 15%',
    socialUrl: 'https://www.youtube.com/@mahmoudhelail7967',
    socialPlatform: 'YouTube',
    specialtyAr: 'الأسرة وأسلوب الحياة',
    specialtyEn: 'Family & Lifestyle',
  },
  'ahmed-ibrahim-wife': {
    id: 'ahmed-ibrahim-wife',
    nameAr: 'أحمد إبراهيم وزوجته',
    nameEn: 'Ahmed Ibrahim & Wife',
    initialsAr: 'أإ',
    initialsEn: 'AI',
    photo: '/assets/creators/ahmed-ibrahim-wife.jpg',
    photoPosition: 'center 20%',
    socialUrl: 'https://www.youtube.com/@ahmedwzena',
    socialPlatform: 'YouTube',
    specialtyAr: 'الأسرة والعلاقات',
    specialtyEn: 'Family & Relationships',
  },
  'nadia-el-sayed': {
    id: 'nadia-el-sayed',
    nameAr: 'نادية السيد',
    nameEn: 'Nadia El Sayed',
    initialsAr: 'نس',
    initialsEn: 'NS',
    photo: '/assets/creators/nadia-el-sayed.jpg',
    photoPosition: 'center 18%',
    socialUrl: 'https://www.youtube.com/@Nadiaelsayed',
    socialPlatform: 'YouTube',
    specialtyAr: 'الطعام والمطبخ والوصفات',
    specialtyEn: 'Food, Cooking & Culinary Content',
  },
  'moneesh': {
    id: 'moneesh',
    nameAr: 'منعش',
    nameEn: 'Moneesh',
    initialsAr: 'مع',
    initialsEn: 'MC',
    photo: '/assets/creators/moneesh.jpg',
    photoPosition: 'center 18%',
    socialUrl: 'https://www.youtube.com/@mon3esh',
    socialPlatform: 'YouTube',
    specialtyAr: 'الطعام والمطاعم',
    specialtyEn: 'Food & Restaurants',
  },
  'sara-abdel-salam': {
    id: 'sara-abdel-salam',
    nameAr: 'سارة عبد السلام',
    nameEn: 'Sara Abdel Salam',
    initialsAr: 'سع',
    initialsEn: 'SA',
    photo: '/assets/creators/sara-abdel-salam.jpg',
    photoPosition: 'center 18%',
    socialUrl: 'https://www.instagram.com/sara.abdel.salam.official/',
    socialPlatform: 'Instagram',
    specialtyAr: 'الطعام والمطاعم والوصفات',
    specialtyEn: 'Food, Culinary & Restaurants',
  },
  'mahmoud-zizo': {
    id: 'mahmoud-zizo',
    nameAr: 'محمود زيزو',
    nameEn: 'Mahmoud Zizo',
    initialsAr: 'مز',
    initialsEn: 'MZ',
    photo: '/assets/creators/mahmoud-zizo.jpg',
    photoPosition: 'center 20%',
    socialLinks: [
      {
        platform: 'TikTok',
        url: 'https://www.tiktok.com/@zizo.1907',
      },
      {
        platform: 'YouTube',
        url: 'https://www.youtube.com/@mahmoudzizo1907',
      },
    ],
    specialtyAr: 'الطعام والمطاعم وتجارب الأكل',
    specialtyEn: 'Food & Restaurant Reviews',
    descriptionAr:
      'صانع محتوى متخصص في تجربة الأكلات، واستكشاف المطاعم والكافيهات، ومشاركة مراجعات وتجارب متنوعة للأماكن والأطعمة.',
    descriptionEn:
      'Food content creator specializing in restaurant and café discoveries, food experiences, and reviews of different dining spots.',
  },
  'ahmed-el-shafei': {
    id: 'ahmed-el-shafei',
    nameAr: 'د/ أحمد الشافعي',
    nameEn: 'Dr. Ahmed Elshafey',
    initialsAr: 'أش',
    initialsEn: 'AE',
    photo: '/assets/creators/ahmed-el-shafei.jpg',
    photoPosition: 'center 15%',
    socialUrl: 'https://www.facebook.com/Shafei01',
    socialPlatform: 'Facebook',
    specialtyAr: 'القطاع الطبي والصحي',
    specialtyEn: 'Medical & Healthcare',
  },
};

export const PRIORITY_CREATOR_ORDER = [
  'mohamed-el-hagan',
  'karim-el-shazly',
  'ali-ghozlan',
] as const;

/**
 * Consistent sorting rule across the entire presentation:
 * - Deduplicates creator IDs.
 * - Optional section-level lead creator (`pinFirstId`, e.g. Nesma Khedr in Family & Lifestyle,
 *   Mohamed Salah in Food & Restaurants).
 * - Enforces global top priority order:
 *   1. Mohamed El Hagan -> 2. Karim El Shazly -> 3. Ali Ghozlan
 *   whenever those creators appear, while preserving the relative order of all remaining creators.
 */
export function prioritizeCreatorRoster<T extends string>(
  ids: readonly T[],
  pinFirstId?: T
): T[] {
  const unique = Array.from(new Set(ids));
  const result: T[] = [];

  if (pinFirstId && unique.includes(pinFirstId)) {
    result.push(pinFirstId);
  }

  for (const priorityId of PRIORITY_CREATOR_ORDER) {
    const id = priorityId as T;
    if (unique.includes(id) && !result.includes(id)) {
      result.push(id);
    }
  }

  for (const id of unique) {
    if (!result.includes(id)) {
      result.push(id);
    }
  }

  return result;
}

export const FEATURED_GALLERY_ONE = prioritizeCreatorRoster([
  'mohamed-el-hagan',
  'karim-el-shazly',
  'ali-ghozlan',
  'el-zozaat',
  'karim-el-sayed',
  'ahmed-badawy',
  'nesma-khedr',
  'amr-sherif',
] as const);

export const FEATURED_GALLERY_TWO = prioritizeCreatorRoster([
  'mohamed-salah',
  'heikal-twins',
  'bebeto',
  'marina',
  'ahmed-karim',
  'kabro-fawzy',
  'ahlam-mohamed-osama',
  'amr-olo',
] as const);
