import Link from "next/link";
import { posts } from "@/lib/firm";
import ImagePanel from "./ImagePanel";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function BlogSection() {
  return (
    <section className="blog-section" id="insights">
      <div className="section-wrap">
        <SectionHeading title="Our latest blog post" align="center" />
        <div className="blog-grid">
          {posts.map((post, index) => (
            <Reveal key={post.title} delay={index * 90}>
              <article className="blog-card">
                <div className="blog-card__image">
                  <ImagePanel src={post.image} alt={post.title} />
                </div>
                <div className="blog-card__body">
                  <span className="eyebrow">{post.tag}</span>
                  <h3>{post.title}</h3>
                  <p>{post.text}</p>
                  <Link href="/contact" className="text-link">
                    Read more <span>→</span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
