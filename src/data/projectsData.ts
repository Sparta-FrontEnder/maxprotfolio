export interface Project {
    id: string;
    title: string;
    description: string;
    image: string;
    tags: string[];
    github: string;
    demo: string;
    fullDescription: string;
    challenge: string;
    solution: string;
    result: string;
    tech: {
      category: string;
      items: string[];
    }[];
    gallery: string[];
    timeline: string;
    role: string;
  }
  
  export const projects: Project[] = [
    {
        id: 'ai-resume',
        title: 'AI Resume Editor (ResumeVision)',
        description: 'An AI-powered resume editing platform built with Next.js and TypeScript, featuring structured JSON schema, real-time collaboration, and intelligent resume optimization.',
        image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        tags: ['Next.js', 'TypeScript', 'OpenAI', 'Zustand', 'Tailwind'],
        github: 'https://github.com',
        demo: 'https://maxonboard.com/main',
        fullDescription: 'AI Resume Editor (ResumeVision) is a next-generation resume editing platform that empowers users to analyze, optimize, and redesign their resumes interactively. Built with Next.js and TypeScript, it integrates an AI reasoning engine that parses structured JSON resumes, provides improvement suggestions, and rewrites content with natural language understanding. The platform features real-time section editing, left-right synchronized preview, and DOCX export for professional outputs.',
        challenge: 'Traditional resume builders are rigid and template-based, making it difficult for users to create personalized, ATS-friendly resumes. Editing multiple sections while maintaining consistent tone and layout is cumbersome.',
        solution: 'Developed a full-stack AI-driven editor integrating OpenAI APIs with a structured resume schema and Zustand-based state management. Implemented drag-and-drop section editing (via dnd-kit), live content preview, and persistent storage. The AI Reasoning Engine dynamically suggests bullet points, rewrites content for clarity, and ensures tone consistency.',
        result: 'Reduced resume creation time by 70% and improved user satisfaction through real-time AI suggestions. Beta testing showed a 40% increase in interview callbacks after AI-guided optimization.',
        tech: [
          {
            category: 'Frontend',
            items: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Zustand', 'dnd-kit'],
          },
          {
            category: 'AI/LLM',
            items: ['OpenAI GPT-4o-mini', 'Custom Reasoning Engine', 'JSON Resume Schema'],
          },
          {
            category: 'Backend',
            items: ['Node.js', 'Express', 'REST API', 'Docx Export Pipeline'],
          },
          {
            category: 'Integration',
            items: ['OpenAI API', 'Google Drive API', 'Server Actions'],
          },
        ],
        gallery: [
          'https://images.unsplash.com/photo-1521791136064-7986c2920216?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
          'https://images.unsplash.com/photo-1581091012184-7c54d3b7ef2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
        ],
        timeline: '8 months',
        role: 'Founder & Lead Full-Stack Engineer',
      },
      
    {
        id: 'derma-erp-system',
        title: 'Derma ERP System',
        description: 'A full-featured ERP system for medspa and beauty clinics, managing customers, services, finance, and treatment spending with integrated microservices architecture.',
        image: 'https://images.unsplash.com/photo-1577375729152-4c8b5fcda381?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwdGVjaG5vbG9neSUyMGNvZGV8ZW58MXx8fHwxNzYxODg4Njc4fDA&ixlib=rb-4.1.0&q=80&w=1080',
        tags: ['Spring Boot', 'Angular', 'MySQL', 'Docker', 'Microservices'],
        github: 'https://github.com',
        demo: 'https://example.com',
        fullDescription: 'Derma ERP System is a comprehensive management platform for medspa and beauty clinics. It unifies customer management, appointment scheduling, treatment tracking, and financial accounting within a microservices ecosystem built on Spring Boot and Angular. Each module runs independently with Docker containers and communicates through REST APIs for reliability and scalability.',
        challenge: 'Traditional clinic systems are fragmented, forcing staff to use multiple tools for customers, services, and payments. This creates data inconsistency, human errors, and operational inefficiency.',
        solution: 'Developed a modular ERP system divided into five microservices — User, Service, Treatment Record, Finance, and Auth. Each service has independent persistence and security layers, integrated via REST APIs. The Angular frontend provides an intuitive dashboard for managing appointments, balances, and spending history. Docker ensures consistent deployment across environments.',
        result: 'Reduced administrative workload by 65%, improved financial accuracy to 98%, and shortened appointment handling time by 50%. The system now supports real-time account balance updates, PDF financial reports, and automatic treatment spending generation.',
        tech: [
          {
            category: 'Backend',
            items: ['Spring Boot', 'Java 17', 'Spring Security', 'MySQL', 'JWT Authentication'],
          },
          {
            category: 'Frontend',
            items: ['Angular', 'TypeScript', 'RxJS', 'Bootstrap'],
          },
          {
            category: 'Infrastructure',
            items: ['Docker', 'Nginx', 'AWS EC2'],
          },
          {
            category: 'Integration',
            items: ['REST API', 'Microservices Communication', 'PDF Generation', 'Email Notification'],
          },
        ],
        gallery: [
          'https://images.unsplash.com/photo-1577375729152-4c8b5fcda381?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwdGVjaG5vbG9neSUyMGNvZGV8ZW58MXx8fHwxNzYxODg4Njc4fDA&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1577375729152-4c8b5fcda381?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwdGVjaG5vbG9neSUyMGNvZGV8ZW58MXx8fHwxNzYxODg4Njc4fDA&ixlib=rb-4.1.0&q=80&w=1080',
        ],
        timeline: '7 months',
        role: 'Lead Full-Stack Developer',
      },
      
      {
        id: 'loan-tools',
        title: 'Loan Tools – Mortgage Rate Comparison Platform',
        description: 'A web application that compares real-time mortgage and auto loan rates using automated data collection and visualization.',
        image: 'https://images.unsplash.com/photo-1753998941488-fc3064ab6094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MTg4ODY3OXww&ixlib=rb-4.1.0&q=80&w=1080',
        tags: ['Angular', 'Flask', 'Python', 'Selenium', 'Tailwind'],
        github: 'https://github.com',
        demo: 'https://maxonboard.com/main',
        fullDescription: 'Loan Tools is a mortgage and auto-loan comparison platform designed to help users easily analyze rates from multiple banks and financial institutions. Built with Angular on the frontend and Flask on the backend, it automates rate collection via Selenium, normalizes data, and presents it with dynamic charts for better financial decisions.',
        challenge: 'Comparing mortgage rates across different lenders is often confusing and time-consuming. Many platforms provide outdated or incomplete data, making it difficult for users to find accurate information.',
        solution: 'Developed a Flask backend with automated Selenium scraping to collect and clean data from multiple bank sources. The Angular frontend displays this data in interactive charts, allowing users to sort and filter by rate, loan type, and term length. Integrated Google Analytics and AdSense for traffic tracking and monetization.',
        result: 'Helped users compare 30+ major lenders in real time. Improved rate accuracy by 90% and reduced manual search time significantly. The platform attracted thousands of monthly visitors through SEO and affiliate integrations.',
        tech: [
          {
            category: 'Frontend',
            items: ['Angular', 'TypeScript', 'Tailwind CSS', 'Chart.js'],
          },
          {
            category: 'Backend',
            items: ['Python', 'Flask', 'Selenium', 'REST API'],
          },
          {
            category: 'Infrastructure',
            items: ['Vercel', 'Docker', 'Nginx', 'AWS EC2'],
          },
          {
            category: 'Integrations',
            items: ['Google Analytics', 'AdSense', 'Affiliate APIs'],
          },
        ],
        gallery: [
          'https://images.unsplash.com/photo-1753998941488-fc3064ab6094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MTg4ODY3OXww&ixlib=rb-4.1.0&q=80&w=1080',
          'https://images.unsplash.com/photo-1753998941488-fc3064ab6094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2MTg4ODY3OXww&ixlib=rb-4.1.0&q=80&w=1080',
        ],
        timeline: '6 months',
        role: 'Full-Stack Developer',
      }
      
      
  ]
  