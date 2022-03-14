import Image from "next/image";
import Link from "next/link";
import NavItem from "./content/NavItem";
import { useState } from "react";

type NavbarProps = {
  visible: boolean;
};

const Navbar = ({ visible }: NavbarProps) => {
  const [offCanvas, setOffCanvas] = useState(false);
  return (
    <>
      <div
        className={`fixed top-0 left-0 right-0 z-10 transition-all ${
          visible ? "bg-transparent py-10" : "bg-gray-800 py-2"
        }`}
      >
        <div className="container mx-auto px-10">
          <div className="flex items-center">
            <div className="w-3/12">
              <Link href="/" passHref>
                <a>
                  <Image
                    src="/logo_putih.png"
                    alt="All Sunday"
                    width={`${visible ? 120 : 60}`}
                    height={`${visible ? 120 : 60}`}
                    priority
                    className="cursor-pointer transition-all"
                  />
                </a>
              </Link>
            </div>
            <div className="hidden lg:block lg:w-9/12">
              <ul className="mr-10 flex justify-end space-x-10">
                <NavItem title="Home" href="/" />
                <NavItem title="About" href="#about" />
                <NavItem title="Services" href="#services" />
                <NavItem title="Portfolio" href="#portfolio" />
                <NavItem title="Contact" href="#contact" />
                <NavItem title="Diary" href="/" />
              </ul>
            </div>
            <div className="w-9/12 text-right lg:hidden">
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
