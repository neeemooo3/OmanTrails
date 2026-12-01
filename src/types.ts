export type Language = 'ar' | 'en';

export type Screen =
  | 'welcome'
  | 'home'
  | 'nature'
  | 'heritage'
  | 'explore'
  | 'map'
  | 'favorites'
  | 'settings'
  | 'details';

export type AttractionCategory = 'nature' | 'heritage';

export type SubCategory =
  | 'mountains'
  | 'valleys'
  | 'caves'
  | 'beaches'
  | 'islands'
  | 'deserts'
  | 'reserves'
  | 'forts'
  | 'museums'
  | 'markets'
  | 'archaeology';

export type GovernorateId =
  | 'muscat'
  | 'dakhiliyah'
  | 'sharqiyah_north'
  | 'sharqiyah_south'
  | 'dhofar'
  | 'musandam'
  | 'batinah_south';

export type SignGesture =
  | 'welcome'
  | 'mountain'
  | 'water'
  | 'fort'
  | 'desert'
  | 'market'
  | 'cave'
  | 'island'
  | 'history'
  | 'sun'
  | 'compass';

export interface SignStep {
  gesture: SignGesture;
  gloss: Record<Language, string>;
  caption: Record<Language, string>;
}

export interface Attraction {
  id: string;
  category: AttractionCategory;
  subCategory: SubCategory;
  governorateId: GovernorateId;
  featured?: boolean;
  imageUrl?: string;
  illustrationVariant?: 'cave' | 'island' | 'turtle' | 'fjord' | 'bahla' | 'museum' | 'frankincense';
  name: Record<Language, string>;
  shortSummary: Record<Language, string>;
  description: Record<Language, string>;
  locationLabel: Record<Language, string>;
  coordinates: {
    lat: number;
    lng: number;
  };
  mapPos: {
    x: number;
    y: number;
  };
  activities: Record<Language, string[]>;
  bestTimeToVisit: Record<Language, string>;
  highlightStat: Record<Language, string>;
  signSequence: SignStep[];
}

export interface AccessibilitySettings {
  fontScale: number; // 0.9, 1, 1.15, 1.3, 1.45
  highContrast: boolean;
  autoSignAvatar: boolean;
  speechRate: number; // 0.8, 1, 1.15
  reduceMotion: boolean;
}
