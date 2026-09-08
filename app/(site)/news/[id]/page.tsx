// import { news } from "@/app/utils/news";
// import { notFound } from "next/navigation";

// interface NewsPageProps {
//   params: { id: string };
// }

// export default function NewsDetailPage({ params }: NewsPageProps) {
//   const item = news.find((n) => n.id === params.id);

//   if (!item) {
//     return notFound();
//   }

//   return (
//     <main className="p-8 pt-16">
//       <h1 className="text-3xl font-bold mb-4">{item.title}</h1>
//       {/* <img
//         src={item.image}
//         alt={item.title}
//         className="mb-4 w-full max-w-lg object-cover"
//       /> */}
//       <div className="relative" style={{ height: "80vh" }}>
//         <iframe
//           src={item.externalUrl}
//           title={item.title}
//           className="w-full h-full border-0"
//         ></iframe>
//       </div>
//     </main>
//   );
// }
import { news } from "@/app/utils/news";
import { notFound } from "next/navigation";

// Define the props type with `params` and ensure it matches Next.js expectations
interface NewsPageProps {
  params: Promise<{ id: string }>; // Align with Next.js expectations for dynamic routes
}

// Page component for dynamic route
export default async function NewsDetailPage({ params }: NewsPageProps) {
  const resolvedParams = await params; // Resolve params as it's a Promise
  const item = news.find((n) => n.id === resolvedParams.id);

  if (!item) {
    return notFound();
  }

  return (
    <main className="p-8 pt-16">
      <h1 className="text-3xl font-bold mb-4">{item.title}</h1>
      <div className="relative" style={{ height: "80vh" }}>
        <iframe
          src={item.externalUrl}
          title={item.title}
          className="w-full h-full border-0"
        ></iframe>
      </div>
    </main>
  );
}

// Generate static paths for the dynamic route
export async function generateStaticParams(): Promise<{ id: string }[]> {
  return news.map((item) => ({ id: item.id }));
}

// Optionally add metadata generation for SEO
export async function generateMetadata({ params }: NewsPageProps) {
  const resolvedParams = await params; // Resolve params as it's a Promise
  const item = news.find((n) => n.id === resolvedParams.id);

  if (!item) {
    return {
      title: "News Not Found",
    };
  }

  return {
    title: item.title,
    description: `Read about ${item.title}`,
  };
}
