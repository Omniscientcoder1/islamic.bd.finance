"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { blogs } from "@/app/utils/blogs";
import { motion } from "framer-motion";

export default function Blogs() {
  const featuredBlogs = blogs.slice(0, 2);

  return (
    <div className="pt-16">
      <h2 className="text-2xl font-bold mb-4">Blogs</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {featuredBlogs.map((blog, index) => (
          <Link href={`/blog/${blog.id}`} key={blog.id}>
            <motion.div
              className="relative border rounded shadow cursor-pointer overflow-hidden h-64 w-full"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                style={{ objectFit: "cover" }}
              />

              <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-black via-transparent to-transparent">
                <h3 className="text-xl font-semibold text-white">{blog.title}</h3>
                <p className="text-sm text-gray-200">{blog.description}</p>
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
