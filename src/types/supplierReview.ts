export interface ReviewAuthor {
  id: string;
  fullName: string;
  avatar?: string | null;
  company?: {
    companyName: string;
    tradingName?: string | null;
  } | null;
}

export interface ReviewSummary {
  totalReviews: number;
  overallRating: number;
  avgDeliveryScore: number;
  avgQualityScore: number;
  avgExperienceScore: number;
  supplierId?: string;
}

export interface SupplierReview {
  id: string;
  deliveryStatus: string;
  deliveryScore: number;
  qualityScore: number;
  experienceScore: number;
  comment: string;
  createdAt?: string;
  authorId?: string;
  author?: ReviewAuthor;
  supplierId?: string;
}

export interface CreateReviewDto {
  supplierId: string;
  deliveryStatus: string;
  deliveryScore: number;
  qualityScore: number;
  experienceScore: number;
  comment: string;
}
