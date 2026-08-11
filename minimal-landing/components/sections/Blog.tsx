import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import BlogCard from "@/components/ui/BlogCard";
import { blog } from "@/lib/content";

export default function Blog() {
  return (
    <Section>
      <SectionHeading title={blog.title} subtitle={blog.subtitle} />
      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {blog.posts.map((post) => (
          <BlogCard key={post.href} {...post} />
        ))}
      </div>
    </Section>
  );
}
