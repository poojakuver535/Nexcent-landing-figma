import Image from "next/image";
import Link from "next/link";
import { Send } from "lucide-react";
import Icon from "@/components/ui/Icon";
import { footer, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-surface-900 text-white">
      <div className="container py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image
            src={footer.logoUrl}
            alt={`${site.name} logo`}
            width={160}
            height={36}
          />
          <p className="mt-6 text-sm text-white/80">{footer.copyright}</p>
          <p className="text-sm text-white/80">{footer.rights}</p>
          <ul className="mt-6 flex items-center gap-4">
            {footer.socials.map((social) => (
              <li key={social.name}>
                <Link
                  href={social.href}
                  aria-label={social.name}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
                >
                  <Icon name={social.icon} className="h-4 w-4" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {footer.columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h4 className="text-lg font-semibold">{col.title}</h4>
            <ul className="mt-6 space-y-4">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 hover:text-white transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h4 className="text-lg font-semibold">{footer.newsletter.title}</h4>
          <form className="mt-6 flex items-center bg-white/10 rounded overflow-hidden">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder={footer.newsletter.placeholder}
              className="flex-1 bg-transparent px-4 py-3 text-sm placeholder:text-white/60 outline-none"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="px-4 text-white/80 hover:text-white"
            >
              <Send className="h-5 w-5" aria-hidden />
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}
