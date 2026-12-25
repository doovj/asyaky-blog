import React from "react";
import { getAllFilesFrontmatter } from "../lib/mdx";
import { InferGetStaticPropsType } from "next";
import Seo from "../components/Seo";
import BlogCard from "../components/BlogCard";
import { sortByDate } from "../lib/mdx-client";

const blog = ({ posts }: InferGetStaticPropsType<typeof getStaticProps>) => {
  return (
    <div className="bg-slate-900">
      <Seo
        title="Blog"
        description="Writing about ideas and interesting things I've learned in software development."
        path="/blog"
      />
      <div className="container mx-auto flex min-h-screen flex-col space-y-7 px-8 pt-36 md:px-10">
        <div className="rounded border-l-4 border-green-500 px-3 text-white">
          <h5 className="font-sans text-4xl font-bold leading-none tracking-tight">
            Blog
          </h5>
        </div>
        <p className="text-xl text-gray-200">
          Writing about ideas and interesting things I&apos;ve learned in
          software development.
        </p>
        <div className="grid grid-cols-1 gap-4 rounded-xl md:p-3 lg:grid-cols-2 xl:grid-cols-3">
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
