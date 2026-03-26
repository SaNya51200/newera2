interface ProjectCardProps {
  title: string
  description: string
  technologies: string[]
  link?: string
}

export default function ProjectCard({ 
  title, 
  description, 
  technologies,
  link 
}: ProjectCardProps) {
  return (
    <div className="group flex flex-col bg-white border border-gray-100 rounded-lg p-6 shadow-sm hover:shadow-xl transition-all duration-300">
      <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-blue-600">{title}</h3>
      <p className="text-gray-600 mb-6 flex-grow">{description}</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {technologies.map((tech, i) => (
          <span 
            key={i} 
            className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full border border-blue-200"
          >
            {tech}
          </span>
        ))}
      </div>
      {link && (
        <a 
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-blue-600 hover:text-blue-800 font-medium transition"
        >
          Посмотреть проект →
        </a>
      )}
    </div>
  )
}
