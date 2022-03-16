import React from "react";
import { getAllFilesFrontmatter } from "../lib/mdx";
import { InferGetStaticPropsType } from "next";
import BlogCard from "../components/BlogCard";
import { sortByDate } from "../lib/mdx-client";

const blog = ({ posts }: InferGetStaticPropsType<typeof getStaticProps>) => {
  return (
    <div className="h-screen bg-slate-900">
      <div className="container mx-auto flex flex-col space-y-7 px-5 pt-36">
        <div className="rounded border-l-4 border-green-500 px-3 text-white">
          <h5 className="font-sans text-4xl font-bold leading-none tracking-tight">
            Blog
          </h5>
        </div>
        <p className="text-xl text-gray-200">
          Writing about web development, technology, and everything in between.
        </p>
        <div className="grid grid-cols-1 gap-4 rounded-xl p-3 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
};

export async function getStaticProps() {
  const blogs = await getAllFilesFrontmatter("blog");
  const posts = sortByDate(blogs);

  return {
    props: { posts },
  };
}

export default blog;
