import React from "react";
import { getAllFilesFrontmatter } from "../lib/mdx";
import { InferGetStaticPropsType } from "next";
import ProjectCard from "../components/ProjectCard";
import { sortByDate } from "../lib/mdx-client";

const projects = ({
  posts,
}: InferGetStaticPropsType<typeof getStaticProps>) => {
  return (
    <div className="bg-slate-900">
      <div className="container mx-auto flex flex-col space-y-7 px-5 pt-36">
        <div className="rounded border-l-4 border-green-500 px-3 text-white">
          <h5 className="font-sans text-4xl font-bold leading-none tracking-tight">
            Portfolio
          </h5>
        </div>
        <p className="text-xl text-gray-200">Showcase of all my works.</p>
        <div className="grid grid-cols-1 gap-4 rounded-xl p-3 md:grid-cols-2">
          {posts.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <div className="container px-8 text-right"></div>
      </div>
    </div>
  );
};

export async function getStaticProps() {
  const projects = await getAllFilesFrontmatter("projects");
  const posts = sortByDate(projects);

  return {
    props: { posts },
  };
}

export default projects;
