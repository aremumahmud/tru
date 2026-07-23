import { useMemo, useState } from 'react'
import SEO from '../../components/common/SEO'
import GuardMark from '../../components/common/GuardMark'
import BlogCard from '../../components/common/BlogCard'
import { business } from '../../data/business'
import { blogPosts, blogCategories } from '../../data/blog'
import useReveal from '../../hooks/useReveal'
import { breadcrumbSchema } from '../../utils/schema'

const PAGE_SIZE = 6

const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Blog' },
]

export default function BlogIndex() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [page, setPage] = useState(1)
  const revealRef = useReveal([query, category, page])

  const featured = blogPosts[0]

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return blogPosts.filter((post) => {
      const matchesQuery =
        !q || post.title.toLowerCase().includes(q) || post.excerpt.toLowerCase().includes(q)
      const matchesCategory = category === 'All' || post.category === category
      return matchesQuery && matchesCategory
    })
  }, [query, category])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function handleSearch(e) {
    setQuery(e.target.value)
    setPage(1)
  }
  function handleCategory(cat) {
    setCategory(cat)
    setPage(1)
  }

  return (
    <div ref={revealRef}>
      <SEO
        title="Blog & Resources"
        description={`Warm, practical advice on caring for an aging loved one at home — from the ${business.shortName} team.`}
        path="/blog"
        jsonLd={breadcrumbSchema(crumbs)}
      />

      <section className="blog-hero">
        <div className="wrap">
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            <GuardMark /> Blog &amp; Resources
          </span>
          <h1>Guidance for families at home</h1>
          <p>Warm, practical advice on caring for an aging loved one at home — from the {business.shortName} team.</p>
        </div>
      </section>

      {featured && (
        <section style={{ paddingBottom: 0 }}>
          <div className="wrap">
            <div className="sec-head reveal" style={{ textAlign: 'left', margin: '0 0 24px' }}>
              <span className="eyebrow">
                <GuardMark /> Featured
              </span>
            </div>
            <div className="blog-grid" style={{ marginBottom: 8 }}>
              <BlogCard post={featured} />
            </div>
          </div>
        </section>
      )}

      <section className="blog-wrap">
        <div className="wrap">
          <div className="blog-toolbar">
            <div className="blog-search">
              <input
                type="search"
                placeholder="Search articles…"
                value={query}
                onChange={handleSearch}
                aria-label="Search blog articles"
              />
            </div>
            <div className="blog-cats" role="group" aria-label="Filter by category">
              <button
                type="button"
                className={`chip ${category === 'All' ? 'active' : ''}`}
                onClick={() => handleCategory('All')}
              >
                All
              </button>
              {blogCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`chip ${category === cat ? 'active' : ''}`}
                  onClick={() => handleCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {pageItems.length === 0 ? (
            <p className="blog-empty">No articles match your search. Try a different keyword or category.</p>
          ) : (
            <div className="blog-grid">
              {pageItems.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="pagination">
              <button type="button" disabled={page === 1} onClick={() => setPage((p) => p - 1)} aria-label="Previous page">
                ‹
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  className={n === page ? 'active' : ''}
                  onClick={() => setPage(n)}
                  aria-current={n === page ? 'page' : undefined}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                aria-label="Next page"
              >
                ›
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
