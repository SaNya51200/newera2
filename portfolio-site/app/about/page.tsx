export default function AboutPage() {
  const skills = [
    'React',
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'JavaScript',
    'HTML/CSS',
    'Node.js',
    'REST API'
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Обо мне</h1>
      
      <div className="bg-white p-6 rounded-lg shadow-lg mb-6">
        <h2 className="text-xl font-semibold mb-3">Навыки</h2>
        <ul className="grid grid-cols-2 gap-2">
          {skills.map((skill) => (
            <li key={skill} className="flex items-center text-gray-700">
              <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
              {skill}
            </li>
          ))}
        </ul>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold mb-3">Опыт работы</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-lg">Фронтенд разработчик</h3>
            <p className="text-gray-600 text-sm">2024 - по настоящее время</p>
            <p className="text-gray-700 mt-1">Разработка веб-приложений на React и Next.js, работа с современным стеком технологий.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg">Начинающий веб-разработчик</h3>
            <p className="text-gray-600 text-sm">2023 - 2024</p>
            <p className="text-gray-700 mt-1">Изучение основ веб-разработки, создание простых проектов на HTML, CSS, JavaScript.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
