import { useMemo, useState } from 'react'
import PostCard from '../components/PostCard'
import { getAllTags, posts } from '../data/posts'

export default function Home() {
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const tags = useMemo(getAllTags, [])

  const visiblePosts = activeTag
    ? posts.filter((post) => post.tags.includes(activeTag))
    : posts

  return (
    <div className="wrap">
      <section className="intro">
        <h1>Notes on design, code, and the occasional tangent.</h1>
        <p>
          A small, quiet corner of the internet. New posts appear
          irregularly, whenever there is something worth saying.
        </p>
      </section>

      <div className="filter-row" role="group" aria-label="Filter by tag">
        <button
          type="button"
          className={activeTag === null ? 'filter active' : 'filter'}
          onClick={() => setActiveTag(null)}
        >
          All
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            className={activeTag === tag ? 'filter active' : 'filter'}
            onClick={() => setActiveTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="post-list">
        {visiblePosts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
        {visiblePosts.length === 0 && (
          <p className="empty">No posts tagged “{activeTag}” yet.</p>
        )}
      </div>
    </div>
  )
}
