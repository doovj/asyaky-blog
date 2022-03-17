import Link from "next/link";
import React from "react";
import clsx from "clsx";
import { useRouter } from "next/router";

type NavProps = {
  title: string;
  href: string;
};

const NavItem = ({ title, href }: NavProps) => {
  const router = useRouter();
  const arrOfRoute = router.route.split("/");
  const baseRoute = "/" + arrOfRoute[1];
  return (
    <li
      className={clsx(
        href === baseRoute && "border-b-2 border-green-500",
        "pb-0",
        "transition-all hover:border-b-2 hover:border-green-500"
      )}
    >
      <Link href={href} passHref>
        <a className={clsx("cursor-pointer font-fredoka text-lg text-white")}>
          {title}
        </a>
      </Link>
    </li>
  );
};

export default NavItem;
