// // app/products/category/[category]/page.tsx
// import ProductGrid from '@/components/Products/ProductGrid';

// const CategoryPage = ({ params }: { params: { category: string } }) => {
//   const { category } = params;

//   // Map category parameter to display titles
//   const categoryTitle = category === 'category1' 
//     ? 'Islamic Deposit Products' 
//     : category === 'category2' 
//     ? 'Islamic Investment Products' 
//     : 'Products';

//   return (
//     <div className="pt-24 p-8">
//       <h2 className="text-3xl font-bold mb-8">{categoryTitle}</h2>
//       <ProductGrid category={category} />
//     </div>
//   );
// };

// export default CategoryPage;

import ProductGrid from '@/components/Products/ProductGrid';

interface CategoryPageProps {
  params: Promise<{ category: string }>; // Align params type with Next.js PageProps
}

const CategoryPage = async ({ params }: CategoryPageProps) => {
  const resolvedParams = await params; // Resolve params since it's a Promise
  const { category } = resolvedParams;

  // Map category parameter to display titles
  const categoryTitle =
    category === 'category1'
      ? 'Islamic Deposit Products'
      : category === 'category2'
      ? 'Islamic Investment Products'
      : 'Products';

  return (
    <div className="pt-24 p-8">
      <h2 className="text-3xl font-bold mb-8">{categoryTitle}</h2>
      <ProductGrid category={category} />
    </div>
  );
};

export default CategoryPage;

// Generate static paths for dynamic routes
export async function generateStaticParams(): Promise<{ category: string }[]> {
  return [
    { category: 'category1' },
    { category: 'category2' },
  ];
}

// Metadata generation for SEO
export async function generateMetadata({ params }: CategoryPageProps) {
  const resolvedParams = await params; // Resolve params
  const { category } = resolvedParams;

  const title =
    category === 'category1'
      ? 'Islamic Deposit Products'
      : category === 'category2'
      ? 'Islamic Investment Products'
      : 'Products';

  return {
    title,
    description: `Explore our range of ${title}.`,
  };
}
