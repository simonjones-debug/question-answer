# QA Wizard

A Next.js question and answer wizard powered by Contentful CMS. Users navigate through dynamic questions to receive personalized product recommendations.

## Features

- Dynamic question flow with conditional branching
- Contentful-powered content management
- Product recommendation endpoints
- Clean, minimalist grey-toned UI
- Server-side rendering with Next.js App Router

## Tech Stack

- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- React 18
- Contentful CMS

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Contentful

#### Create a Contentful Space
1. Sign up or log in to [Contentful](https://www.contentful.com/)
2. Create a new space
3. Get your Space ID and API tokens from Settings → API keys

#### Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
CONTENTFUL_SPACE_ID=your_space_id_here
CONTENTFUL_ACCESS_TOKEN=your_delivery_api_token_here
CONTENTFUL_ENVIRONMENT=master
```

For migrations, you'll also need a management token:

```bash
CONTENTFUL_MANAGEMENT_TOKEN=your_management_token_here
```

### 3. Run Contentful Migrations

Create the content models in your Contentful space:

```bash
npm run migrate -- \
  --space-id=$CONTENTFUL_SPACE_ID \
  --management-token=$CONTENTFUL_MANAGEMENT_TOKEN \
  migrations/001-initial-schema.js
```

Or with inline values:

```bash
npm run migrate -- \
  --space-id=your_space_id \
  --management-token=your_token \
  migrations/001-initial-schema.js
```

This creates three content types:
- **Question** - Question nodes with title, question text, and answers
- **Answer** - Answer options with title, answer text, and next step reference
- **Production Recommendation** - Final product recommendations

### 4. Add Content

After running migrations, go to your Contentful space and create:

1. **Product Recommendations** (create these first)
   - Title, Product Name, Product Description

2. **Questions and Answers**
   - Create questions with their associated answers
   - Link answers to either next questions or product recommendations
   - Set one question as your root (starting) question

3. **Update Root Question ID**
   - In `app/page.tsx`, update `ROOT_QUESTION_ID` with your starting question's entry ID

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the wizard.

## Project Structure

```
QAWizard/
├── app/
│   ├── api/
│   │   ├── question/[id]/     # Question API route
│   │   └── product/[id]/      # Product API route
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── QuestionPage.tsx       # Question display & navigation
│   ├── AnswerCard.tsx         # Answer option cards
│   └── ProductPage.tsx        # Product recommendation display
├── lib/
│   ├── contentful/
│   │   ├── client.ts          # GraphQL client
│   │   ├── questions.ts       # Question data access
│   │   ├── products.ts        # Product data access
│   │   └── index.ts
│   └── types/
│       └── contentful.ts      # TypeScript types
├── migrations/
│   └── 001-initial-schema.js  # Contentful content model
└── ...config files
```

## Content Model

### Question
- `title` (Short text) - Display title
- `question` (Long text) - Question text
- `answersCollection` (References) - Array of Answer entries

### Answer
- `title` (Short text) - Answer title
- `answer` (Long text) - Answer description
- `nextStepRef` (Reference) - Link to next Question or ProductionRecommendation

### Production Recommendation
- `title` (Short text) - Recommendation title
- `productName` (Short text) - Product name
- `productDescription` (Long text) - Product details

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run migrate` - Run Contentful migrations

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

Set the environment variables and deploy as a standard Next.js application.

## Migration Notes

- Always test migrations on a development space first
- Keep your management token secure (never commit it)
- Migrations are one-way - create reverse migrations for rollback
- After migration, content must be added manually or via Content Management API

