export interface Experience {
    id: string;
    company: string;
    position: string;
    period: string;
    location: string;
    description: string;
    highlights: string[];
    color: string;
    fullDescription: string;
    responsibilities: string[];
    achievements: {
      title: string;
      description: string;
      metric?: string;
    }[];
    technologies: {
      category: string;
      items: string[];
    }[];
    teamSize?: string;
    companyImage: string;
    gallery: string[];
  }
  
  export const experiences: Experience[] = [
    {
      id: 'poppingArtDesign',
      company: 'PoppingArtDesign',
      position: 'Full-Stack Engineer',
      period: 'Mar 2025 - Present',
      location: 'Austin, TX',
      description: 'Building next-generation web and AI-powered design tools that blend technology with creativity. Responsible for full-stack architecture, UI/UX systems, and product vision.',
      highlights: [
        'Designed and implemented modular design system used across 3+ client projects, improving design-to-code consistency by 200%',
        'Developed AI-assisted resume and branding tools with Next.js, Tailwind, and OpenAI APIs',
        'Deployed scalable microservices on Docker & Nginx, enabling seamless integration between Angular front-end and Spring Boot back-end',
      ],
      color: 'from-cyan-500/20 to-blue-500/20',
      fullDescription: 'As the Full-Stack Engineer at PoppingArtDesign Studio, I lead the development of creative technology products that merge art, design, and software engineering. My work spans full-stack development, UI/UX architecture, and the integration of AI into web tools—creating digital experiences that are both visually refined and technically powerful.',
      responsibilities: [
        'Architect and develop custom web solutions including Shopify storefronts, corporate websites, and SaaS platforms for global clients',
        'Design and implement scalable microservice architectures using Spring Boot, Node.js, and Docker',
        'Build dynamic and high-performance frontends with Next.js, Angular, and Tailwind CSS',
        'Collaborate directly with clients to translate business requirements into intuitive digital experiences',
        'Integrate AI-powered features such as content generation, data visualization, and smart automation into client products',
        'Optimize CI/CD pipelines, deployment workflows, and performance across full-stack applications',
        'Lead technical planning, conduct design reviews, and ensure code quality across multiple projects',
      ],
      achievements: [
        {
          title: 'Custom Shopify Ecosystem',
          description: 'Developed and deployed multiple Shopify storefronts featuring modular product systems, custom Liquid templates, and performance-focused architecture.',
          metric: 'Average 2.5x faster load times vs baseline themes',
        },
        {
          title: 'Corporate Website Platform',
          description: 'Built and launched modern company websites for B2B clients using Next.js and Tailwind, with CMS integration and SEO optimization.',
          metric: 'Improved client site engagement by 60%',
        },
        {
          title: 'AI-Powered Resume & Branding Tool',
          description: 'Created a Next.js + OpenAI-based SaaS platform enabling users to generate, edit, and export resumes and branding materials interactively.',
          metric: 'Reduced content creation time by 80%',
        },
        {
          title: 'CI/CD & Deployment Optimization',
          description: 'Containerized full-stack apps using Docker and automated deployment via Nginx and GitHub Actions, enhancing delivery efficiency and uptime.',
          metric: 'Decreased deployment time by 70%',
        },
      ],
      
      technologies: [
        {
          category: 'Frontend',
          items: ['Next.js', 'React', 'Angular', 'TypeScript', 'Tailwind CSS', 'Bootstrap'],
        },
        {
          category: 'Backend',
          items: ['Spring Boot', 'Node.js', 'Express', 'MongoDB', 'MySQL', 'REST API', 'JWT Auth'],
        },
        {
          category: 'Infrastructure',
          items: ['Docker', 'Nginx', 'AWS EC2', 'Vercel', 'Cloudflare', 'GitHub Actions'],
        },
        {
          category: 'AI & Automation',
          items: ['OpenAI API', 'LangChain', 'Python (Flask)', 'Selenium', 'ChatGPT Function Calling'],
        },
        {
          category: 'Tools & Design',
          items: ['Figma', 'Shopify Liquid', 'Postman', 'VS Code', 'Datadog', 'Notion'],
        },
      ],      
      teamSize: '5 engineers',
      companyImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2V8ZW58MXx8fHwxNzYxODg4Njc5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      gallery: [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2V8ZW58MXx8fHwxNzYxODg4Njc5fDA&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1497366216548-37526070297c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2V8ZW58MXx8fHwxNzYxODg4Njc5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      ],
    },
    {
    id: 'apple',
    company: 'Apple Online Store',
    position: 'Senior Backend Engineer',
    period: 'Mar 2022 - Oct 2024',
    location: 'Austin, TX',
    description: 'Contributed to the Apple Online Store microservices ecosystem, enhancing performance, reliability, and developer experience across high-traffic global services.',
    highlights: [
        'Improved file upload performance by 90% through multithreaded optimization',
        'Redesigned legacy UI status system by introducing new database schema and API logic',
        'Led cross-team debugging sessions that resolved production-level integration issues',
    ],
    color: 'from-gray-700/20 to-silver-400/20',
    fullDescription: 'At Apple, I worked on the Online Store backend systems, focusing on performance optimization, microservice reliability, and end-to-end system integrity. I collaborated with global engineering teams to debug critical production issues, refactor legacy code, and implement scalable solutions that improved both developer efficiency and user experience across millions of transactions.',
    responsibilities: [
        'Develop and maintain high-performance microservices using Java and Spring Boot',
        'Collaborate with frontend, QA, and infrastructure teams to ensure seamless API integrations',
        'Refactor and optimize legacy modules to improve system stability and scalability',
        'Monitor application health using Datadog and enhance observability with custom metrics',
        'Lead performance optimization initiatives and multithreaded process improvements',
        'Conduct code reviews, propose architectural improvements, and mentor new developers',
    ],
    achievements: [
        {
        title: 'Multithreaded Upload Optimization',
        description: 'Implemented a parallelized upload pipeline for large media assets, reducing upload times by 90% and improving server throughput under peak load.',
        metric: '90% faster upload speed',
        },
        {
        title: 'UI Status System Redesign',
        description: 'Rebuilt a broken status-tracking module by introducing a missing database column and refactoring API logic, restoring data integrity and reliability across services.',
        metric: '100% data consistency restored',
        },
        {
        title: 'Cross-Team Debugging Initiative',
        description: 'Led backend/frontend coordination to resolve API misuse issues, improving team collaboration and eliminating recurring 500-level production errors.',
        metric: 'Reduced API error rate by 75%',
        },
        {
        title: 'Service Performance Monitoring',
        description: 'Integrated Datadog monitoring and custom metrics into legacy services, allowing proactive detection of performance bottlenecks and faster incident response.',
        metric: '40% faster issue detection and recovery',
        },
    ],
    technologies: [
        {
        category: 'Backend',
        items: ['Java', 'Spring Boot', 'Microservices', 'REST API', 'Kafka', 'Zookeeper'],
        },
        {
        category: 'Infrastructure',
        items: ['Docker', 'Kubernetes', 'AWS', 'Datadog', 'Jenkins', 'Maven'],
        },
        {
        category: 'Database',
        items: ['MySQL', 'MongoDB', 'Redis'],
        },
        {
        category: 'Tools',
        items: ['Git', 'IntelliJ IDEA', 'Postman', 'Swagger', 'Splunk'],
        },
    ],          
      teamSize: '164k engineers',
      companyImage: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MTg4ODY3OXww&ixlib=rb-4.1.0&q=80&w=1080',
      gallery: [
        'https://images.unsplash.com/photo-1560179707-f14e90ef3623?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MTg4ODY3OXww&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1560179707-f14e90ef3623?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MTg4ODY3OXww&ixlib=rb-4.1.0&q=80&w=1080',
      ],
    },
    {
      id: 'soonest',
      company: 'Soonest Express Inc.',
      position: 'Software Engineer',
      period: 'Feb 2021 - Dec 2021',
      location: 'Irving, TX',
      description: 'Developed and maintained internal logistics and billing systems for a global shipping company. Focused on backend service design, data automation, and operational efficiency.',
      highlights: [
            'Built shipment tracking and invoice automation modules improving daily workflow efficiency by 60%',
            'Integrated third-party APIs for customs, shipment, and payment processing',
            'Optimized SQL queries reducing monthly billing report generation time from 30 min to 5 min',
      ],
      color: 'from-amber-500/20 to-orange-500/20',
      fullDescription: 'At Soonest Express Inc., I contributed to the digital transformation of the company’s logistics and billing systems. My work involved designing backend APIs, automating operational workflows, and improving data accuracy across departments. Through close collaboration with business teams, I delivered stable, maintainable, and high-performance software that streamlined daily operations.',
      responsibilities: [
            'Develop and maintain backend services using Java and Spring Boot',
            'Design and implement RESTful APIs for logistics tracking and billing management',
            'Automate invoice generation, shipping label creation, and customer notifications',
            'Integrate third-party APIs for customs clearance, payment processing, and shipment updates',
            'Optimize database performance and reporting queries in MySQL',
            'Collaborate with operations team to analyze workflow pain points and deliver automation solutions',
        ],
      achievements: [
            {
            title: 'Logistics Management System',
            description: 'Developed core modules for shipment tracking, warehouse updates, and status synchronization, reducing manual data entry by 70%.',
            metric: '70% less manual work',
            },
            {
            title: 'Billing Automation',
            description: 'Built invoice automation system with dynamic fee calculation and PDF export, cutting report generation time from 30 minutes to 5 minutes.',
            metric: '6× faster billing reports',
            },
            {
            title: 'API Integration',
            description: 'Integrated third-party services for customs and tracking updates, enabling end-to-end shipment visibility for customers and staff.',
            metric: '100% real-time tracking coverage',
            },
            {
            title: 'System Optimization',
            description: 'Refactored SQL queries and caching layers to improve response times across core dashboards and reporting modules.',
            metric: '50% faster query performance',
            },
        ],
      technologies: [
            {
            category: 'Backend',
            items: ['Java', 'Spring Boot', 'REST API', 'MySQL', 'JPA/Hibernate'],
            },
            {
            category: 'Frontend',
            items: ['HTML', 'CSS', 'JavaScript', 'Thymeleaf', 'Bootstrap'],
            },
            {
            category: 'Infrastructure',
            items: ['Tomcat', 'Docker', 'AWS EC2', 'GitHub Actions'],
            },
            {
            category: 'Tools',
            items: ['Git', 'Postman', 'IntelliJ IDEA', 'Maven', 'Figma'],
            },
        ],      
      teamSize: '200 engineers',
      companyImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwb2ZmaWNlfGVufDF8fHx8MTc2MTg4ODY3OXww&ixlib=rb-4.1.0&q=80&w=1080',
      gallery: [
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwb2ZmaWNlfGVufDF8fHx8MTc2MTg4ODY3OXww&ixlib=rb-4.1.0&q=80&w=1080',
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwb2ZmaWNlfGVufDF8fHx8MTc2MTg4ODY3OXww&ixlib=rb-4.1.0&q=80&w=1080',
      ],
    },
    {
        id: 'baysandgulfs',
        company: 'Bays & Gulfs LLC',
        position: 'Software Engineer',
        period: 'Dec 2019 - Dec 2020',
        location: 'Dallas, TX',
        description: 'Optimized and maintained e-commerce websites, focusing on performance, SEO, and responsive UI design. Collaborated with designers and backend developers to enhance the customer shopping experience.',
        highlights: [
          'Improved website loading speed by 50% through image optimization and lazy-loading',
          'Refactored legacy front-end codebase, reducing bundle size by 35%',
          'Enhanced SEO structure and analytics tracking, increasing organic traffic by 40%',
        ],
        color: 'from-green-500/20 to-emerald-500/20',
        fullDescription:
          'At Bays & Gulfs LLC, I worked as a Frontend Engineer optimizing the company’s e-commerce websites. My focus was on improving page performance, ensuring responsive design across devices, and enhancing SEO visibility. By collaborating closely with designers and backend teams, I helped deliver faster, cleaner, and more user-friendly online shopping experiences.',
        responsibilities: [
          'Develop responsive e-commerce pages using HTML, CSS, and JavaScript',
          'Optimize product image delivery and implement lazy-loading strategies',
          'Collaborate with backend developers to integrate APIs and data feeds',
          'Refactor legacy front-end code to improve maintainability and performance',
          'Conduct SEO audits and implement schema markup for better search visibility',
          'Ensure browser compatibility and accessibility across major platforms',
        ],
        achievements: [
          {
            title: 'Website Performance Optimization',
            description:
              'Reduced homepage load time from 5 s to 2 s by compressing images, deferring scripts, and using CDN caching.',
            metric: '60% faster load time',
          },
          {
            title: 'SEO and Analytics Improvement',
            description:
              'Implemented SEO-friendly markup, Google Analytics, and structured data, leading to significant organic traffic growth.',
            metric: '40% increase in organic visits',
          },
          {
            title: 'UI/UX Enhancement',
            description:
              'Redesigned product detail and checkout pages for better mobile usability and conversion flow.',
            metric: '25% higher conversion rate',
          },
          {
            title: 'Codebase Modernization',
            description:
              'Migrated static pages to modular JavaScript components, reducing front-end bundle size and easing future updates.',
            metric: '35% smaller bundle size',
          },
        ],
        technologies: [
          {
            category: 'Frontend',
            items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Bootstrap', 'jQuery'],
          },
          {
            category: 'Backend Integration',
            items: ['REST API', 'Spring Boot', 'JSON', 'MySQL'],
          },
          {
            category: 'Performance & SEO',
            items: ['Google Analytics', 'Lighthouse', 'PageSpeed Insights', 'CDN Caching'],
          },
          {
            category: 'Tools',
            items: ['Git', 'VS Code', 'Figma', 'Postman', 'Chrome DevTools'],
          },
        ],
        teamSize: '4 engineers',
        companyImage:
          'https://images.unsplash.com/photo-1497366811353-6870744d04b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMG9mZmljZXxlbnwxfHx8fDE3NjE4ODg2Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
        gallery: [
          'https://images.unsplash.com/photo-1497366811353-6870744d04b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMG9mZmljZXxlbnwxfHx8fDE3NjE4ODg2Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1497366811353-6870744d04b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMG9mZmljZXxlbnwxfHx8fDE3NjE4ODg2Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
        ],
      }
      
  ];
  