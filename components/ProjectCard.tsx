import React from "react";
import Image from "next/image";
import Link from "next/link";

import TechIcons, { TechListType } from "./TechIcons";

import { ProjectFrontmatter, InjectedMeta } from "../lib/frontmatters";
import { asset } from "../lib/asset";

type ProjectCardProps = {
  project: ProjectFrontmatter & InjectedMeta;
};

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <Link href={`/projects/${project.slug}`} className="block">
      <article className="relative h-96 rounded-xl shadow-lg transition-all hover:cursor-pointer hover:border-4 hover:border-green-500">
        <Image
          src={asset(project.image)}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          alt="cover image"
          className="rounded-xl object-cover"
        />

        <div className="container absolute flex h-full items-center overflow-hidden rounded-xl bg-gray-900 bg-opacity-80">
          <div className="container space-y-6">
            <div className="flex flex-col space-y-3 px-6">
              <h5 className="text-center text-3xl font-black text-white">
                {project.title}
              </h5>
              <p className="text-center text-lg text-gray-200">
                {project.description}
              </p>
            </div>

            <div className="mt-2 flex justify-center">
              <TechIcons
                techs={project.techs.split(",") as Array<TechListType>}
              />
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default ProjectCard;
