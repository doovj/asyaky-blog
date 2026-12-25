import React from "react";
import { getAllFilesFrontmatter } from "../lib/mdx";
import { InferGetStaticPropsType } from "next";
import Seo from "../components/Seo";
import ProjectCard from "../components/ProjectCard";
import { sortByDate } from "../lib/mdx-client";

const projects = ({
  posts,
}: InferGetStaticPropsType<typeof getStaticProps>) => {
  return (
    <div className="bg-slate-900">
      <Seo
        title="Portfolio"
        description="Showcase of web projects built by Muhammad Sidik Asyaky."
        path="/projects"
      />
      <div className="container mx-auto flex min-h-screen flex-col space-y-7 px-8 pt-36 md:px-10">
        <div className="rounded border-l-4 border-green-500 px-3 text-white">
          <h5 className="font-sans text-4xl font-bold leading-none tracking-tight">
            Portfolio
          </h5>
        </div>
        <p className="text-xl text-gray-200">Showcase of some of my works.</p>
        <div className="grid grid-cols-1 gap-4 rounded-xl md:grid-cols-2 md:p-3">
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
