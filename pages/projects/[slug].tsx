import { useMemo } from "react";
import Image from "next/image";
import { GetStaticPaths, GetStaticProps } from "next";
import { getFiles, getFileBySlug } from "../../lib/mdx";
import { getMDXComponent } from "mdx-bundler/client";

import { ProjectType } from "../../lib/frontmatters";

export default function ProjectSlug({ code, frontmatter }: ProjectType) {
  const Component = useMemo(() => getMDXComponent(code), [code]);

  return (
    <>
      <div className="container mx-auto flex max-w-6xl">
        <div className="mx-auto my-32 flex max-w-4xl flex-col space-y-10 px-5">
          <div className="flex flex-col space-y-7">
            <h2 className="text-6xl font-black text-gray-800">
              {frontmatter.title}
            </h2>
            <div className="flex items-center space-x-3">
              <p className="rounded-full bg-gray-100 px-3 py-1 text-sm text-purple-500">
                Date : {frontmatter.publishedAt}
              </p>
            </div>
            <div className="overflow-hidden rounded-xl">
              <Image
                src={frontmatter.image}
                width={800}
                height={533}
                layout="responsive"
                alt="cover image"
              />
            </div>
          </div>
          <article className="prose flex flex-col">
            <Component />
          </article>
        </div>
      </div>
    </>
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
