import type { ProductionRecommendation } from '@/lib/types/contentful';

interface ProductPageProps {
  product: ProductionRecommendation;
}

export function ProductPage({ product }: ProductPageProps) {
  return (
    <div className="min-h-screen bg-neutral-50 p-8">
      <div className="container mx-auto max-w-2xl">
        <div className="bg-white rounded-lg p-12 border border-neutral-200">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-light text-neutral-900 mb-2">
              {product.title}
            </h1>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-sm font-medium text-neutral-500 uppercase tracking-wide mb-2">
                Product Name
              </h2>
              <p className="text-xl text-neutral-900 font-light">
                {product.productName}
              </p>
            </div>

            <div>
              <h2 className="text-sm font-medium text-neutral-500 uppercase tracking-wide mb-2">
                Description
              </h2>
              <p className="text-base text-neutral-700 leading-relaxed font-light">
                {product.productDescription}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

