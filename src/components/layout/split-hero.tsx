import type { ImageKey } from "@/config/images";
import { Photo, SettlingPhoto } from "@/components/ui/photo";
import { Header } from "./header";

/** Headline on a colour, photo beside it. */
export function SplitHero({
  title,
  text,
  image,
  focus,
  tone,
  settle = false,
}: {
  title: string;
  text: string;
  image: ImageKey;
  focus?: string;
  tone: "sun" | "coral";
  settle?: boolean;
}) {
  const height = "min-h-[clamp(400px,50vw,740px)] min-w-0 flex-[1_1_380px] max-sm:flex-[1_1_100%]";
  const sizes = "(min-width: 760px) 50vw, 100vw";
  return (
    <section className={tone === "sun" ? "bg-sun" : "bg-coral"}>
      <Header />
      <div className="flex flex-wrap">
        <div className="flex min-w-0 flex-[1_1_380px] flex-col justify-end gap-6 py-[clamp(36px,5vw,68px)] pr-[clamp(20px,4.4vw,60px)] pl-[max(clamp(20px,4.4vw,60px),calc((100%-1240px)/2))] max-sm:flex-[1_1_100%]">
          <h1 data-m="rise" data-d="150" className="text-page">
            {title}
          </h1>
          <p data-m="fade" data-d="500" className="max-w-[26em] text-lead">
            {text}
          </p>
        </div>
        {settle ? (
          <div className={`relative overflow-hidden ${height}`}>
            <SettlingPhoto image={image} focus={focus} sizes={sizes} />
          </div>
        ) : (
          <Photo image={image} focus={focus} first className={height} sizes={sizes} />
        )}
      </div>
    </section>
  );
}
