import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, CalendarDays, Clock3, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import InnerSEO from '../components/InnerSEO';
import { blogPosts } from '../data/blogPosts';

const PAGE_SIZE = 13;
// Premium editorial business photography: finance, analytics and modern workspaces.
// Deliberately avoids provider portraits, clinical scenes and Providers View imagery.
const coverImages = [
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=85',
];
const categories = ['All insights', ...new Set(blogPosts.map((post) => post.category))];

export default function Blog() {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [activeCategory, setActiveCategory] = useState('All insights');
  const [search, setSearch] = useState('');

  const filteredPosts = useMemo(() => blogPosts.filter((post) => {
    const categoryMatch = activeCategory === 'All insights' || post.category === activeCategory;
    const query = search.trim().toLowerCase();
    const searchMatch = !query || `${post.title} ${post.excerpt} ${post.category}`.toLowerCase().includes(query);
    return categoryMatch && searchMatch;
  }), [activeCategory, search]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const remaining = Math.max(filteredPosts.length - visiblePosts.length, 0);
  const featuredPost = filteredPosts[0];
  const featuredImage = coverImages[0];

  const updateCategory = (category) => {
    setActiveCategory(category);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <>
      <InnerSEO
        title="Healthcare Revenue Cycle Blog & Insights | GPA Consultancy"
        description="Explore practical medical billing, denial management, A/R, credentialing, eligibility and healthcare practice operations insights from GPA Consultancy."
        pathname="/blog"
        pageName="Healthcare Revenue Cycle Blog"
      />
      <section className="blog-hero">
        <div className="blog-hero-orb" aria-hidden="true" />
        <div className="container blog-hero-inner">
          <div className="blog-hero-copy">
            <span className="eyebrow">THE GPA JOURNAL · INSIGHTS & RESOURCES</span>
            <h1>Clarity for the business of <em>better healthcare.</em></h1>
            <p>Thoughtful, practical perspectives on medical billing, revenue-cycle performance and the operational details that help healthcare practices move forward.</p>
            <div className="blog-hero-meta">
              <span><BookOpen size={16}/> Expert-led perspectives</span>
              <span><CalendarDays size={16}/> Practical guides for your team</span>
            </div>
          </div>
          <div className="blog-hero-side">
            <div className="blog-hero-index"><span>GPA</span><i /> KNOWLEDGE SERIES</div>
            <div className="blog-hero-side-bottom"><b>{String(blogPosts.length).padStart(2,'0')}</b><span>Insights to help you<br/>work with more clarity.</span></div>
          </div>
        </div>
      </section>

      <section className="section blog-library-section">
        <div className="container">
          <SectionHeading
            eyebrow="THE BLOG"
            title="Ideas and guidance for healthcare practice teams."
            text="Explore the latest guidance from GPA Consultancy. Each article includes practical considerations you can use to review your own workflows."
          />
          {featuredPost && activeCategory === 'All insights' && !search.trim() && (
            <article className="blog-featured">
              <div className="blog-featured-image" style={{ backgroundImage: `linear-gradient(90deg,rgba(4,31,55,.04),rgba(4,31,55,.02)),url(${featuredImage})` }}>
                <span>EDITOR'S PICK</span>
              </div>
              <div className="blog-featured-copy">
                <span className="eyebrow">FEATURED INSIGHT · {featuredPost.category}</span>
                <h2>{featuredPost.title}</h2>
                <p>{featuredPost.excerpt}</p>
                <div className="blog-featured-bottom"><span><Clock3 size={14}/>{featuredPost.readTime}</span><Link to={`/blog/${featuredPost.slug}`}>Explore this article <ArrowUpRight size={16}/></Link></div>
              </div>
            </article>
          )}
          <div className="blog-controls">
            <div className="blog-category-list" role="group" aria-label="Filter articles by category">
              {categories.map((category) => (
                <button key={category} type="button" className={activeCategory === category ? 'is-active' : ''} onClick={() => updateCategory(category)}>{category}</button>
              ))}
            </div>
            <label className="blog-search">
              <Search size={17}/>
              <span className="sr-only">Search articles</span>
              <input type="search" value={search} onChange={(event) => { setSearch(event.target.value); setVisibleCount(PAGE_SIZE); }} placeholder="Search articles..." />
            </label>
          </div>

          <div className="blog-grid" aria-live="polite">
            {visiblePosts.filter((post) => post.slug !== featuredPost?.slug).map((post, index) => (
              <Reveal key={post.slug} delay={(index % 6) * 35}>
                <article className="blog-card">
                  <div className="blog-card-art" style={{ backgroundImage: `linear-gradient(180deg,rgba(4,31,55,.02) 0%,rgba(4,31,55,.34) 100%),url(${coverImages[blogPosts.indexOf(post) % coverImages.length]})` }}>
                    <span className="blog-card-category">{post.category}</span>
                    <span className="blog-card-number">{String(blogPosts.indexOf(post) + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="blog-card-content">
                    <div className="blog-card-meta"><span><CalendarDays size={13}/>{post.date}</span><span><Clock3 size={13}/>{post.readTime}</span></div>
                    <h2><Link to={`/blog/${post.slug}`}>{post.title}</Link></h2>
                    <p>{post.excerpt}</p>
                    <Link className="blog-read-link" to={`/blog/${post.slug}`}>Read article <ArrowUpRight size={16}/></Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {visiblePosts.length === 0 && (
            <div className="blog-empty"><Search size={25}/><h3>No articles found</h3><p>Try another search term or choose a different topic.</p><button type="button" onClick={() => { setSearch(''); updateCategory('All insights'); }}>Clear filters</button></div>
          )}

          {remaining > 0 && (
            <div className="blog-load-more">
              <p>Showing <strong>{visiblePosts.length}</strong> of <strong>{filteredPosts.length}</strong> articles</p>
              <button type="button" className="btn btn-primary" onClick={() => setVisibleCount((count) => count + 6)}>Read More <span>+6 articles</span><ArrowRight size={17}/></button>
            </div>
          )}
          {remaining === 0 && visiblePosts.length > 0 && (
            <div className="blog-load-more blog-end-note"><p>You’re all caught up — you’ve viewed all {filteredPosts.length} articles in this selection.</p></div>
          )}
        </div>
      </section>
    </>
  );
}
