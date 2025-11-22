import { fetchGraphQL } from './client';
import type { ProductionRecommendationCollectionResponse, ProductionRecommendation } from '../types/contentful';

const PRODUCTION_RECOMMENDATION_COLLECTION_QUERY = `
  query ProductionRecommendationCollection {
    productionRecommendationCollection {
      items {
        _id
        title
        productName
        productDescription
      }
    }
  }
`;

const PRODUCTION_RECOMMENDATION_BY_ID_QUERY = `
  query ProductionRecommendationById($id: String!) {
    productionRecommendation(id: $id) {
      _id
      title
      productName
      productDescription
    }
  }
`;

export async function getProductionRecommendations() {
  const data = await fetchGraphQL<ProductionRecommendationCollectionResponse>(
    PRODUCTION_RECOMMENDATION_COLLECTION_QUERY
  );

  return data.productionRecommendationCollection;
}

export async function getProductionRecommendationById(id: string) {
  const data = await fetchGraphQL<{ productionRecommendation: ProductionRecommendation }>(
    PRODUCTION_RECOMMENDATION_BY_ID_QUERY,
    { id }
  );

  return data.productionRecommendation;
}

