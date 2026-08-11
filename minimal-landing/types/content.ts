export interface SiteConfig {
  name: string;
  logoUrl: string;
  logoDarkUrl: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface CTA {
  label: string;
  href: string;
  variant?: "primary" | "outline" | "ghost";
}

export interface NavigationContent {
  links: NavLink[];
  actions: CTA[];
}

export interface HeroContent {
  eyebrow?: string;
  titleLeading: string;
  titleAccent: string;
  description: string;
  cta: CTA;
  image: { src: string; alt: string };
}

export interface ClientsContent {
  heading: string;
  logos: { src: string; alt: string }[];
}

export interface FeatureCard {
  icon: string; // lucide icon name
  title: string;
  description: string;
}

export interface CommunityContent {
  title: string;
  subtitle: string;
  cards: FeatureCard[];
}

export interface StatItem {
  icon: string;
  value: string;
  label: string;
}

export interface StatsContent {
  titleLeading: string;
  titleAccent: string;
  subtitle: string;
  stats: StatItem[];
}

export interface FeatureBlockContent {
  title: string;
  description: string;
  cta: CTA;
  image: { src: string; alt: string };
  reverse?: boolean;
}

export interface TestimonialContent {
  quote: string;
  authorName: string;
  authorOrg: string;
  image: { src: string; alt: string };
  clientLogos: { src: string; alt: string }[];
  cta: CTA;
}

export interface BlogPost {
  image: { src: string; alt: string };
  title: string;
  href: string;
}

export interface BlogContent {
  title: string;
  subtitle: string;
  posts: BlogPost[];
}

export interface CtaSectionContent {
  title: string;
  cta: CTA;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export interface FooterContent {
  logoUrl: string;
  copyright: string;
  rights: string;
  socials: { name: string; href: string; icon: string }[];
  columns: FooterColumn[];
  newsletter: {
    title: string;
    placeholder: string;
  };
}
