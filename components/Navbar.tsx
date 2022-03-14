import Image from "next/image";
import NavItem from "./items/NavItem";
import { useState } from "react";
import clsx from "clsx";
import { SiLinkedin, SiGithub } from "react-icons/si";

const Navbar = () => {
  const [offCanvas, setOffCanvas] = useState(false);
  return (
    <>
      <div
        className={`fixed top-0 left-0 right-0 z-10 bg-slate-900 transition-all`}
      >
        <div className="container mx-auto py-6">
          <div className="flex">
            <div className="hidden lg:block lg:w-10/12">
              <ul className="flex space-x-6">
                <NavItem title="Home" href="/" />
                <NavItem title="Blog" href="#blog" />
                <NavItem title="Portfolio" href="#portfolio" />
                <NavItem title="Contact" href="#contact" />
                <NavItem title="About" href="/about" />
              </ul>
            </div>
            <div className="hidden lg:block lg:w-2/12">
              <ul className="flex justify-end space-x-6">
                <li>
                  <a
                    target="_blank"
                    rel="noreferrer noopener"
                    href="https://www.linkedin.com/in/muhammad-asyaky/"
                  >
                    <SiLinkedin
                      className={clsx(
                        "w-8 md:h-10",
                        "text-gray-200 hover:text-green-500",
                        "transition-colors"
                      )}
                    />
                  </a>
                </li>
                <li>
                  <a
                    target="_blank"
                    rel="noreferrer noopener"
                    href="https://github.com/doovj"
                  >
                    <SiGithub
                      className={clsx(
                        "w-8 md:h-10",
                        "text-gray-200 hover:text-green-500",
                        "transition-colors"
                      )}
                    />
                  </a>
                </li>
              </ul>
            </div>

            <div className="text-right lg:hidden">
              <Image
                src="/menu.svg"
                alt="menu"
                width={35}
                height={35}
                className="inline-block"
                onClick={() => setOffCanvas(true)}
              />
            </div>
          </div>
        </div>
      </div>

      <div
        className={`fixed top-0 z-20 h-full w-full bg-gray-800 py-28 px-10 transition-all lg:hidden ${
          offCanvas ? "right-0" : "-right-full"
        }`}
      >
        <div className="absolute right-10 top-16">
          <Image
            src="/x.svg"
            alt="X"
            width={35}
            height={35}
            onClick={() => setOffCanvas(false)}
          />
        </div>
        <NavItem title="Home" href="/" updatedCanvas={setOffCanvas} />
        <NavItem title="About" href="#about" updatedCanvas={setOffCanvas} />
        <NavItem
          title="Services"
          href="#services"
          updatedCanvas={setOffCanvas}
        />
        <NavItem
          title="Portfolio"
          href="#portfolio"
          updatedCanvas={setOffCanvas}
        />
        <NavItem title="Contact" href="#contact" updatedCanvas={setOffCanvas} />
        <NavItem title="Diary" href="/" updatedCanvas={setOffCanvas} />
      </div>
    </>
  );
};

export default Navbar;
