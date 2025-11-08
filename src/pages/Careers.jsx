import { useState, useEffect } from 'react'
import api from '../api/axios'
import ApplicationModal from '../components/ApplicationModal'

export default function Careers() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedJob, setSelectedJob] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // 🧩 Default fallback job openings
  const defaultJobs = [
    {
      id: 1,
      title: 'Frontend Developer',
      department: 'Engineering',
      location: 'Remote / Bengaluru, India',
      description: `
        <p>We’re looking for a talented Frontend Developer skilled in React and TailwindCSS
        to build modern, responsive user interfaces. You’ll collaborate with backend developers
        and designers to bring intuitive digital experiences to life.</p>
        <ul>
          <li>2+ years experience in React</li>
          <li>Strong skills in JavaScript, TailwindCSS, and REST APIs</li>
          <li>Experience with version control (Git)</li>
        </ul>
      `,
      tags_list: ['React', 'TailwindCSS', 'JavaScript'],
    },
    {
      id: 2,
      title: 'Backend Developer (Django)',
      department: 'Engineering',
      location: 'Remote / Hyderabad, India',
      description: `
        <p>Join our backend team to design and implement scalable APIs using Django and Django REST Framework.
        You’ll help architect high-performance systems and work closely with frontend engineers.</p>
        <ul>
          <li>3+ years experience with Python & Django</li>
          <li>Strong understanding of REST APIs and PostgreSQL</li>
          <li>Experience deploying apps on AWS or similar</li>
        </ul>
      `,
      tags_list: ['Django', 'Python', 'REST API', 'PostgreSQL'],
    },
    {
      id: 3,
      title: 'UI/UX Designer',
      department: 'Design',
      location: 'Remote',
      description: `
        <p>We’re seeking a creative designer who can turn complex ideas into elegant, user-friendly designs.
        You’ll create wireframes, mockups, and prototypes that define our brand experience.</p>
        <ul>
          <li>Proficiency in Figma or Adobe XD</li>
          <li>Understanding of user-centered design principles</li>
          <li>Excellent communication & collaboration skills</li>
        </ul>
      `,
      tags_list: ['Figma', 'UI Design', 'UX Research'],
    },
  ]

  useEffect(() => {
    fetchJobs()
  }, [])

  const fetchJobs = async () => {
    try {
      const response = await api.get('/api/jobs/?status=open')
      const data = response.data.results || response.data

      if (data && data.length > 0) {
        setJobs(data)
      } else {
        setJobs(defaultJobs)
      }
    } catch (error) {
      console.error('Error fetching jobs:', error)
      setJobs(defaultJobs)
    } finally {
      setLoading(false)
    }
  }

  const handleApply = (job) => {
    setSelectedJob(job)
    setIsModalOpen(true)
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedJob(null)
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p>Loading job openings...</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-4 text-center">Careers</h1>
      <p className="text-center text-gray-600 mb-12">
        Join our team and help build the future of technology
      </p>
      <div className="space-y-6">
        {jobs.length === 0 ? (
          <p className="text-center text-gray-600">
            No open positions at the moment. Check back soon!
          </p>
        ) : (
          jobs.map((job) => (
            <div key={job.id} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold mb-2">{job.title}</h3>
                  <div className="flex flex-wrap gap-4 text-gray-600 mb-4">
                    <span>{job.department}</span>
                    <span>•</span>
                    <span>{job.location}</span>
                  </div>
                  <div
                    className="prose max-w-none mb-4"
                    dangerouslySetInnerHTML={{ __html: job.description }}
                  />
                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.tags_list?.map((tag, idx) => (
                      <span
                        key={idx}
                        className="bg-primary-100 text-primary-700 px-2 py-1 rounded text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => handleApply(job)}
                  className="ml-4 bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition"
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      {isModalOpen && selectedJob && (
        <ApplicationModal job={selectedJob} onClose={handleModalClose} />
      )}
    </div>
  )
}
