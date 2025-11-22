import { fetchGraphQL } from './client';
import type { QuestionCollectionResponse, Question } from '../types/contentful';

const QUESTION_COLLECTION_QUERY = `
  query QuestionCollection($limit: Int) {
    questionCollection(limit: $limit) {
      total
      items {
        _id
        question
        title
        answersCollection(limit: 2) {
          items {
            _id
            nextStepRef {
              ... on ProductionRecommendation {
                sys {
                  id
                }
                _id
              }
              ... on Question {
                sys {
                  id
                }
                _id
              }
            }
            title
            answer
          }
        }
      }
    }
  }
`;

const QUESTION_BY_ID_QUERY = `
  query QuestionById($id: String!) {
    question(id: $id) {
      _id
      question
      title
      answersCollection(limit: 2) {
        items {
          _id
          nextStepRef {
            ... on ProductionRecommendation {
              sys {
                id
              }
              _id
            }
            ... on Question {
              sys {
                id
              }
              _id
            }
          }
          title
          answer
        }
      }
    }
  }
`;

export async function getQuestions(limit = 4) {
  const data = await fetchGraphQL<QuestionCollectionResponse>(
    QUESTION_COLLECTION_QUERY,
    { limit }
  );

  return data.questionCollection;
}

export async function getAllQuestions() {
  const data = await fetchGraphQL<QuestionCollectionResponse>(
    QUESTION_COLLECTION_QUERY,
    { limit: 100 }
  );

  return data.questionCollection;
}

export async function getQuestionById(id: string) {
  const data = await fetchGraphQL<{ question: Question }>(
    QUESTION_BY_ID_QUERY,
    { id }
  );

  return data.question;
}

