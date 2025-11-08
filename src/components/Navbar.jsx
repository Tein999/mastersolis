import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigate = useNavigate()
  const isAuthenticated = !!localStorage.getItem('token')

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/')
    window.location.reload()
  }

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link to="/" className="flex items-center">
              <span className="text-2xl font-bold text-primary-600">Mastersolis</span>
            </Link>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link
                to="/"
                className="inline-flex items-center px-1 pt-1 text-gray-900 hover:text-primary-600"
              >
                Home
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center px-1 pt-1 text-gray-900 hover:text-primary-600"
              >
                About
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center px-1 pt-1 text-gray-900 hover:text-primary-600"
              >
                Services
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center px-1 pt-1 text-gray-900 hover:text-primary-600"
              >
                Projects
              </Link>
              <Link
                to="/careers"
                className="inline-flex items-center px-1 pt-1 text-gray-900 hover:text-primary-600"
              >
                Careers
              </Link>
              <Link
                to="/blog"
                className="inline-flex items-center px-1 pt-1 text-gray-900 hover:text-primary-600"
              >
                Blog
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center px-1 pt-1 text-gray-900 hover:text-primary-600"
              >
                Contact
              </Link>
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-4">
            <Link
              to="/resume-builder"
              className="text-gray-900 hover:text-primary-600"
            >
              Resume Builder
            </Link>
            {isAuthenticated ? (
              <>
                <Link
                  to="/admin"
                  className="text-gray-900 hover:text-primary-600"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/admin"
                className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
              >
                Admin Login
              </Link>
            )}
          </div>
          <div className="sm:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-900 hover:text-primary-600"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="sm:hidden">
          <div className="pt-2 pb-3 space-y-1">
            <Link to="/" className="block px-3 py-2 text-gray-900">Home</Link>
            <Link to="/about" className="block px-3 py-2 text-gray-900">About</Link>
            <Link to="/services" className="block px-3 py-2 text-gray-900">Services</Link>
            <Link to="/projects" className="block px-3 py-2 text-gray-900">Projects</Link>
            <Link to="/careers" className="block px-3 py-2 text-gray-900">Careers</Link>
            <Link to="/blog" className="block px-3 py-2 text-gray-900">Blog</Link>
            <Link to="/contact" className="block px-3 py-2 text-gray-900">Contact</Link>
            <Link to="/resume-builder" className="block px-3 py-2 text-gray-900">Resume Builder</Link>
            {isAuthenticated ? (
              <>
                <Link to="/admin" className="block px-3 py-2 text-gray-900">Dashboard</Link>
                <button onClick={handleLogout} className="block w-full text-left px-3 py-2 text-gray-900">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/admin" className="block px-3 py-2 text-gray-900">Admin Login</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

