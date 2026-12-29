import React from "react";
import Image from "next/image";
import { asset } from "../lib/asset";
import Seo from "../components/Seo";
import Techstack from "../components/Techstack";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

const About = () => {
  const [isSelected, setIsSelected] = React.useState<boolean>(false);
  const { ref: refAbout, inView: aboutIsVisible } = useInView();
  const itemOne = useAnimation();
  const itemTwo = useAnimation();
  const itemThree = useAnimation();
  const itemFour = useAnimation();
  useEffect(() => {
    if (aboutIsVisible) {
      itemOne.start({
        scale: 1,
        opacity: 1,
        transition: {
          delay: 0.1,
        },
      });
      itemTwo.start({
        scale: 1,
        opacity: 1,
        transition: {
          delay: 0.2,
        },
      });
      itemThree.start({
        scale: 1,
        opacity: 1,
        transition: {
          delay: 0.3,
        },
      });
      itemFour.start({
        scale: 1,
        opacity: 1,
        transition: {
          delay: 0.4,
        },
      });
    }
  });
  return (
    <>
      <Seo
        title="About"
        description="About Muhammad Sidik Asyaky, a software engineer based in Bandung, Indonesia: skills, experience, and favorite tech stack."
        path="/about"
      />
      <div className="min-h-screen bg-slate-900">
        <div
          className="container mx-auto w-11/12 px-4 py-36 md:px-0 lg:w-8/12"
          ref={refAbout}
        >
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={itemOne}>
            <div className="rounded border-l-4 border-green-500 px-3 text-white">
              <h1 className="font-sans text-4xl font-bold leading-none tracking-tight">
                About me
              </h1>
            </div>
          </motion.div>
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={itemTwo}>
            <div className="mt-5 md:flex md:items-center">
              <div className="md:w-5/12 xl:w-3/12">
                <Image
                  src={asset("/avatar.png")}
                  alt="avatar"
                  width={300}
                  height={300}
                />
              </div>
              <div className="md:w-7/12 xl:w-9/12">
                <p className="font-sans text-xl text-gray-200 text-opacity-95">
                  I&apos;m{" "}
                  <span className="font-semibold transition-colors hover:text-green-500">
                    Muhammad Sidik Asyaky
                  </span>
                  , a software engineer who works mainly on web-based apps. You
                  can call me{" "}
                  <span className="font-semibold transition-colors hover:text-green-500">
                    Saki
                  </span>
                  . I&apos;m currently based in Bandung, Indonesia, but I&apos;m
                  open to work remotely across the globe.
                </p>
                <p className="mt-3 text-left font-sans text-xl text-gray-200 text-opacity-95">
                  I started my journey as a software engineer nearly 4 years
                  ago. I love to learn everything programming related and always
                  trying to improve my skill set by learning related
                  fundamentals and concepts.
                </p>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={itemThree}>
            <h2 className="mt-5 font-sans text-xl font-extrabold text-white">
              Current Favorite Tech Stack
            </h2>
            <figure className="mt-2">
              <Techstack />
            </figure>
          </motion.div>

          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={itemFour}>
            <div className="my-10 flex">
              <div className="w-6/12">
                <button
                  onClick={() => setIsSelected(false)}
                  className={`w-full bg-transparent font-sans text-xl font-bold text-white transition-all hover:border-b-2 hover:border-green-500 ${
                    !isSelected ? "border-b-2 border-green-500" : "border-0"
                  }`}
                >
                  Main Skills
                </button>
              </div>
              <div className="w-6/12">
                <button
                  onClick={() => setIsSelected(true)}
                  className={`w-full bg-transparent font-sans text-xl font-bold text-white transition-all hover:border-b-2 hover:border-green-500 ${
                    isSelected ? "border-b-2 border-green-500" : "border-0"
                  }`}
                >
                  Other Skills
                </button>
              </div>
            </div>

            <section className="container mx-auto w-9/12">
              {!isSelected && (
                <>
                  <div className="pb-5">
                    <h2 className="pb-3 text-xl font-semibold text-white">
                      1. Web Development
                    </h2>
                    <p className="text-xl text-gray-300">
                      I&apos;m mostly working as a Full Stack web developer--
                      deals with the back end of the application as well as the
                      front end.
                    </p>
                    <p className="mt-3 text-xl text-gray-300">
                      While currently I&apos;m working on projects based on
                      Javascript and its frameworks, I have 4 years of
                      experience developing web apps and websites by using PHP
                      and its frameworks.
                    </p>
                  </div>
                  <div className="pb-5">
                    <h2 className="pb-3 text-xl font-semibold text-white">
                      2. Computer Networking
                    </h2>
                    <p className="text-xl text-gray-300">
                      I have experience on working as network administrator. I
                      set up and managed Mikrotik configuration of the computer
                      network in my last office, such as the configuration for
                      routing, firewall, and bandwidth management.
                    </p>
                  </div>
                  <div className="pb-5">
                    <h2 className="pb-3 text-xl font-semibold text-white">
                      3. Data Science &#38; Machine Learning
                    </h2>
                    <p className="text-xl text-gray-300">
                      I learned how to process and analyze data as well as
                      creating a machine learning model in the University. I
                      made a thesis about topic modeling on short texts and I
                      presented it in a conference. You can see the article{" "}
                      <a
                        href="https://ieeexplore.ieee.org/document/9640285"
                        className="cursor-pointer text-green-500 underline decoration-dashed transition-all hover:text-white hover:decoration-solid"
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        here
                      </a>
                      .
                    </p>
                  </div>
                  <div className="pb-5">
                    <h2 className="pb-3 text-xl font-semibold text-white">
                      4. Digital Forensics
                    </h2>
                    <p className="text-xl text-gray-300">
                      I learned the basic of digital forensics because I was
                      interested in it while I was in the University. I wrote an
                      article and it was published in a journal. You can
                      download the article{" "}
                      <a
                        href="https://jurnal.polgan.ac.id/index.php/sinkron/article/view/176"
                        className="cursor-pointer text-green-500 underline decoration-dashed transition-all hover:text-white hover:decoration-solid"
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        here
                      </a>
                      .
                    </p>
                  </div>
                </>
              )}
              {isSelected && (
                <>
                  <div className="pb-5">
                    <h2 className="pb-3 text-xl font-semibold text-white">
                      1. Language
                    </h2>
                    <p className="text-xl text-gray-300">
                      I am fluent (enough) in Bahasa Indonesia and English.
                    </p>
                  </div>
                  <div className="pb-5">
                    <h2 className="pb-3 text-xl font-semibold text-white">
                      2. Physically Capable
                    </h2>
                    <p className="text-xl text-gray-300">
                      I am able to sit in front of computer and staring at the
                      screen for hours.
                    </p>
                  </div>
                  <div className="pb-5">
                    <h2 className="pb-3 text-xl font-semibold text-white">
                      3. Expert Googler
                    </h2>
                    <p className="text-xl text-gray-300">
                      I believe a skill to seek correct solutions or guides to a
                      problem is important to have for developer. And I consider
                      myself as an expert in this subject.
                    </p>
                  </div>
                </>
              )}
            </section>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default About;
