import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { navigation, site } from "@/lib/content";

export default function Header() {
  return (
    <header className="bg-surface-50">
      <div className="container flex items-center justify-between py-5">
        <Link href="/" className="flex items-center gap-2" aria-label={site.name}>
          <Image
            src={site.logoUrl}
            alt={`${site.name} logo`}
            width={150}
            height={32}
            priority
          />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navigation.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-ink-700 hover:text-brand transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {navigation.actions.map((action) => (
            <Button
              key={action.label}
              href={action.href}
              variant={action.variant ?? "primary"}
            >
              {action.label}
            </Button>
          ))}
        </div>
      </div>
    </header>
  );
}
