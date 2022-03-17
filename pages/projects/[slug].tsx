import { useMemo } from "react";
import { GetStaticPaths, GetStaticProps } from "next";
import { getFiles, getFileBySlug } from "../../lib/mdx";
import { getMDXComponent } from "mdx-bundler/client";
import { format } from "date-fns";
import React from "react";

import TechIcons, { TechListType } from "../../components/TechIcons";
import { ProjectType } from "../../lib/frontmatters";
import Gambar from "../../components/Gambar";

export default function ProjectSlug({ code, frontmatter }: ProjectType) {
  const Component = useMemo(() => getMDXComponent(code), [code]);

  return (
    <div className="bg-slate-900">
      <div className="container mx-auto flex max-w-6xl">
        <div className="mx-auto my-32 flex max-w-4xl flex-col space-y-10 px-5">
          <div className="flex flex-col space-y-7">
            <h2 className="text-center text-6xl font-black text-white">
              {frontmatter.title}
            </h2>
            <div className="flex items-center justify-between space-x-3">
              <p className="rounded-full bg-green-500 px-3 py-1 text-sm text-slate-900">
                Release Date :{" "}
                {format(
                  new Date(frontmatter.lastUpdated ?? frontmatter.publishedAt),
                  "MMMM dd, yyyy"
                )}
              </p>
              <TechIcons
                techs={frontmatter.techs.split(",") as Array<TechListType>}
              />
            </div>
            <div className="overflow-hidden rounded-xl">
              <Gambar
                url={frontmatter.image}
                width={800}
                height={533}
                alt="cover image"
              />
            </div>
          </div>
          <article className="prose flex flex-col prose-headings:text-white prose-p:text-white">
            <Component />
          </article>
        </div>
      </div>
    </div>
  );
}

// generate all the blogs at build time.

export const getStaticPaths: GetStaticPaths = async () => {
  const projects = await getFiles("projects");

  return {
    paths: projects.map((p) => ({
      params: {
        slug: p.replace(/\.mdx/, ""),
      },
    })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const project = await getFileBySlug("projects", params?.slug as string);

  return {
    props: { ...project },
  };
};
