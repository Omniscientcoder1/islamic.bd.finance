// import { blogs } from "@/app/utils/blogs";
// import { notFound } from "next/navigation";

// interface BlogPageProps {
//   params: { id: string };
// }

// export default function BlogDetailPage({ params }: BlogPageProps) {
//   const blog = blogs.find((b) => b.id === params.id);

//   if (!blog) {
//     return notFound();
//   }

//   return (
//     <main className="p-8 pt-16">
//       <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
//       {/* <img
//         src={blog.image}
//         alt={blog.title}
//         className="mb-4 w-full max-w-lg object-cover"
//       /> */}
//       <div className="relative" style={{ height: "80vh" }}>
//         <iframe
//           src={blog.externalUrl}
//           title={blog.title}
//           className="w-full h-full border-0"
//         ></iframe>
//       </div>
//     </main>
//   );
// }

import { blogs } from "@/app/utils/blogs";
import { notFound } from "next/navigation";

interface BlogPageProps {
  params: Promise<{ id: string }>;
}

export default async function BlogDetailPage({ params }: BlogPageProps) {
  const resolvedParams = await params;
  const blog = blogs.find((b) => b.id === resolvedParams.id);

  if (!blog) {
    return notFound();
  }

  return (
    <main className="p-8 pt-16">
      <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
      <div className="relative" style={{ height: "80vh" }}>
        <iframe
          src={blog.externalUrl}
          title={blog.title}
          className="w-full h-full border-0"
        ></iframe>
      </div>
    </main>
  );
}

