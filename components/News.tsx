// "use client";

// import React from "react";
// import Link from "next/link";
// import { news } from "@/app/utils/news";
// import { motion } from "framer-motion";

// export default function News() {
//   const featuredNews = news.slice(0, 2);

//   return (
//     <div className="pt-16">
//       <h2 className="text-2xl font-bold mb-4">News</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         {featuredNews.map((item, index) => (
//           <Link href={`/news/${item.id}`} key={item.id}>
//             <motion.div
//               className="border p-4 rounded shadow cursor-pointer"
//               initial={{ opacity: 0, x: 50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//             >
//               <img
//                 src={item.image}
//                 alt={item.title}
//                 className="mb-2 w-full h-40 object-cover"
//               />
//               <h3 className="text-xl font-semibold">{item.title}</h3>
//               <p className="text-sm text-gray-600">{item.description}</p>
//             </motion.div>
//           </Link>
//         ))}
//       </div>
//       <div className="mt-4 flex justify-center">
//         <Link href="/content" className="text-blue-600 underline font-semibold">
//           Read More
//         </Link>
//       </div>
//     </div>
//   );
// }

"use client";

import React from "react";
import Link from "next/link";
import { news } from "@/app/utils/news";
import { motion } from "framer-motion";

export default function News() {
  const featuredNews = news.slice(0, 2);

  return (
    <div className="pt-16">
      <h2 className="text-2xl font-bold mb-4">News</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {featuredNews.map((item, index) => (
          <Link href={`/news/${item.id}`} key={item.id}>
            <motion.div
              className="relative border rounded shadow cursor-pointer overflow-hidden h-64"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />

              {/* Text Overlay (optional) */}
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white p-4">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-sm">{item.description}</p>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
      <div className="mt-4 flex justify-center">
        <Link href="/content" className="text-blue-600 underline font-semibold">
          Read More
        </Link>
      </div>
    </div>
  );
}
