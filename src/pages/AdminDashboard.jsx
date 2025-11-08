import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js'
import { Bar, Doughnut } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
)

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loginData, setLoginData] = useState({ username: '', password: '' })
  const [applications, setApplications] = useState([])
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({
    job: '',
    status: '',
    minScore: '',
    search: '',
  })

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      setIsAuthenticated(true)
      fetchData()
    }
  }, [])

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await api.post('/api/auth/login/', loginData)
      localStorage.setItem('token', response.data.key)
      setIsAuthenticated(true)
      fetchData()
    } catch (error) {
      alert('Login failed. Please check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  const fetchData = async () => {
    try {
      const [appsRes, jobsRes] = await Promise.all([
        api.get('/api/applications/'),
        api.get('/api/jobs/'),
      ])
      setApplications(appsRes.data.results || appsRes.data)
      setJobs(jobsRes.data.results || jobsRes.data)
    } catch (error) {
      console.error('Error fetching data:', error)
      if (error.response?.status === 401) {
        localStorage.removeItem('token')
        setIsAuthenticated(false)
      }
    }
  }

  const handleRegenerate = async (appId) => {
    try {
      await api.post(`/api/applications/${appId}/regenerate/`)
      fetchData()
      alert('Summary regenerated successfully!')
    } catch (error) {
      alert('Failed to regenerate summary')
    }
  }

  const updateStatus = async (appId, newStatus) => {
    try {
      await api.patch(`/api/applications/${appId}/`, { status: newStatus })
      fetchData()
    } catch (error) {
      alert('Failed to update status')
    }
  }

  const filteredApplications = applications.filter((app) => {
    if (filters.job && app.job !== parseInt(filters.job)) return false
    if (filters.status && app.status !== filters.status) return false
    if (filters.minScore && (app.ai_fit_score || 0) < parseFloat(filters.minScore)) return false
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      if (
        !app.name.toLowerCase().includes(searchLower) &&
        !app.email.toLowerCase().includes(searchLower) &&
        !app.job_title?.toLowerCase().includes(searchLower)
      ) {
        return false
      }
    }
    return true
  })

  const chartData = {
    labels: jobs.map((j) => j.title),
    datasets: [
      {
        label: 'Applications',
        data: jobs.map((j) =>
          applications.filter((a) => a.job === j.id).length
        ),
        backgroundColor: 'rgba(14, 165, 233, 0.5)',
        borderColor: 'rgba(14, 165, 233, 1)',
        borderWidth: 1,
      },
    ],
  }

  const statusData = {
    labels: ['New', 'Reviewed', 'Shortlisted', 'Rejected'],
    datasets: [
      {
        data: [
          applications.filter((a) => a.status === 'new').length,
          applications.filter((a) => a.status === 'reviewed').length,
          applications.filter((a) => a.status === 'shortlisted').length,
          applications.filter((a) => a.status === 'rejected').length,
        ],
        backgroundColor: [
          'rgba(59, 130, 246, 0.5)',
          'rgba(251, 191, 36, 0.5)',
          'rgba(34, 197, 94, 0.5)',
          'rgba(239, 68, 68, 0.5)',
        ],
      },
    ],
  }

  const avgFitScore =
    applications.length > 0
      ? (
          applications.reduce((sum, a) => sum + (a.ai_fit_score || 0), 0) /
          applications.length
        ).toFixed(2)
      : 0

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6 text-center">Admin Login</h1>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Username</label>
            <input
              type="text"
              value={loginData.username}
              onChange={(e) =>
                setLoginData({ ...loginData, username: e.target.value })
              }
              required
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
              required
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Admin Dashboard</h1>
        <button
          onClick={() => {
            localStorage.removeItem('token')
            navigate('/')
          }}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-600 mb-2">Total Applications</h3>
          <p className="text-3xl font-bold">{applications.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-600 mb-2">Average Fit Score</h3>
          <p className="text-3xl font-bold">{avgFitScore}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-gray-600 mb-2">Open Jobs</h3>
          <p className="text-3xl font-bold">
            {jobs.filter((j) => j.status === 'open').length}
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-4">Applications by Job</h3>
          <Bar data={chartData} />
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-4">Status Distribution</h3>
          <Doughnut data={statusData} />
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h3 className="text-xl font-semibold mb-4">Filters</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Job</label>
            <select
              value={filters.job}
              onChange={(e) => setFilters({ ...filters, job: e.target.value })}
              className="w-full border rounded-lg px-4 py-2"
            >
              <option value="">All Jobs</option>
              {jobs.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Status</label>
            <select
              value={filters.status}
              onChange={(e) =>
                setFilters({ ...filters, status: e.target.value })
              }
              className="w-full border rounded-lg px-4 py-2"
            >
              <option value="">All Statuses</option>
              <option value="new">New</option>
              <option value="reviewed">Reviewed</option>
              <option value="shortlisted">Shortlisted</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Min Score</label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="1"
              value={filters.minScore}
              onChange={(e) =>
                setFilters({ ...filters, minScore: e.target.value })
              }
              className="w-full border rounded-lg px-4 py-2"
              placeholder="0.0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Search</label>
            <input
              type="text"
              value={filters.search}
              onChange={(e) =>
                setFilters({ ...filters, search: e.target.value })
              }
              className="w-full border rounded-lg px-4 py-2"
              placeholder="Name, email, job..."
            />
          </div>
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Job
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Fit Score
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredApplications.map((app) => (
              <tr key={app.id}>
                <td className="px-6 py-4 whitespace-nowrap">{app.name}</td>
                <td className="px-6 py-4 whitespace-nowrap">{app.email}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {app.job_title || 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {app.ai_fit_score
                    ? (app.ai_fit_score * 100).toFixed(1) + '%'
                    : 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <select
                    value={app.status}
                    onChange={(e) => updateStatus(app.id, e.target.value)}
                    className="border rounded px-2 py-1"
                  >
                    <option value="new">New</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </td>
                <td className="px-6 py-4 whitespace-nowrap space-x-2">
                  <button
                    onClick={() => handleRegenerate(app.id)}
                    className="text-primary-600 hover:text-primary-700 text-sm"
                  >
                    Regenerate
                  </button>
                  {app.resume_file && (
                    <a
                      href={app.resume_file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-700 text-sm"
                    >
                      View Resume
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

