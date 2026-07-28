import type { SupplierReview } from '../types/supplierReview';

export const MOCK_SUPPLIER_REVIEWS: SupplierReview[] = [
  {
    id: '1',
    deliveryStatus: 'Delivered on time',
    deliveryScore: 9,
    qualityScore: 9,
    experienceScore: 9,
    comment: 'Excellent quality produce fresh and well packaged. Delivery was on time.',
  },
  {
    id: '2',
    deliveryStatus: 'Delivered with slight delay',
    deliveryScore: 7,
    qualityScore: 8,
    experienceScore: 7,
    comment: 'Good quality, but the delay affected my plans.',
  },
  {
    id: '3',
    deliveryStatus: 'Not delivered as promised',
    deliveryScore: 4,
    qualityScore: 5,
    experienceScore: 5,
    comment: 'Poor service, items were missing upon arrival.',
  },
  {
    id: '4',
    deliveryStatus: 'Delivered early',
    deliveryScore: 10,
    qualityScore: 9,
    experienceScore: 10,
    comment: 'Very pleased with the service and quality of products.',
  },
];
