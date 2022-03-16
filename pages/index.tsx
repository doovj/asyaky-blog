import { getAllFilesFrontmatter, getFeatured } from "../lib/mdx";
import { InferGetStaticPropsType } from "next";
import BlogCard from "../components/BlogCard";
import ProjectCard from "../components/ProjectCard";
import Link from "next/link";

const Home = ({
  featuredPosts,
  featuredProjects,
}: InferGetStaticPropsType<typeof getStaticProps>) => {
  return (
    <div className="bg-slate-900">
      <section id="header">
        <div className="h-screen">
          <div className="container mx-auto items-center py-64">
            <div className="mx-auto pl-24 pr-72">
              <h2 className="font-mono text-3xl font-semibold text-white">
                Hi, I&apos;m Asyaky!
              </h2>
              <h2 className="mt-5 font-mono text-3xl font-extrabold text-white">
                <span className="text-green-500">WEB DEVELOPER</span>
              </h2>
              <p className="mt-5 font-mono text-xl text-white text-opacity-80">
                I work with React Ecosystem, and write to teach people how to
                rebuild and redefine fundamental concepts through mental models.
              </p>
              <div className="mt-5 flex">
                <button className="mr-3 rounded border border-white bg-transparent py-2 px-4 font-mono font-semibold text-green-500 transition-all hover:border-transparent hover:bg-white hover:text-slate-900">
                  Resume
                </button>
                <Link href="/about" passHref>
                  <button className="rounded border border-white bg-transparent py-2 px-4 font-mono font-semibold text-green-500 transition-all hover:border-transparent hover:bg-white hover:text-slate-900">
                    More about me -&gt;
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto flex flex-col space-y-7 px-5">
        <div className="rounded border-l-4 border-green-500 px-3 text-white">
          <h5 className="font-sans text-4xl font-bold leading-none tracking-tight">
            Featured Posts
          </h5>
        </div>
        <p className="text-xl text-gray-200">
          Writing about web development, technology, and everything in between.
        </p>
        <div className="grid grid-cols-1 gap-4 rounded-xl p-3 md:grid-cols-2 lg:grid-cols-3">
          {featuredPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
        <div className="container px-8 text-right">
          <Link href="/blog">
            <a className="font-sans font-semibold text-green-500 hover:underline hover:decoration-green-500">
              More posts &#8594;
            </a>
          </Link>
        </div>
      </section>

      <section className="container mx-auto flex flex-col space-y-7 px-5 pt-20">
        <div className="rounded border-l-4 border-green-500 px-3 text-white">
          <h5 className="font-sans text-4xl font-bold leading-none tracking-tight">
            Featured Projects
          </h5>
        </div>
        <p className="text-xl text-gray-200">
          Some projects that I&apos;m proud of.
        </p>
        <div className="grid grid-cols-1 gap-4 rounded-xl p-3 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <div className="container px-8 text-right">
          <Link href="/projects">
            <a className="font-sans font-semibold text-green-500 hover:underline hover:decoration-green-500">
              More projects &#8594;
            </a>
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
    "dummy-post-1",
    "dummy-post-2",
  ]);
  const featuredProjects = getFeatured(projects, ["allsunday", "pelayansunda"]);

  return {
    props: { featuredPosts, featuredProjects },
  };
}

export default Home;
