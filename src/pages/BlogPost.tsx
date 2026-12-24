import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BlogBody } from '../components/ui/BlogBody'
import { postDate, useBlog, type Post } from '../lib/usePosts'

export default function BlogPost() {
  const { slug = '' } = useParams()
  const { data, error } = useBlog<{ post: Post }>(`/posts/${encodeURIComponent(slug)}`)
  const post = data?.post

  useEffect(() => {
    if (!post) return
    document.title = `${post.title} / SAN Engineering Solutions`
    document.querySelector('meta[name="description"]')?.setAttribute('content', post.excerpt || post.title)
  }, [post])

  return (
    <article className="bg-white px-4 pb-12 pt-28 lg:pb-16 lg:pt-32">
      <div className="mx-auto max-w-3xl">
        <Link to="/blogs" className="font-bold text-blue hover:text-ink">← All blogs</Link>
        {error && <p className="mt-6 font-semibold text-navy">{error}</p>}
        {!post && !error && <p className="mt-6 text-steel">Loading…</p>}
        {post && (
          <>
            <header className="mt-6 text-center">
              <p className="text-sm font-bold text-blue">{[post.category, postDate(post.publishedAt), post.author && `By ${post.author}`].filter(Boolean).join(' · ')}</p>
              <h1 className="mt-3 !text-[clamp(1.9rem,4vw,3rem)] break-words">{post.title}</h1>
              {post.excerpt && <p className="mt-4 text-lg text-steel">{post.excerpt}</p>}
            </header>
            {post.cover && <img src={post.cover} alt="" className="mt-8 w-full rounded-[14px]" />}
            <div className="mt-8"><BlogBody text={post.body ?? ''} /></div>
          </>
        )}
      </div>
    </article>
  )
}
