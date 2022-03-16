import Link from "next/link";
import React from "react";
import clsx from "clsx";
import { useRouter } from "next/router";

type NavProps = {
  title: string;
  href: string;
  updatedCanvas?: any;
};

const NavItem = ({ title, href, updatedCanvas }: NavProps) => {
  //#region  //*=========== Route Functionality ===========
  const router = useRouter();
  /** Ex: /projects/petrolida-2021 -> ['', 'projects', 'petrolida-2021'] */
  const arrOfRoute = router.route.split("/");
  const baseRoute = "/" + arrOfRoute[1];
  //#endregion  //*======== Route Functionality ===========
  return (
    <li
      className={clsx(
        href === baseRoute && "border-b-2 border-green-500",
        "pb-10 lg:pb-0",
        "transition-all hover:border-b-2 hover:border-green-500"
      )}
    >
      <Link href={href} passHref>
        <a
          className={clsx("cursor-pointer font-fredoka text-lg text-white")}
          {...(updatedCanvas && { onClick: () => updatedCanvas(false) })}
        >
          {title}
        </a>
      </Link>
    </li>
  );
};

export default NavItem;
