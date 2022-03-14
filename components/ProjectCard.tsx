import React from "react";
import Image from "next/image";
import Link from "next/link";

import { ProjectFrontmatter, InjectedMeta } from "../lib/frontmatters";

type ProjectCardProps = {
  project: ProjectFrontmatter & InjectedMeta;
};

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <Link href={`/projects/${project.slug}`} passHref>
      <article className="flex flex-col space-y-5 rounded-xl border-2 border-gray-800 bg-slate-900 shadow-lg transition-all hover:scale-105 hover:cursor-pointer">
        <div className="overflow-hidden rounded-t-xl">
          <Image
            src={project.image}
            width={800}
            height={300}
            layout="responsive"
            alt="cover image"
            objectFit="cover"
          />
        </div>

        <div className="flex h-24 flex-col space-y-3 px-6">
          <h5 className="text-xl font-black text-white">{project.title}</h5>
          <p className="text-sm text-gray-200">{project.description}</p>
        </div>

        <div className="flex justify-end space-x-2 rounded-lg py-5 px-5 text-white">
          {project.techs.split(",").map((tag: string) => (
            <span
              className="rounded-full bg-green-500 px-2 py-1 text-sm"
              key={tag}
            >
              #{tag}
            </span>
          ))}
        </div>
      </article>
    </Link>
  );
};

export default ProjectCard;
