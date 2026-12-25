import { useMemo } from "react";
import { GetStaticPaths, GetStaticProps } from "next";
import { getFiles, getFileBySlug } from "../../lib/mdx";
import { getMDXComponent } from "mdx-bundler/client";
import { format } from "date-fns";
import React from "react";
import clsx from "clsx";
import MDXComponents from "../../components/MDXcomponents";

import TechIcons, { TechListType } from "../../components/TechIcons";
import { ProjectType } from "../../lib/frontmatters";
import Seo from "../../components/Seo";
import Gambar from "../../components/Gambar";

export default function ProjectSlug({ code, frontmatter }: ProjectType) {
  const Component = useMemo(() => getMDXComponent(code), [code]);

  return (
    <div className="bg-slate-900">
      <Seo
        title={frontmatter.title}
        description={frontmatter.description}
        path={`/projects/${frontmatter.slug}`}
        image={frontmatter.image}
        article={frontmatter}
      />
      <div className="container mx-auto flex">
        <div className="mx-auto my-32 flex max-w-2xl flex-col space-y-10 px-5">
          <div className="flex flex-col space-y-7">
            <h2 className="text-center text-6xl font-black text-white">
              {frontmatter.title}
            </h2>
            <div className="flex items-center justify-between space-x-3">
              <p className="rounded-full bg-green-500 px-3 py-1 text-sm text-slate-900">
                Release :{" "}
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
                height={500}
                alt="cover image"
              />
            </div>
          </div>
          <article
            className={clsx(
              "prose prose-headings:text-white prose-p:text-white prose-blockquote:border-green-500 prose-li:text-white",
              "prose-a:text-green-500 prose-a:no-underline prose-a:transition-all hover:prose-a:text-white hover:prose-a:underline",
              "flex flex-col"
            )}
          >
            {/* Memoized on `code`, so the component identity is stable. */}
            {/* eslint-disable-next-line react-hooks/static-components */}
            <Component components={{ ...MDXComponents }} />
          </article>
          <div>
            <h2 className="pb-6 text-2xl font-bold text-white">
              Technologies used
            </h2>
            <TechIcons
              techs={frontmatter.techs.split(",") as Array<TechListType>}
            />
          </div>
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
