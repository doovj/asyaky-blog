import React from "react";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";

import { BlogFrontmatter, InjectedMeta } from "../lib/frontmatters";
import { asset } from "../lib/asset";

type BlogCardProps = {
  post: BlogFrontmatter & InjectedMeta;
};

const BlogCard = ({ post }: BlogCardProps) => {
  return (
    <Link href={`/blog/${post.slug}`} className="block">
      <article className="flex h-full flex-col space-y-5 rounded-xl border-2 border-gray-800 bg-slate-900 shadow-lg transition-all hover:scale-105 hover:cursor-pointer">
        <div className="overflow-hidden rounded-t-xl">
          <Image
            src={asset(post.image)}
            width={800}
            height={300}
            sizes="(min-width: 1280px) 33vw, (min-width: 1024px) 50vw, 100vw"
            alt="cover image"
            className="aspect-[8/3] w-full object-cover"
          />
        </div>

        <div className="flex h-24 flex-col space-y-3 px-6">
          <h5 className="text-xl font-black text-white">{post.title}</h5>
          <p className="text-sm text-gray-200">{post.description}</p>
        </div>

        <div className="flex items-center rounded-lg px-5 py-5 text-white">
          <div className="w-6/12">
            <p className="text-sm">
              <span className="italic text-gray-300">
                {format(
                  new Date(post.lastUpdated ?? post.publishedAt),
                  "MMMM dd, yyyy"
                )}
              </span>
            </p>
          </div>
          <div className="w-6/12 space-x-2 text-right">
            {post.tags.split(",").map((tag: string) => (
              <span
                className="rounded-full bg-green-500 px-2 py-1 text-sm"
                key={tag}
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
};

export default BlogCard;
