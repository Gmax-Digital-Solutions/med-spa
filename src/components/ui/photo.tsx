import Image from "next/image";
import { images, type ImageKey, type SitePhoto } from "@/config/images";

type Props = {
  image: ImageKey;
  /** Height and shape of the frame. */
  className?: string;
  focus?: string;
  /** Load straight away, for photos at the top of a page. */
  first?: boolean;
  sizes?: string;
  delay?: number;
};

/** A photo that opens like a blind, then drifts slightly as the page moves. */
export function Photo({ image, className = "", focus, first, sizes = "100vw", delay }: Props) {
  const photo: SitePhoto = images[image];
  return (
    <div
      data-m="curtain"
      data-d={delay}
      className={`relative overflow-hidden bg-mist ${className}`}
    >
      <Image
        data-drift=""
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        preload={first}
        className="object-cover"
        style={{ objectPosition: focus ?? photo.focus, filter: photo.filter }}
      />
    </div>
  );
}

/** The photo beside a page's first headline. It settles instead of opening. */
export function SettlingPhoto({
  image,
  focus,
  sizes = "100vw",
}: Pick<Props, "image" | "focus" | "sizes">) {
  const photo: SitePhoto = images[image];
  return (
    <Image
      data-m="settle"
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      preload
      className="origin-[70%_35%] object-cover"
      style={{ objectPosition: focus ?? photo.focus, filter: photo.filter }}
    />
  );
}
