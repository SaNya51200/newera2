export interface BlogPost {
  id: number
  title: string
  slug: string
  excerpt: string
  content: string
  date: string
  author: string
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Введение в Next.js',
    slug: 'introduction-to-nextjs',
    excerpt: 'Основы Next.js и преимущества серверного рендеринга',
    content: `Next.js — это мета-фреймворк для React, который предоставляет множество полезных функций для создания веб-приложений.

Основные преимущества Next.js:
- Static Site Generation (SSG) для оптимальной производительности
- Server-Side Rendering (SSR) для SEO-оптимизации
- Встроенная оптимизация изображений
- API routes для быстрого создания API
- Автоматическая код-сплиттинг

Next.js помогает разработчикам создавать быстрые, масштабируемые приложения с минимальной конфигурацией.`,
    date: '2026-01-15',
    author: 'Иван Иванов'
  },
  {
    id: 2,
    title: 'React хуки в деталях',
    slug: 'react-hooks-explained',
    excerpt: 'Глубокое погружение в React хуки: useState, useEffect и другие',
    content: `React хуки — это функции, которые позволяют "подключаться" к состоянию React и другим особенностям из функциональных компонентов.

Основные хуки:
- useState: управление состоянием
- useEffect: выполнение побочных эффектов
- useContext: доступ к контексту
- useReducer: сложное управление состоянием

Хуки упростили разработку React приложений, позволяя избежать необходимости использования классовых компонентов.`,
    date: '2026-01-20',
    author: 'Мария Петрова'
  },
  {
    id: 3,
    title: 'TypeScript для фронтенд разработчиков',
    slug: 'typescript-guide',
    excerpt: 'Практическое руководство по использованию TypeScript в веб-разработке',
    content: `TypeScript добавляет статическую типизацию к JavaScript, что помогает избежать ошибок на ранней стадии разработки.

Основные концепции TypeScript:
- Типы данных: string, number, boolean, any, etc.
- Интерфейсы для определения контрактов
- Классы и наследование
- Обобщения (Generics)
- Модули и экспорт

Использование TypeScript значительно улучшает качество кода и облегчает совместную разработку в команде.`,
    date: '2026-01-25',
    author: 'Павел Сидоров'
  }
]
