export const TYPEWRITER_TEXTS = [
  'Ruby on Rails Developer',
  'E-Commerce Specialist',
  'API Developer',
  'Full Stack Engineer',
];

export const SKILLS = {
  Backend:  [
    'Ruby on Rails', 'Ruby', 'Spree Commerce', 'Sidekiq', 'REST APIs',
    'ActiveRecord', 'Action Mailer', 'Hotwire', 'Turbo', 'Stimulus',
    'RSpec', 'OOP', 'MVC Architecture',
  ],
  Frontend: ['JavaScript', 'React', 'HTML5', 'CSS3', 'jQuery', 'ERB'],
  Database: ['PostgreSQL', 'MySQL', 'Redis', 'Query Optimisation', 'Database Design'],
  DevOps:   ['AWS', 'Git', 'CI/CD', 'Docker'],
  Tools:    ['Klaviyo', 'GitHub', 'Agile', 'Active Merchant', 'Stripe'],
};

export const CATEGORY_META = {
  Backend:  { color: '#3B82F6', icon: '⚙️',  label: 'Backend'  },
  Frontend: { color: '#8B5CF6', icon: '🎨',  label: 'Frontend' },
  Database: { color: '#10B981', icon: '🗄️', label: 'Database' },
  DevOps:   { color: '#F59E0B', icon: '🚀',  label: 'DevOps'   },
  Tools:    { color: '#EF4444', icon: '🔧',  label: 'Tools'    },
};

export const EXPERIENCE = [
  {
    id: 1,
    title: 'Senior Software Developer',
    company: 'Bluebash',
    period: 'Nov 2025 – Present',
    current: true,
    bullets: [
      'Leading a major platform upgrade — migrating legacy frontend code to Hotwire (Turbo + Stimulus) to improve page speed and user experience while modernising the Rails backend architecture.',
      'Owning end-to-end feature delivery on a production e-commerce platform handling digital product sales and event ticketing, from requirements to deployment.',
      'Mentored a junior developer from zero — covering Ruby on Rails fundamentals, JavaScript, frontend skills, and independent task ownership.',
      'Expanding frontend capability with React through practical implementation on live product use cases.',
    ],
  },
  {
    id: 2,
    title: 'Software Developer',
    company: 'Bluebash',
    period: 'Dec 2024 – Nov 2025',
    current: false,
    bullets: [
      'Eliminated third-party platform dependency by building an in-house digital product and e-ticket sales system — giving the client full control over ticket lifecycle management, status tracking, and scanning workflows.',
      'Designed and implemented a RESTful API layer integrating Klaviyo for automated marketing flows.',
      "Resolved complex payment processing issues within Spree Commerce's Active Merchant + Stripe integration.",
      'Built and maintained multiple API integrations with third-party services, handling authentication, error recovery, and data consistency.',
    ],
  },
  {
    id: 3,
    title: 'Associate Software Developer',
    company: 'Bluebash',
    period: 'Nov 2022 – Dec 2024',
    current: false,
    bullets: [
      'Built core e-commerce functionality using Ruby on Rails and Spree Commerce — catalog management, cart and checkout flows, order management, and event ticketing features.',
      'Developed and optimised PostgreSQL database schemas and ActiveRecord queries to improve application performance.',
      'Implemented background job pipelines using Sidekiq and Redis for async processing.',
      'Contributed to REST API development consumed by web clients.',
    ],
  },
  {
    id: 4,
    title: 'Associate Software Developer Intern',
    company: 'Bluebash',
    period: 'May 2022 – Oct 2022',
    current: false,
    bullets: [
      'Learned Ruby on Rails from the ground up, progressing to contribute to live production features within the same 6-month period.',
      'Gained hands-on experience with PostgreSQL, ActiveRecord, and Rails MVC architecture through real codebase contributions.',
      'Developed foundational skills in Git workflows, code reviews, and agile team practices.',
    ],
  },
];
