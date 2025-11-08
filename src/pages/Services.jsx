export default function Services() {
  const services = [
    {
      title: 'AI Integration',
      description: 'Integrate AI capabilities into your applications with OpenAI, Gemini, and custom models.',
      icon: '🤖',
    },
    {
      title: 'Full-Stack Development',
      description: 'End-to-end web application development using Django, React, and modern frameworks.',
      icon: '💻',
    },
    {
      title: 'Resume Processing',
      description: 'AI-powered resume parsing and candidate matching for HR departments.',
      icon: '📄',
    },
    {
      title: 'Content Generation',
      description: 'Automated content creation, summarization, and optimization using AI.',
      icon: '✍️',
    },
    {
      title: 'Cloud Deployment',
      description: 'Deploy and scale your applications on AWS, Azure, or other cloud platforms.',
      icon: '☁️',
    },
    {
      title: 'Consulting',
      description: 'Expert guidance on technology strategy and implementation.',
      icon: '💡',
    },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-4 text-center">Our Services</h1>
      <p className="text-center text-gray-600 mb-12">
        Comprehensive technology solutions tailored to your needs
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, idx) => (
          <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="text-4xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

