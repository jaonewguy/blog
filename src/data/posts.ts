export interface Post {
  slug: string
  title: string
  date: string
  excerpt: string
  tags: string[]
  readingTime: string
  content: string
}

export const posts: Post[] = [
  {
    slug: 'designing-with-less',
    title: 'Designing with less',
    date: '2026-06-18',
    excerpt:
      'Minimalism is not about empty space for its own sake. It is about removing everything that does not serve the reader.',
    tags: ['Design', 'Writing'],
    readingTime: '4 min read',
    content: `
      <p>Minimalism gets mistaken for decoration. White backgrounds, thin type, lots of margin &mdash; the aesthetic is easy to copy. The discipline behind it is not.</p>
      <p>A minimalist page is not one with the least stuff on it. It is one where every remaining element is load-bearing. If you can delete something and the page still works, it was never doing its job.</p>
      <h2>Start by removing, not adding</h2>
      <p>Most design work is additive by default: another badge, another button, another line of helper text. Try the opposite pass. Take a finished layout and ask what happens if each piece disappears. Anything the reader does not miss, cut.</p>
      <blockquote>Perfection is achieved not when there is nothing more to add, but when there is nothing left to take away.</blockquote>
      <p>That applies to prose as much as pixels. The same edit &mdash; cut, reread, cut again &mdash; is what separates a clean paragraph from a padded one.</p>
      <h2>Whitespace has a job</h2>
      <p>Space is not the absence of design, it is a tool for grouping and pacing. Tight spacing says "these things are related." Generous spacing says "take a breath, this is a new idea." Used well, it replaces the borders and dividers a busier layout would need.</p>
      <p>The goal is not fewer pixels. It is a page where the reader never has to think about the page at all.</p>
    `,
  },
  {
    slug: 'a-quiet-case-for-static-sites',
    title: 'A quiet case for static sites',
    date: '2026-05-02',
    excerpt:
      'Not every project needs a server, a database, and a deploy pipeline with five stages. Sometimes a handful of files is the right amount of infrastructure.',
    tags: ['Engineering'],
    readingTime: '6 min read',
    content: `
      <p>There is a particular pleasure in shipping something that is just files. No server to patch, no database migration to run at 2am, no scaling plan for traffic that may never come.</p>
      <p>Static sites got unfashionable for a while, buried under the assumption that "real" applications need real infrastructure. But most content is not an application. A blog post does not need a database round trip. It needs to load fast and stay readable.</p>
      <h2>Complexity is a cost you keep paying</h2>
      <p>Every moving part you add is not a one-time cost, it is a subscription. Dependencies need updates. Servers need patching. Config needs someone who remembers why it is set that way. A static build sidesteps most of that recurring bill.</p>
      <h2>When you actually need more</h2>
      <p>None of this is an argument against dynamic infrastructure when you need it &mdash; user accounts, real-time data, anything genuinely interactive benefits from a real backend. The point is to reach for it because the problem requires it, not because it is the default.</p>
      <p>Start with the simplest thing that could work. Add complexity when the project asks for it, not before.</p>
    `,
  },
  {
    slug: 'on-writing-in-public',
    title: 'On writing in public',
    date: '2026-03-27',
    excerpt:
      'Publishing half-formed ideas feels risky until you notice that the alternative is not publishing anything at all.',
    tags: ['Writing', 'Notes'],
    readingTime: '3 min read',
    content: `
      <p>Most of what I write here is not a finished opinion. It is a note to myself that happens to be public. The bar for publishing is not "this is correct," it is "this is worth thinking about out loud."</p>
      <p>The fear with writing in public is usually about being wrong later. But being visibly wrong, and then updating, is a much better track record than staying quiet and being wrong privately forever.</p>
      <h2>Small and often beats big and rare</h2>
      <p>A short post you actually finish teaches you more than a definitive essay you never ship. Momentum compounds. Perfectionism does not.</p>
      <p>So the goal for this space is simple: write it down, keep it short, publish before it feels ready.</p>
    `,
  },
]

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug)
}

export function getAllTags(): string[] {
  return Array.from(new Set(posts.flatMap((post) => post.tags))).sort()
}
