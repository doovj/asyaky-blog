import Link from "next/link";
import React from "react";

type NavProps = {
  title: string;
  href: string;
  updatedCanvas?: any;
};

const NavItem = ({ title, href, updatedCanvas }: NavProps) => {
  return (
    <li className="pb-10 lg:pb-0">
      <Link href={href} passHref>
        <a
          className="cursor-pointer font-fredoka text-lg text-white transition-colors hover:text-green-500 hover:text-opacity-90"
          {...(updatedCanvas && { onClick: () => updatedCanvas(false) })}
        >
          {title}
        </a>
      </Link>
    </li>
  );
};

export default NavItem;
