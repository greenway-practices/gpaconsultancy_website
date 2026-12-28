import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, BookOpen, CalendarDays, CheckCircle2, Clock3 } from 'lucide-react';
import InnerSEO from '../components/InnerSEO';
import Reveal from '../components/Reveal';
import { blogPosts } from '../data/blogPosts';

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <section className="section blog-not-found">
        <div className="container"><span className="eyebrow">ARTICLE NOT FOUND</span><h1>This insight may have moved.</h1><p>Explore the GPA blog to find another practical guide.</p><Link className="btn btn-primary" to="/blog">Back to the Blog <ArrowLeft size={17}/></Link></div>
      </section>
    );
  }

  const related = blogPosts.filter((item) => item.slug !== post.slug && item.category === post.category).slice(0, 3);
  const recommendations = related.length >= 3 ? related : [...related, ...blogPosts.filter((item) => item.slug !== post.slug && !related.some((rel) => rel.slug === item.slug))].slice(0, 3);

  return (
    <>
      <InnerSEO
        title={`${post.title} | GPA Consultancy Blog`}
        description={post.excerpt}
        pathname={`/blog/${post.slug}`}
        pageName={post.title}
      />
      <section className="blog-article-hero">
        <div className="container blog-article-hero-inner">
          <Link className="blog-back-link" to="/blog"><ArrowLeft size={16}/> All articles</Link>
          <span className="blog-article-category">{post.category}</span>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="blog-article-meta"><span><CalendarDays size={15}/>{post.date}</span><span><Clock3 size={15}/>{post.readTime}</span><span><BookOpen size={15}/>GPA Consultancy</span></div>
        </div>
      </section>

      <section className="section blog-article-section">
        <div className="container blog-article-layout">
          <article className="blog-article-body">
            <Reveal>
              <p className="blog-article-intro">{post.intro}</p>
              {post.sections.map((section, index) => (
                <section className="blog-article-chapter" key={section.heading}>
                  <span className="blog-chapter-number">0{index + 1}</span>
                  <h2>{section.heading}</h2>
                  <p>{section.body}</p>
                </section>
              ))}
              <div className="blog-article-takeaway"><CheckCircle2 size={21}/><div><strong>Put the insight into practice</strong><p>Choose one workflow to review, identify the owner and agree on the next measurable action. Small, clearly owned improvements are easier to sustain.</p></div></div>
              <div className="blog-article-cta"><span className="eyebrow">NEED A CLOSER LOOK?</span><h2>Let’s review your revenue-cycle workflow.</h2><p>GPA Consultancy can help your team identify process gaps and define practical next steps.</p><Link className="btn btn-primary" to="/contact">Talk with GPA <ArrowUpRight size={17}/></Link></div>
            </Reveal>
          </article>
          <aside className="blog-article-aside">
            <div className="blog-aside-card"><span className="eyebrow">IN THIS ARTICLE</span><strong>{post.category}</strong><p>{post.readTime} of practical guidance for healthcare practice teams.</p><Link to="/blog">Browse all insights <ArrowUpRight size={15}/></Link></div>
            <div className="blog-aside-card blog-related-card"><span className="eyebrow">RELATED INSIGHTS</span>{recommendations.map((item) => <Link key={item.slug} to={`/blog/${item.slug}`}>{item.title}<ArrowUpRight size={14}/></Link>)}</div>
          </aside>
        </div>
      </section>
    </>
  );
}
