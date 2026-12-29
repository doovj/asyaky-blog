import { getAllFilesFrontmatter, getFeatured } from "../lib/mdx";
import { InferGetStaticPropsType } from "next";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";
import BlogCard from "../components/BlogCard";
import ProjectCard from "../components/ProjectCard";
import Seo from "../components/Seo";
import Link from "next/link";
import Image from "next/image";
import { asset } from "../lib/asset";

const Home = ({
  featuredPosts,
  featuredProjects,
}: InferGetStaticPropsType<typeof getStaticProps>) => {
  const { ref: refHeader, inView: headerIsVisible } = useInView();
  const itemOne = useAnimation();
  const itemTwo = useAnimation();
  const itemThree = useAnimation();
  const buttonOne = useAnimation();
  const buttonTwo = useAnimation();

  useEffect(() => {
    if (headerIsVisible) {
      itemOne.start({
        scale: 1,
        opacity: 1,
        transition: {
          delay: 0.1,
        },
      });
      itemTwo.start({
        scale: 1,
        opacity: 1,
        transition: {
          delay: 0.2,
        },
      });
      itemThree.start({
        scale: 1,
        opacity: 1,
        transition: {
          delay: 0.3,
        },
      });
      buttonOne.start({
        scale: 1,
        opacity: 1,
        transition: {
          delay: 0.4,
        },
      });
      buttonTwo.start({
        scale: 1,
        opacity: 1,
        transition: {
          delay: 0.5,
        },
      });
    }
  });
  return (
    <div className="bg-slate-900">
      <Seo
        description="Personal website of Muhammad Sidik Asyaky, a software engineer based in Indonesia who works mainly on web-based apps."
        path="/"
      />
      <section ref={refHeader}>
        <div className="flex h-screen items-center">
          <div className="container mx-auto items-center">
            <div className="w-full px-8 md:w-10/12 md:pl-28 md:pr-0 lg:w-9/12">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={itemOne}
              >
                <h2 className="font-mono text-3xl font-semibold text-white 2xl:text-6xl">
                  Hi, I&apos;m Asyaky!
                </h2>
              </motion.div>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={itemTwo}
              >
                <h2 className="mt-5 font-mono text-3xl font-extrabold text-white 2xl:text-6xl">
                  <span className="text-green-500">SOFTWARE ENGINEER</span>
                </h2>
              </motion.div>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={itemThree}
              >
                <p className="mt-5 font-mono text-xl text-white text-opacity-80 2xl:text-3xl">
                  <span>I&apos;m a software engineer based in Indonesia (</span>
                  <Image
                    src={asset("/flag_of_indonesia.svg")}
                    alt="Flag of Indonesia"
                    width={25}
                    height={15}
                    className="inline-block h-[15px] w-[25px] align-baseline"
                  />
                  <span>
                    ) who works mainly on web-based apps. This blog is for me to
                    write about things I&apos;ve learned in my career that I
                    consider interesting.
                  </span>
                </p>
              </motion.div>

              <div className="mt-5 flex">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={buttonOne}
                >
                  <Link
                    href="/projects"
                    className="mr-3 inline-block rounded border border-white bg-transparent px-4 py-2 font-mono font-semibold text-green-500 transition-all hover:border-transparent hover:bg-white hover:text-slate-900 2xl:text-2xl"
                  >
                    Portfolio
                  </Link>
                </motion.div>
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={buttonTwo}
                >
                  <Link
                    href="/about"
                    className="inline-block rounded border border-white bg-transparent px-4 py-2 font-mono font-semibold text-green-500 transition-all hover:border-transparent hover:bg-white hover:text-slate-900 2xl:text-2xl"
                  >
                    More about me
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto flex flex-col space-y-7 px-8 md:px-10">
        <div className="rounded border-l-4 border-green-500 px-3 text-white">
          <h5 className="font-sans text-4xl font-bold leading-none tracking-tight">
            Featured Posts
          </h5>
        </div>
        <p className="text-xl text-gray-200">
          Writing about ideas and interesting things I&apos;ve learned in
          software development
        </p>
        <div className="grid grid-cols-1 gap-4 rounded-xl md:p-3 lg:grid-cols-2 xl:grid-cols-3">
          {featuredPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
        <div className="container px-8 text-right">
          <Link
            href="/blog"
            className="font-sans font-semibold text-green-500 hover:underline hover:decoration-green-500"
          >
            Show more posts &#8594;
          </Link>
        </div>
      </section>

      <section className="container mx-auto flex flex-col space-y-7 px-8 pt-20 md:px-10">
        <div className="rounded border-l-4 border-green-500 px-3 text-white">
          <h5 className="font-sans text-4xl font-bold leading-none tracking-tight">
            Featured Projects
          </h5>
        </div>
        <p className="text-xl text-gray-200">Some projects that I worked on.</p>
        <div className="grid grid-cols-1 gap-4 rounded-xl md:grid-cols-2 md:p-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <div className="container px-8 text-right">
          <Link
            href="/projects"
            className="font-sans font-semibold text-green-500 hover:underline hover:decoration-green-500"
          >
            Show all projects &#8594;
          </Link>
        </div>
      </section>
    </div>
  );
};

export async function getStaticProps() {
  const blogs = await getAllFilesFrontmatter("blog");
  const projects = await getAllFilesFrontmatter("projects");

  const featuredPosts = getFeatured(blogs, [
    "hello-world",
    "dummy-post-2",
    "dummy-post-1",
  ]);
  const featuredProjects = getFeatured(projects, ["siperjadin", "allsunday"]);

  return {
    props: { featuredPosts, featuredProjects },
  };
}

export default Home;
