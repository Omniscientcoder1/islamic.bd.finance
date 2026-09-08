import Link from 'next/link';
import { blogs } from '@/app/utils/blogs';

export default function BlogsListingPage() {
  return (
    <main className="p-8 pt-16">
      <h1 className="text-3xl font-bold mb-8">All Blogs</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {blogs.map((blog) => (
          <div key={blog.id} className="border p-4 rounded shadow">
            <img
              src={blog.image}
              alt={blog.title}
              className="mb-2 w-full h-40 object-cover"
            />
            <h3 className="text-xl font-semibold">{blog.title}</h3>
            <p className="text-sm text-gray-600">{blog.description}</p>
            <div className="mt-4">
              <Link href={`/blog/${blog.id}`} className="text-blue-600 underline">
                View Article
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
