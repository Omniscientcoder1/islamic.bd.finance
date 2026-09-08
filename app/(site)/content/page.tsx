import Link from 'next/link';

export default function ContentPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-8">Explore More Content</h1>
      <div className="flex space-x-8">
        <Link href="/blog" className="text-blue-600 underline text-xl">
          Blogs
        </Link>
        <Link href="/news" className="text-blue-600 underline text-xl">
          News
        </Link>
      </div>
    </main>
  );
}
