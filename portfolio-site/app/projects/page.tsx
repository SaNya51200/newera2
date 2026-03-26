import ProjectCard from '../components/ProjectCard'

interface Project {
  title: string
  description: string
  technologies: string[]
  link: string
}

const projects: Project[] = [
  {
    title: 'Интернет-магазин',
    description: 'Полнофункциональный интернет-магазин с корзиной, фильтрацией товаров и системой оплаты',
    technologies: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
    link: 'https://example.com/shop'
  },
  {
    title: 'Приложение для управления задачами',
    description: 'React приложение для создания, редактирования и отслеживания выполнения задач с синхронизацией в облаке',
    technologies: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    link: 'https://example.com/tasks'
  },
  {
    title: 'Социальная сеть',
    description: 'Платформа для обмена контентом с возможностью создания профилей, подписок и комментариев',
    technologies: ['Next.js', 'React', 'Node.js', 'MongoDB'],
    link: 'https://example.com/social'
  }
]

export default function ProjectsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Мои проекты</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard 
            key={project.title}
            {...project}
          />
        ))}
      </div>
    </div>
  )
}
