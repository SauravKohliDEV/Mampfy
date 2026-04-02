export type TesterRank = "Explorer" | "Scout" | "Connoisseur" | "Expert" | "Elite";

export type BadgeType = "Mampfy Pick" | "Stadt Favorit" | "Hidden Gem" | "Im Trend";

export type PriceLevel = "€" | "€€" | "€€€" | "€€€€";

export type Category =
  | "Italienisch"
  | "Japanisch"
  | "Türkisch"
  | "Burger"
  | "Pizza"
  | "Sushi"
  | "Deutsch"
  | "Indisch"
  | "Mexikanisch"
  | "Vietnamesisch"
  | "Griechisch"
  | "Chinesisch"
  | "Französisch"
  | "International"
  | "Bayrisch";

export type City =
  | "Berlin"
  | "München"
  | "Hamburg"
  | "Frankfurt"
  | "Köln"
  | "Stuttgart";

export interface TesterReview {
  id: string;
  rank: TesterRank;
  score: number; // 0-10
  comment: string;
  date: string;
  reviewerAlias: string;
}

export interface CommunityVotes {
  thumbsUp: number;
  thumbsDown: number;
}

export interface GoogleInfo {
  rating: number; // 0-5
  reviewCount: number;
  placeUrl?: string;
}

export interface OpeningHours {
  monday?: string;
  tuesday?: string;
  wednesday?: string;
  thursday?: string;
  friday?: string;
  saturday?: string;
  sunday?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  category: Category;
  city: City;
  priceLevel: PriceLevel;
  description: string;
  address: string;
  phone?: string;
  website?: string;
  imageUrl: string;
  badges: BadgeType[];
  mampfyScore: number;
  testerReviews: TesterReview[];
  communityVotes: CommunityVotes;
  googleInfo: GoogleInfo;
  openingHours: OpeningHours;
  addedDate: string;
}

export interface ScoreBreakdown {
  testerScore: number;
  communityScore: number;
  googleScore: number;
  testerWeight: number;
  communityWeight: number;
  googleWeight: number;
  finalScore: number;
}
