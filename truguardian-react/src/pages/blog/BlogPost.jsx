import { useParams, Link, Navigate } from 'react-router-dom'
import SEO from '../../components/common/SEO'
import Breadcrumb from '../../components/common/Breadcrumb'
import BlogCard from '../../components/common/BlogCard'
import { business } from '../../data/business'
import { blogPosts, getPostBySlug } from '../../data/blog'
import useReveal from '../../hooks/useReveal'
import { breadcrumbSchema, blogPostingSchema } from '../../utils/schema'

const ICONS = {
  facebook: 'M14 9h3V6h-3a4 4 0 0 0-4 4v2H7v3h3v6h3v-6h3l1-3h-4v-2a1 1 0 0 1 1-1z',
  twitter: 'M22 5.9c-.7.3-1.5.6-2.3.7.8-.5 1.5-1.3 1.8-2.2-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.6a4.1 4.1 0 0 0 1.3 5.5c-.6 0-1.3-.2-1.8-.5v.1c0 2 1.4 3.6 3.3 4a4 4 0 0 1-1.9.1c.5 1.6 2 2.8 3.9 2.9A8.2 8.2 0 0 1 2 18.6a11.6 11.6 0 0 0 6.3 1.8c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.1z',
  linkedin: 'M6.5 8.5h-3V19h3V8.5zM5 3a1.8 1.8 0 1 0 0 3.6A1.8 1.8 0 0 0 5 3zM10.5 8.5h-2.9V19h3v-5.5c0-1.5.3-2.9 2.1-2.9s1.9 1.7 1.9 3v5.4h3v-6c0-3-.6-5.3-4.1-5.3a3.6 3.6 0 0 0-3.2 1.8h-.1z',
  mail: 'M3 6h18v12H3z M3 7l9 6 9-6',
}

function ShareIcon({ path }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)
  const revealRef = useReveal([slug])

  if (!post) return <Navigate to="/blog" replace />

  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3)
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.category },
  ]
  const shareUrl = `${business.siteUrl}/blog/${post.slug}`

  return (
    <div ref={revealRef}>
      <SEO
        title={post.title}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        image={post.image}
        type="article"
        jsonLd={[breadcrumbSchema(crumbs), blogPostingSchema(post)]}
      />

      <article className="article">
        <Breadcrumb items={crumbs} className="crumb-line" />
        <span className="post-cat">{post.category}</span>
        <h1>{post.title}</h1>
        <div className="meta">
          By {post.author} ·{' '}
          {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} ·{' '}
          {post.readTime}
        </div>
        <div className="photo">
          <img src={post.image} alt={post.title} loading="eager" width="900" height="540" />
        </div>

        {post.body.map((block, i) => (
          <div key={i}>
            {block.h && <h2>{block.h}</h2>}
            <p>{block.p}</p>
          </div>
        ))}

        <div className="share-row">
          <span>Share this article:</span>
          <a
            className="share-btn"
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Facebook"
          >
            <ShareIcon path={ICONS.facebook} />
          </a>
          <a
            className="share-btn"
            href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on X (Twitter)"
          >
            <ShareIcon path={ICONS.twitter} />
          </a>
          <a
            className="share-btn"
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on LinkedIn"
          >
            <ShareIcon path={ICONS.linkedin} />
          </a>
          <a
            className="share-btn"
            href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(shareUrl)}`}
            aria-label="Share by email"
          >
            <ShareIcon path={ICONS.mail} />
          </a>
        </div>

        <div className="article-cta">
          <h3>{post.ctaTitle}</h3>
          <p>{post.ctaText}</p>
          <Link to="/request-consultation" className="btn btn-mar">
            Request a Free Consultation
          </Link>
        </div>
      </article>

      {related.length > 0 && (
        <div className="related-grid">
          <h3>More from the blog</h3>
          <div className="blog-grid">
            {related.map((p) => (
              <BlogCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
