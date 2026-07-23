import { Link } from 'react-router-dom'

export default function BlogCard({ post, className = 'post-card reveal' }) {
  return (
    <article className={className}>
      <Link to={`/blog/${post.slug}`} className="photo" aria-label={post.title}>
        <img src={post.image} alt={post.title} loading="lazy" width="700" height="420" />
      </Link>
      <div className="pc-body">
        <span className="post-cat">{post.category}</span>
        <h3>
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p>{post.excerpt}</p>
      </div>
    </article>
  )
}
