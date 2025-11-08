import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../api/axios'

export default function BlogDetail() {
  const { slug } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPost()
  }, [slug])

  const fetchPost = async () => {
    try {
      const response = await api.get(`/api/blogposts/`)
      const posts = response.data.results || response.data
      const foundPost = posts.find(p => p.slug === slug)
      setPost(foundPost)
    } catch (error) {
      console.error('Error fetching blog post:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p>Loading...</p>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p>Post not found</p>
        <Link to="/blog" className="text-primary-600 hover:text-primary-700">
          Back to Blog
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/blog" className="text-primary-600 hover:text-primary-700 mb-4 inline-block">
        ← Back to Blog
      </Link>
      <article>
        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
        <div className="text-gray-600 mb-8">
          {post.author_name && <span>By {post.author_name}</span>}
          {post.published_at && (
            <span className="ml-2">
              • {new Date(post.published_at).toLocaleDateString()}
            </span>
          )}
        </div>
        <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
        {post.tags_list && post.tags_list.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {post.tags_list.map((tag, idx) => (
              <span
                key={idx}
                className="bg-primary-100 text-primary-700 px-3 py-1 rounded text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </article>
    </div>
  )
}

