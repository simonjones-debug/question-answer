import { getQuestionById } from '@/lib/contentful';
import { QuestionPage } from '@/components/QuestionPage';

const ROOT_QUESTION_ID = '42q6h61K2xMYiLQdR0fhnA';

export default async function Home() {
  const question = await getQuestionById(ROOT_QUESTION_ID);

  if (!question) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
        <div className="container mx-auto text-center text-white">
          <h1 className="text-4xl font-bold">Question not found</h1>
        </div>
      </main>
    );
  }

  return <QuestionPage initialQuestion={question} />;
}