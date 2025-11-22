'use client';

import { useState } from 'react';
import type { Question, ProductionRecommendation } from '@/lib/types/contentful';
import { AnswerCard } from './AnswerCard';
import { ProductPage } from './ProductPage';

interface QuestionPageProps {
  initialQuestion: Question;
}

export function QuestionPage({ initialQuestion }: QuestionPageProps) {
  const [question, setQuestion] = useState(initialQuestion);
  const [product, setProduct] = useState<ProductionRecommendation | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnswerSelect = async (answer: any) => {
    if (!answer.nextStepRef?.sys.id) return;

    setLoading(true);
    try {
      const questionResponse = await fetch(`/api/question/${answer.nextStepRef.sys.id}`);
      
      if (questionResponse.ok) {
        const nextQuestion = await questionResponse.json();

        if (nextQuestion.question) {
          setQuestion(nextQuestion);
          setProduct(null);
          setLoading(false);
          return;
        }
      }

      const productResponse = await fetch(`/api/product/${answer.nextStepRef.sys.id}`);
      if (!productResponse.ok) throw new Error('Failed to fetch content');
      
      const nextProduct = await productResponse.json();
      setProduct(nextProduct);
    } catch (error) {
      console.error('Error fetching next content:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 p-8 flex items-center justify-center">
        <div className="text-neutral-900 text-xl">Loading...</div>
      </div>
    );
  }

  if (product) {
    return <ProductPage product={product} />;
  }

  return (
    <div className="min-h-screen bg-neutral-50 p-8">
      <div className="container mx-auto max-w-3xl">
        <div className="mb-16 text-center">
          <h1 className="text-3xl font-light text-neutral-900 mb-3">
            {question.title}
          </h1>
          <p className="text-lg text-neutral-600 font-light">
            {question.question}
          </p>
        </div>

        <div className="space-y-3">
          {question.answersCollection.items.map((answer) => (
            <AnswerCard 
              key={answer._id} 
              answer={answer}
              onSelect={handleAnswerSelect}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

