export interface ContentfulSys {
  id: string;
}

export interface ProductionRecommendation {
  sys: ContentfulSys;
  _id: string;
  title: string;
  productName: string;
  productDescription: string;
}

export interface Question {
  sys: ContentfulSys;
  _id: string;
  question: string;
  title: string;
  answersCollection: AnswersCollection;
}

export interface Answer {
  _id: string;
  title: string;
  answer: string;
  nextStepRef?: ProductionRecommendation | Question;
}

export interface AnswersCollection {
  items: Answer[];
}

export interface QuestionCollection {
  total: number;
  items: Question[];
}

export interface QuestionCollectionResponse {
  questionCollection: QuestionCollection;
}

export interface ProductionRecommendationCollection {
  items: ProductionRecommendation[];
}

export interface ProductionRecommendationCollectionResponse {
  productionRecommendationCollection: ProductionRecommendationCollection;
}

