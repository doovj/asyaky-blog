import Lightbox from "react-image-lightbox";
import Image from "next/image";
import clsx from "clsx";
import React from "react";
import "react-image-lightbox/style.css";

type Gambar = {
  url: string;
  height: string | number;
  width: string | number;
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
          src={url}
          alt={alt}
          title={title || alt}
          layout="responsive"
          onClick={() => setIsOpen(true)}
          className="hover:cursor-pointer"
        />
      </div>
      {isOpen && (
        <Lightbox mainSrc={url} onCloseRequest={() => setIsOpen(false)} />
      )}
    </figure>
  );
};

export default Gambar;
