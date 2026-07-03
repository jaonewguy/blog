export default function About() {
  return (
    <div className="wrap post">
      <header className="post-header">
        <h1>About</h1>
      </header>
      <div className="post-content">
        <p>
          This is a small blog built with Vite and React. It exists to
          collect short, honest notes on design and software &mdash; nothing
          more elaborate than that.
        </p>
        <p>
          The scaffold is intentionally minimal: a handful of posts stored as
          plain data, a couple of pages, and a theme that gets out of the
          way. Add new posts in <code>src/data/posts.ts</code>, or swap this
          page's copy for your own.
        </p>
      </div>
    </div>
  )
}
