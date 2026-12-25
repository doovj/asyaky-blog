import { useMemo } from "react";
import { GetStaticPaths, GetStaticProps } from "next";
import { getFiles, getFileBySlug } from "../../lib/mdx";
import { getMDXComponent } from "mdx-bundler/client";
import { format } from "date-fns";
import Seo from "../../components/Seo";
import Gambar from "../../components/Gambar";
import clsx from "clsx";

import { BlogType } from "../../lib/frontmatters";
type SingleBlogPageProps = BlogType;

export default function BlogSlug({ code, frontmatter }: SingleBlogPageProps) {
  const Component = useMemo(() => getMDXComponent(code), [code]);

  return (
    <div className="bg-slate-900">
      <Seo
        title={frontmatter.title}
        description={frontmatter.description}
        path={`/blog/${frontmatter.slug}`}
        image={frontmatter.image}
        article={frontmatter}
      />
      <div className="container mx-auto flex">
        <div className="mx-auto my-32 flex max-w-2xl flex-col space-y-10 px-5">
          <div className="flex flex-col space-y-7">
            <h2 className="text-6xl font-black text-white">
              {frontmatter.title}
            </h2>
            <div className="flex items-center space-x-3">
              <p className="rounded-full bg-green-500 px-3 py-1 text-sm text-slate-900">
                {frontmatter.readingTime.text}
              </p>
              <p className="rounded-full bg-green-500 px-3 py-1 text-sm text-slate-900">
                Date :{" "}
                {format(
                  new Date(frontmatter.lastUpdated ?? frontmatter.publishedAt),
                  "MMMM dd, yyyy"
                )}
              </p>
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
          <article
            className={clsx(
              "prose prose-headings:text-white prose-p:text-white prose-blockquote:border-green-500 prose-li:text-white",
              "prose-a:text-green-500 prose-a:no-underline prose-a:transition-all hover:prose-a:text-white hover:prose-a:underline",
              "flex flex-col"
            )}
          >
            {/* Memoized on `code`, so the component identity is stable. */}
            {/* eslint-disable-next-line react-hooks/static-components */}
            <Component />
          </article>
        </div>
      </div>
    </div>
  );
}

// generate all the blogs at build time.

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getFiles("blog");

  return {
    paths: posts.map((p) => ({
      params: {
        slug: p.replace(/\.mdx/, ""),
      },
    })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const post = await getFileBySlug("blog", params?.slug as string);

  return {
    props: { ...post },
  };
};
