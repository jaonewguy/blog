import { Link } from 'react-router-dom'
import type { Post } from '../data/posts'
import { formatDate } from '../lib/formatDate'

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="post-card">
      <Link to={`/posts/${post.slug}`} className="post-card-link">
        <div className="post-card-meta">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="dot" aria-hidden="true">
            &middot;
          </span>
          <span>{post.readingTime}</span>
        </div>
        <h2 className="post-card-title">{post.title}</h2>
        <p className="post-card-excerpt">{post.excerpt}</p>
        <div className="post-card-tags">
          {post.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </Link>
    </article>
  )
}
