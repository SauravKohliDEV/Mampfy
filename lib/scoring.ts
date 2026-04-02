import type { Restaurant, ScoreBreakdown, TesterRank } from "@/types";

export const TESTER_RANK_WEIGHTS: Record<TesterRank, number> = {
  Explorer: 1,
  Scout: 2,
  Connoisseur: 3,
  Expert: 4,
  Elite: 5,
};

export function calculateTesterScore(
  reviews: Restaurant["testerReviews"]
): number {
  if (reviews.length === 0) return 0;

  let weightedSum = 0;
  let totalWeight = 0;

  for (const review of reviews) {
    const weight = TESTER_RANK_WEIGHTS[review.rank];
    weightedSum += review.score * weight;
    totalWeight += weight;
  }

  // WeightedAvg is 0-10, multiply by 10 for 0-100
  return (weightedSum / totalWeight) * 10;
}

export function calculateCommunityScore(
  thumbsUp: number,
  thumbsDown: number
): number {
  const total = thumbsUp + thumbsDown;
  if (total === 0) return 50; // neutral default

  const ratio = thumbsUp / total;

  // Apply confidence blend for low vote counts (min 50 for full confidence)
  if (total < 50) {
    const confidence = total / 50;
    // Blend toward 50 (neutral) for low confidence
    return ratio * 100 * confidence + 50 * (1 - confidence);
  }

  return ratio * 100;
}

export function calculateGoogleScore(googleRating: number): number {
  return (googleRating / 5) * 100;
}

export function calculateMampfyScore(restaurant: Restaurant): ScoreBreakdown {
  const hasTesterReviews = restaurant.testerReviews.length > 0;

  const testerScore = calculateTesterScore(restaurant.testerReviews);
  const communityScore = calculateCommunityScore(
    restaurant.communityVotes.thumbsUp,
    restaurant.communityVotes.thumbsDown
  );
  const googleScore = calculateGoogleScore(restaurant.googleInfo.rating);

  let testerWeight: number;
  let communityWeight: number;
  let googleWeight: number;

  if (!hasTesterReviews) {
    // No tester reviews: Community 50%, Google 50%
    testerWeight = 0;
    communityWeight = 0.5;
    googleWeight = 0.5;
  } else {
    testerWeight = 0.6;
    communityWeight = 0.25;
    googleWeight = 0.15;
  }

  let finalScore =
    testerScore * testerWeight +
    communityScore * communityWeight +
    googleScore * googleWeight;

  // Confidence blend: if total data points < 10, blend 30% toward GoogleScore
  const totalDataPoints =
    restaurant.testerReviews.length +
    (restaurant.communityVotes.thumbsUp + restaurant.communityVotes.thumbsDown >
    10
      ? 5
      : 0);

  if (totalDataPoints < 10) {
    finalScore = finalScore * 0.7 + googleScore * 0.3;
  }

  return {
    testerScore,
    communityScore,
    googleScore,
    testerWeight,
    communityWeight,
    googleWeight,
    finalScore: Math.round(Math.min(100, Math.max(0, finalScore))),
  };
}

export function getScoreColor(score: number): string {
  if (score >= 90) return "text-emerald-500";
  if (score >= 80) return "text-teal-500";
  if (score >= 70) return "text-blue-500";
  if (score >= 60) return "text-yellow-500";
  return "text-orange-500";
}

export function getScoreColorHex(score: number): string {
  if (score >= 90) return "#10B981"; // emerald-500
  if (score >= 80) return "#14B8A6"; // teal-500
  if (score >= 70) return "#3B82F6"; // blue-500
  if (score >= 60) return "#EAB308"; // yellow-500
  return "#F97316"; // orange-500
}

export function getScoreBgColor(score: number): string {
  if (score >= 90) return "bg-emerald-50 border-emerald-200";
  if (score >= 80) return "bg-teal-50 border-teal-200";
  if (score >= 70) return "bg-blue-50 border-blue-200";
  if (score >= 60) return "bg-yellow-50 border-yellow-200";
  return "bg-orange-50 border-orange-200";
}

export function getScoreLabel(score: number): string {
  if (score >= 90) return "Ausgezeichnet";
  if (score >= 80) return "Sehr gut";
  if (score >= 70) return "Gut";
  if (score >= 60) return "Befriedigend";
  return "Ausbaufähig";
}

export function getRankLabel(rank: TesterRank): string {
  return rank;
}

export function getRankColor(rank: TesterRank): string {
  switch (rank) {
    case "Explorer":
      return "bg-slate-100 text-slate-700";
    case "Scout":
      return "bg-blue-100 text-blue-700";
    case "Connoisseur":
      return "bg-purple-100 text-purple-700";
    case "Expert":
      return "bg-amber-100 text-amber-700";
    case "Elite":
      return "bg-orange-100 text-orange-700";
  }
}

export function getBadgeConfig(badge: string): {
  icon: string;
  label: string;
  color: string;
} {
  switch (badge) {
    case "Mampfy Pick":
      return {
        icon: "⭐",
        label: "Mampfy Pick",
        color: "bg-yellow-400 text-yellow-900",
      };
    case "Stadt Favorit":
      return {
        icon: "🏆",
        label: "Stadt Favorit",
        color: "bg-amber-500 text-white",
      };
    case "Hidden Gem":
      return {
        icon: "💎",
        label: "Hidden Gem",
        color: "bg-cyan-500 text-white",
      };
    case "Im Trend":
      return {
        icon: "🔥",
        label: "Im Trend",
        color: "bg-orange-500 text-white",
      };
    default:
      return { icon: "•", label: badge, color: "bg-gray-200 text-gray-700" };
  }
}
