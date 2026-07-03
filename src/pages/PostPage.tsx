import { Link, Navigate, useParams } from 'react-router-dom'
import { getPostBySlug, posts } from '../data/posts'
import { formatDate } from '../lib/formatDate'

export default function PostPage() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getPostBySlug(slug) : undefined

  if (!post) return <Navigate to="/404" replace />

  const index = posts.findIndex((p) => p.slug === post.slug)
  const prev = posts[index + 1]
  const next = posts[index - 1]

  return (
    <article className="wrap post">
      <Link to="/" className="back-link">
        &larr; All posts
      </Link>

      <header className="post-header">
        <div className="post-card-meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="dot" aria-hidden="true">
            &middot;
          </span>
          <span>{post.readingTime}</span>
        </div>
        <h1>{post.title}</h1>
        <div className="post-card-tags">
          {post.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div
        className="post-content"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <nav className="post-pagination">
        {prev ? (
          <Link to={`/posts/${prev.slug}`} className="pagination-link prev">
            <span className="pagination-label">&larr; Older</span>
            <span className="pagination-title">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/posts/${next.slug}`} className="pagination-link next">
            <span className="pagination-label">Newer &rarr;</span>
            <span className="pagination-title">{next.title}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  )
}
