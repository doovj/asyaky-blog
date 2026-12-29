import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Image from "next/image";
import clsx from "clsx";
import React from "react";
import "yet-another-react-lightbox/styles.css";

import { asset } from "../lib/asset";

type Gambar = {
  url: string;
  height: number;
  width: number;
  alt: string;
  title?: string;
  className?: string;
  preview?: boolean;
  aspect?: {
    width: number;
    height: number;
  };
  mdx?: boolean;
} & React.ComponentPropsWithoutRef<"figure">;

const Gambar = ({
  url,
  height,
  width,
  alt,
  title,
  className,
  mdx = false,
  ...rest
}: Gambar) => {
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  return (
    <figure
      className={clsx(className, {
        "mx-auto": mdx && width <= 800,
      })}
      {...rest}
    >
      <div>
        <Image
          width={width}
          height={height}
          src={asset(url)}
          alt={alt}
          title={title || alt}
          sizes="(min-width: 672px) 672px, 100vw"
          style={{ aspectRatio: `${width} / ${height}` }}
          onClick={() => setIsOpen(true)}
          className="w-full hover:cursor-pointer"
        />
      </div>
      <Lightbox
        open={isOpen}
        close={() => setIsOpen(false)}
        slides={[{ src: asset(url), alt }]}
        plugins={[Zoom]}
        carousel={{ finite: true }}
        render={{ buttonPrev: () => null, buttonNext: () => null }}
      />
    </figure>
  );
};

export default Gambar;
