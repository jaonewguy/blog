export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer-inner">
        <p>© {new Date().getFullYear()} Field Notes. Built with Vite &amp; React.</p>
        <div className="footer-links">
          <a href="https://github.com" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="mailto:hello@example.com">Email</a>
          <a href="/rss.xml">RSS</a>
        </div>
      </div>
    </footer>
  )
}
