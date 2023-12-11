import clsx from "clsx";
import * as React from "react";
import {
  SiGit,
  SiJavascript,
  SiMarkdown,
  SiNextdotjs,
  SiNodedotjs,
  SiPrettier,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiLaravel,
  SiVuedotjs,
  SiBootstrap,
  SiStrapi,
  SiWordpress,
} from "react-icons/si";

import Tooltip from "./Tooltip";

export type TechListType = keyof typeof techList;

export type TechIconsProps = {
  techs: Array<TechListType>;
} & React.ComponentPropsWithoutRef<"ul">;

export default function TechIcons({ className, techs }: TechIconsProps) {
  return (
    <ul className={clsx(className, "flex gap-3")}>
      {techs.map((tech) => {
        if (!techList[tech]) return;

        const current = techList[tech];

        return (
          <Tooltip key={current.name} content={<p>{current.name}</p>}>
            <li className="text-3xl text-gray-200">
              <current.icon />
            </li>
          </Tooltip>
        );
      })}
    </ul>
  );
}

const techList = {
  react: {
    icon: SiReact,
    name: "React",
  },
  nextjs: {
    icon: SiNextdotjs,
    name: "Next.js",
  },
  tailwindcss: {
    icon: SiTailwindcss,
    name: "Tailwind CSS",
  },
  javascript: {
    icon: SiJavascript,
    name: "JavaScript",
  },
  typescript: {
    icon: SiTypescript,
    name: "TypeScript",
  },
  nodejs: {
    icon: SiNodedotjs,
    name: "Node.js",
  },
  mdx: {
    icon: SiMarkdown,
    name: "MDX",
  },
  prettier: {
    icon: SiPrettier,
    name: "Prettier",
  },
  git: {
    icon: SiGit,
    name: "Git",
  },
  bootstrap: {
    icon: SiBootstrap,
    name: "Bootstrap",
  },
  laravel: {
    icon: SiLaravel,
    name: "Laravel",
  },
  strapi: {
    icon: SiStrapi,
    name: "Strapi",
  },
  vue: {
    icon: SiVuedotjs,
    name: "Vue.js",
  },
  wordpress: {
    icon: SiWordpress,
    name: "Wordpress",
  },
};
