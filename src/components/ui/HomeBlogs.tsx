import { Link } from 'react-router-dom'
import { useBlog, type Post } from '../../lib/usePosts'
import { BlogCard } from './BlogCard'

/** Posts ticked "Show on Home page" in the admin. The section is absent until there is at least one. */
export function HomeBlogs() {
  const { data } = useBlog<{ posts: Post[] }>('/posts')
  const posts = data?.posts.filter((p) => p.showOnHome).slice(0, 3) ?? []
  if (!posts.length) return null
  return (
    <section className="border-b border-rule bg-white py-12 lg:py-16" aria-label="From our blog">
      <div className="wrap text-center">
        <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">From our blog</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-5">
          {posts.map((p) => <div key={p._id} className="w-full sm:w-[360px]"><BlogCard post={p} /></div>)}
        </div>
        <Link to="/blogs" className="mt-6 inline-block font-bold text-blue hover:text-ink">View all blogs →</Link>
      </div>
    </section>
  )
}
