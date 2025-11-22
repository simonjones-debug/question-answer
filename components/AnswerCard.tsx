'use client';

import type { Answer } from '@/lib/types/contentful';

interface AnswerCardProps {
  answer: Answer;
  onSelect?: (answer: Answer) => void;
}

export function AnswerCard({ answer, onSelect }: AnswerCardProps) {
  return (
    <button
      onClick={() => onSelect?.(answer)}
      className="w-full bg-white rounded-lg p-6 border border-neutral-200 hover:border-neutral-400 hover:shadow-sm transition-all text-left"
    >
      <h3 className="text-base font-medium text-neutral-900 mb-2">
        {answer.title}
      </h3>
      <p className="text-sm text-neutral-600 font-light">{answer.answer}</p>
    </button>
  );
}
