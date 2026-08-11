import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface BlogCardProps {
  image: { src: string; alt: string };
  title: string;
  href: string;
}

export default function BlogCard({ image, title, href }: BlogCardProps) {
  return (
    <article className="relative flex flex-col items-center">
      <div className="relative w-full h-56 overflow-hidden rounded-lg">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="-mt-10 w-[85%] rounded-lg bg-surface-50 p-6 text-center shadow-card">
        <h3 className="text-lg font-semibold text-ink-500 leading-snug">
          {title}
        </h3>
        <Link
          href={href}
          className="mt-4 inline-flex items-center gap-2 text-brand font-medium hover:text-brand-hover"
        >
          Readmore <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
