import { Link } from 'react-router-dom'

export default function BlogCard({ post, className = 'post-card reveal' }) {
  return (
    <article className={className}>
      <Link to={`/blog/${post.slug}`} className="photo" aria-label={post.title}>
        <img src={post.image} alt={post.title} loading="lazy" width="700" height="420" />
        <div className="pc-overlay">
          <span className="post-cat post-cat-on-image">{post.category}</span>
          <h3>{post.title}</h3>
        </div>
      </Link>
      <div className="pc-body">
        <p>{post.excerpt}</p>
        <span className="pc-read">Read article →</span>
      </div>
    </article>
  )
}
