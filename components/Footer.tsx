import React from "react";
import clsx from "clsx";
import { FaLinkedin, FaTwitter } from "react-icons/fa";
import { SiGithub } from "react-icons/si";

const Footer = () => {
  return (
    <div className="bg-slate-900 py-5">
      <div className="container mx-auto w-10/12 border-t-2 border-gray-400">
        <div className="mt-5 block">
          <ul className="flex justify-center space-x-6">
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
  );
};

export default Footer;
