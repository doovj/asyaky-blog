import React from "react";
import Image from "next/image";
import Techstack from "../components/Techstack";

const About = () => {
  const [isSelected, setIsSelected] = React.useState<boolean>(false);
  return (
    <>
      <div className="min-h-screen bg-slate-900">
        <div className="container mx-auto w-11/12 py-36 px-4 md:px-0 lg:w-8/12">
          <div className="rounded border-l-4 border-green-500 px-3 text-white">
            <h1 className="font-sans text-4xl font-bold leading-none tracking-tight">
              About me
            </h1>
          </div>
          <div className="mt-5 md:flex">
            <div className="md:w-5/12 xl:w-3/12">
              <Image src="/avatar.png" alt="avatar" width={300} height={300} />
            </div>
            <div className="md:w-7/12 xl:w-9/12">
              <p className="font-sans text-xl text-white text-opacity-95">
                Since beginning my journey nearly 5 years ago, I&apos;ve done
                remote work for agencies and collaborated with talented people
                to create digital content for both business and consumer use.
                I&apos;m quietly confident, naturally curious, and perpetually
                working on improving my chops one problem at a time.
              </p>
              <p className="mt-5 text-left font-sans text-xl text-white text-opacity-95">
                Since beginning my journey nearly 5 years ago, I&apos;ve done
                remote work for agencies and collaborated with talented people
                to create digital content for both business and consumer use.
                I&apos;m quietly confident, naturally curious, and perpetually
                working on improving my chops one problem at a time.
              </p>
            </div>
          </div>
          <h2 className="mt-5 font-sans text-xl font-extrabold text-white">
            Current Favorite Tech Stack
          </h2>
          <figure className="mt-2">
            <Techstack />
          </figure>

          <div className="my-10 flex">
            <div className="w-6/12">
              <button
                onClick={() => setIsSelected(false)}
                className={`w-full bg-transparent font-sans text-xl font-extrabold text-white transition-all hover:border-b-4 hover:border-green-500 ${
                  !isSelected ? "border-b-4 border-green-500" : "border-0"
                }`}
              >
                Main Skills
              </button>
            </div>
            <div className="w-6/12">
              <button
                onClick={() => setIsSelected(true)}
                className={`w-full bg-transparent font-sans text-xl font-extrabold text-white transition-all hover:border-b-4 hover:border-green-500 ${
                  isSelected ? "border-b-4 border-green-500" : "border-0"
                }`}
              >
                Other Skills
              </button>
            </div>
          </div>
          {!isSelected && (
            <section>
              <p className="text-lg text-white">Tes Main Skills</p>
            </section>
          )}
          {isSelected && (
            <section>
              <p className="text-lg text-white">Tes Other Skills</p>
            </section>
          )}
        </div>
      </div>
    </>
  );
};

export default About;
