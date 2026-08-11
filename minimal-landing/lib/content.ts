import siteJson from "@/data/site.json";
import navigationJson from "@/data/navigation.json";
import heroJson from "@/data/hero.json";
import clientsJson from "@/data/clients.json";
import communityJson from "@/data/community.json";
import statsJson from "@/data/stats.json";
import featureJson from "@/data/feature.json";
import testimonialJson from "@/data/testimonial.json";
import blogJson from "@/data/blog.json";
import ctaJson from "@/data/cta.json";
import footerJson from "@/data/footer.json";

import type {
  SiteConfig,
  NavigationContent,
  HeroContent,
  ClientsContent,
  CommunityContent,
  StatsContent,
  FeatureBlockContent,
  TestimonialContent,
  BlogContent,
  CtaSectionContent,
  FooterContent
} from "@/types/content";

export const site = siteJson as SiteConfig;
export const navigation = navigationJson as NavigationContent;
export const hero = heroJson as HeroContent;
export const clients = clientsJson as ClientsContent;
export const community = communityJson as CommunityContent;
export const stats = statsJson as StatsContent;
export const feature = featureJson as FeatureBlockContent;
export const testimonial = testimonialJson as TestimonialContent;
export const blog = blogJson as BlogContent;
export const ctaSection = ctaJson as CtaSectionContent;
export const footer = footerJson as FooterContent;
