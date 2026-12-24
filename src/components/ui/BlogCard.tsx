import { Link } from 'react-router-dom'
import { postDate, type Post } from '../../lib/usePosts'

/** One post in a list; `wide` is the large featured version. */
export function BlogCard({ post, wide = false }: { post: Post; wide?: boolean }) {
  return (
    <Link to={`/blogs/${post.slug}`} className={`group flex h-full flex-col overflow-hidden rounded-[14px] border border-rule bg-white text-left transition hover:border-blue hover:shadow-lg ${wide ? 'lg:flex-row' : ''}`}>
      {post.cover && <img src={post.cover} alt="" loading="lazy" className={`aspect-[16/9] w-full object-cover ${wide ? 'lg:w-1/2' : ''}`} />}
      <div className={`flex flex-1 flex-col gap-2 p-5 ${wide ? 'justify-center lg:p-8' : ''}`}>
        <p className="text-sm font-bold text-blue">{[post.category, postDate(post.publishedAt)].filter(Boolean).join(' · ')}</p>
        <h3 className={`font-display font-bold text-ink group-hover:text-blue ${wide ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{post.title}</h3>
        {post.excerpt && <p className="text-[15px] text-steel">{post.excerpt}</p>}
        <span className="mt-auto pt-2 text-sm font-bold text-blue">Read article →</span>
      </div>
    </Link>
  )
}
