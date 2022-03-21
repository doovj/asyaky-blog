import clsx from "clsx";
import * as React from "react";
import {
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

import Tooltip from "./Tooltip";

const Techstack = () => {
  return (
    <div className="flex space-x-2 md:space-x-4">
      {stacks.map((tech) => (
        <Tooltip key={tech.id} content={<p>{tech.tooltip}</p>}>
          <tech.icon
            key={tech.id}
            className={clsx(
              "h-10 w-10",
              "text-gray-200 hover:text-green-500",
              "transition-colors"
            )}
          />
        </Tooltip>
      ))}
    </div>
  );
};

const stacks = [
  {
    id: "nextjs",
    icon: SiNextdotjs,
    tooltip: (
      <>
        <a
          className="text-green-500 transition-colors hover:text-white"
          target="_blank"
          rel="noreferrer noopener"
          href="https://nextjs.org"
        >
          Next.js
        </a>
      </>
    ),
  },
  {
    id: "react",
    icon: SiReact,
    tooltip: (
      <>
        <a
          className="text-green-500 transition-colors hover:text-white"
          target="_blank"
          rel="noreferrer noopener"
          href="https://reactjs.org/"
        >
          React
        </a>
      </>
    ),
  },
  {
    id: "typescript",
    icon: SiTypescript,
    tooltip: (
      <>
        <a
          className="text-green-500 transition-colors hover:text-white"
          target="_blank"
          rel="noreferrer noopener"
          href="https://www.typescriptlang.org/"
        >
          TypeScript
        </a>
      </>
    ),
  },
  {
    id: "tailwind",
    icon: SiTailwindcss,
    tooltip: (
      <>
        <a
          className="text-green-500 transition-colors hover:text-white"
          target="_blank"
          rel="noreferrer noopener"
          href="https://tailwindcss.com/"
        >
          Tailwind CSS
        </a>
      </>
    ),
  },
];

export default Techstack;
