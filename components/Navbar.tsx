import NavItem from "./items/NavItem";
import clsx from "clsx";
import { FaLinkedin, FaTwitter } from "react-icons/fa";
import { SiGithub } from "react-icons/si";

const Navbar = () => {
  return (
    <>
      <div
        className={`fixed left-0 right-0 top-0 z-10 bg-slate-900 bg-opacity-90`}
      >
        <div className="container mx-auto py-6 md:px-10">
          <div className="md:flex">
            <div className="block w-full md:w-10/12">
              <ul className="mt-5 flex justify-center space-x-6 md:mt-0 md:justify-start">
                <NavItem title="Home" href="/" />
                <NavItem title="Blog" href="/blog" />
                <NavItem title="Portfolio" href="/projects" />
                <NavItem title="About" href="/about" />
              </ul>
            </div>
            <div className="hidden md:mt-0 md:block md:w-2/12">
              <ul className="flex justify-center space-x-6 md:justify-end">
                <li>
                  <a
                    target="_blank"
                    rel="noreferrer noopener"
                    href="https://www.linkedin.com/in/muhammad-asyaky/"
                  >
                    <FaLinkedin
                      className={clsx(
                        "h-10 w-8",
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
                        "h-10 w-8",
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
                    href="https://twitter.com/widy_code"
                  >
                    <FaTwitter
                      className={clsx(
                        "h-10 w-8",
                        "text-gray-200 hover:text-green-500",
                        "transition-colors"
                      )}
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
