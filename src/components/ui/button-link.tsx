import Link from "next/link";

const tones = { ink: "bg-ink text-white", sun: "bg-sun text-ink" };
const sizes = {
  small: "px-4 py-3 text-small sm:px-5",
  medium: "px-6 py-3.5 text-body",
  large: "px-[26px] py-[17px] text-[20px]",
};

type Props = {
  href: string;
  children: React.ReactNode;
  tone?: keyof typeof tones;
  size?: keyof typeof sizes;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  tone = "ink",
  size = "medium",
  className = "",
}: Props) {
  return (
    <Link
      href={href}
      className={`inline-block lift rounded-press text-center font-semibold whitespace-nowrap ${tones[tone]} ${sizes[size]} ${className}`}
    >
      {children}
    </Link>
  );
}
