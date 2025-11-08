import { useState } from 'react'

export default function ResumeBuilder() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    summary: '',
    experience: [{ company: '', role: '', duration: '', description: '' }],
    education: [{ school: '', degree: '', year: '' }],
    skills: '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleExperienceChange = (index, field, value) => {
    const newExp = [...formData.experience]
    newExp[index][field] = value
    setFormData({ ...formData, experience: newExp })
  }

  const addExperience = () => {
    setFormData({
      ...formData,
      experience: [
        ...formData.experience,
        { company: '', role: '', duration: '', description: '' },
      ],
    })
  }

  const removeExperience = (index) => {
    setFormData({
      ...formData,
      experience: formData.experience.filter((_, i) => i !== index),
    })
  }

  const handleEducationChange = (index, field, value) => {
    const newEdu = [...formData.education]
    newEdu[index][field] = value
    setFormData({ ...formData, education: newEdu })
  }

  const addEducation = () => {
    setFormData({
      ...formData,
      education: [...formData.education, { school: '', degree: '', year: '' }],
    })
  }

  const removeEducation = (index) => {
    setFormData({
      ...formData,
      education: formData.education.filter((_, i) => i !== index),
    })
  }

  const exportToPDF = () => {
    window.print()
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">Resume Builder</h1>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <form className="space-y-6">
          {/* Personal Info */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2"
                />
              </div>
            </div>
          </section>

          {/* Summary */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Professional Summary</h2>
            <textarea
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              rows={4}
              className="w-full border rounded-lg px-4 py-2"
            />
          </section>

          {/* Experience */}
          <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold">Experience</h2>
              <button
                type="button"
                onClick={addExperience}
                className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
              >
                Add Experience
              </button>
            </div>
            {formData.experience.map((exp, idx) => (
              <div key={idx} className="border rounded-lg p-4 mb-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="Company"
                    value={exp.company}
                    onChange={(e) =>
                      handleExperienceChange(idx, 'company', e.target.value)
                    }
                    className="border rounded-lg px-4 py-2"
                  />
                  <input
                    type="text"
                    placeholder="Role"
                    value={exp.role}
                    onChange={(e) =>
                      handleExperienceChange(idx, 'role', e.target.value)
                    }
                    className="border rounded-lg px-4 py-2"
                  />
                  <input
                    type="text"
                    placeholder="Duration"
                    value={exp.duration}
                    onChange={(e) =>
                      handleExperienceChange(idx, 'duration', e.target.value)
                    }
                    className="border rounded-lg px-4 py-2"
                  />
                </div>
                <textarea
                  placeholder="Description"
                  value={exp.description}
                  onChange={(e) =>
                    handleExperienceChange(idx, 'description', e.target.value)
                  }
                  rows={3}
                  className="w-full border rounded-lg px-4 py-2 mb-2"
                />
                <button
                  type="button"
                  onClick={() => removeExperience(idx)}
                  className="text-red-600 hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            ))}
          </section>

          {/* Education */}
          <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold">Education</h2>
              <button
                type="button"
                onClick={addEducation}
                className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
              >
                Add Education
              </button>
            </div>
            {formData.education.map((edu, idx) => (
              <div key={idx} className="border rounded-lg p-4 mb-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="School"
                    value={edu.school}
                    onChange={(e) =>
                      handleEducationChange(idx, 'school', e.target.value)
                    }
                    className="border rounded-lg px-4 py-2"
                  />
                  <input
                    type="text"
                    placeholder="Degree"
                    value={edu.degree}
                    onChange={(e) =>
                      handleEducationChange(idx, 'degree', e.target.value)
                    }
                    className="border rounded-lg px-4 py-2"
                  />
                  <input
                    type="text"
                    placeholder="Year"
                    value={edu.year}
                    onChange={(e) =>
                      handleEducationChange(idx, 'year', e.target.value)
                    }
                    className="border rounded-lg px-4 py-2"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeEducation(idx)}
                  className="mt-2 text-red-600 hover:text-red-700"
                >
                  Remove
                </button>
              </div>
            ))}
          </section>

          {/* Skills */}
          <section>
            <h2 className="text-2xl font-semibold mb-4">Skills</h2>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="Comma-separated skills"
              className="w-full border rounded-lg px-4 py-2"
            />
          </section>

          <div className="flex space-x-4">
            <button
              type="button"
              onClick={exportToPDF}
              className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700"
            >
              Export to PDF
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700"
            >
              Print
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

