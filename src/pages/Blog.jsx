import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

export default function Blog() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  // Default fallback blogs
  const defaultBlogs = [
    {
      id: 1,
      title: 'How AI is Transforming Businesses in 2025',
      summary: 'Discover how artificial intelligence is revolutionizing industries — from automation to smarter decision-making.',
      tags_list: ['AI', 'Business', 'Innovation'],
      author_name: 'Vishnu Kumar',
      published_at: '2025-09-21',
      slug: 'ai-transforming-businesses-2025',
    },
    {
      id: 2,
      title: 'Building Scalable Web Apps with Django & React',
      summary: 'A practical guide on how to create fast, scalable, and modern web applications using Django and React.',
      tags_list: ['Django', 'React', 'Web Development'],
      author_name: 'Tech Team',
      published_at: '2025-08-14',
      slug: 'django-react-scalable-webapps',
    },
    {
      id: 3,
      title: 'Mastering TailwindCSS for Modern UI Design',
      summary: 'Learn how to create beautiful, responsive, and fast-loading interfaces using TailwindCSS.',
      tags_list: ['TailwindCSS', 'Frontend', 'Design'],
      author_name: 'Design Studio',
      published_at: '2025-07-05',
      slug: 'mastering-tailwindcss-modern-ui',
    },
  ]

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      const response = await api.get('/api/blogposts/')
      const data = response.data.results || response.data

      if (data && data.length > 0) {
        setPosts(data)
      } else {
        setPosts(defaultBlogs)
      }
    } catch (error) {
      console.error('Error fetching blog posts:', error)
      setPosts(defaultBlogs)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p>Loading blog posts...</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-4 text-center">Blog</h1>
      <p className="text-center text-gray-600 mb-12">
        Latest insights and updates from our team
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <Link
            key={post.id}
            to={`/blog/${post.slug}`}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
          >
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
              {post.summary && (
                <p className="text-gray-600 mb-4">{post.summary}</p>
              )}
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags_list?.map((tag, idx) => (
                  <span
                    key={idx}
                    className="bg-primary-100 text-primary-700 px-2 py-1 rounded text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="text-sm text-gray-500">
                {post.author_name && <span>By {post.author_name}</span>}
                {post.published_at && (
                  <span className="ml-2">
                    • {new Date(post.published_at).toLocaleDateString()}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
