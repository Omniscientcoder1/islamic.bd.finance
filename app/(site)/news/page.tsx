import Link from 'next/link';
import { news } from '@/app/utils/news';

export default function NewsListingPage() {
  return (
    <main className="p-8 pt-16">
      <h1 className="text-3xl font-bold mb-8">All News</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {news.map((item) => (
          <div key={item.id} className="border p-4 rounded shadow">
            <img
              src={item.image}
              alt={item.title}
              className="mb-2 w-full h-40 object-cover"
            />
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="text-sm text-gray-600">{item.description}</p>
            <div className="mt-4">
              <Link href={`/news/${item.id}`} className="text-blue-600 underline">
                View Article
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
