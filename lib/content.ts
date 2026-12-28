export type Locale = "pt" | "en";

export type Project = {
  name: string;
  href: string;
  description: string;
  tags: string[];
};

export type FeaturedKey = "mesapulse" | "monitrip" | "cskills" | "notchly" | "ars" | "quickurl";

export type FeaturedProject = {
  key: FeaturedKey;
  name: string;
  href: string;
  kicker: string;
  headline: string;
  description: string;
  tags: string[];
  /** Short visible labels used inside the code-built visual of the chapter. */
  visual: string[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  href?: string;
};

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  note?: string;
};

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  href?: string;
};

export type Content = {
  nav: {
    label: string;
    presentation: string;
    projects: string;
    experience: string;
    education: string;
    certifications: string;
    skills: string;
  };
  hero: {
    role: string;
    location: string;
    bio: string;
    ctaProjects: string;
  };
  featured: {
    title: string;
    note: string;
    visitLabel: string;
    items: FeaturedProject[];
  };
  projects: {
    title: string;
    note: string;
    selectedLabel: string;
    visitLabel: string;
    items: Project[];
  };
  experience: {
    title: string;
    items: ExperienceItem[];
  };
  education: {
    title: string;
    items: EducationItem[];
  };
  certifications: {
    title: string;
    issuedLabel: string;
    items: Certification[];
  };
  skills: {
    title: string;
  };
  footer: {
    social: string;
    builtWith: string;
  };
  contact: {
    label: string;
    subject: string;
  };
};

const GDOOR_URL = "https://gdoor.com.br/";
const ZUCCHETTI_URL = "https://www.zucchettibrasil.com.br/";
const UNOCHAPECO_URL = "https://uno.edu.br/";

export const content: Record<Locale, Content> = {
  pt: {
    nav: {
      label: "Navegação principal",
      presentation: "Apresentação",
      projects: "Projetos",
      experience: "Experiências",
      education: "Formação",
      certifications: "Certificações",
      skills: "Habilidades",
    },
    hero: {
      role: "Desenvolvedor Fullstack",
      location: "Concórdia, SC, Brasil",
      bio: "Desenvolvedor fullstack com experiência em TypeScript, JavaScript, React e Node.js na construção de aplicações robustas e escaláveis. Comecei a programar em janeiro de 2023 e já desenvolvi projetos como um sistema de email, uma plataforma educacional inspirada no Google Classroom e diversas APIs RESTful com Express.js. Meu foco é entregar código de alta qualidade e fácil manutenção.",
      ctaProjects: "Ver projetos",
    },
    featured: {
      title: "Últimos projetos",
      note: "O que construí mais recentemente. Role para ver cada um em ação.",
      visitLabel: "Visitar",
      items: [
        {
          key: "mesapulse",
          name: "MesaPulse",
          href: "https://mesapulse.enz0rd.com",
          kicker: "Restaurantes",
          headline: "O que a mesa achou, direto para quem resolve.",
          description:
            "Produto próprio para restaurantes. Um QR Code em cada mesa, o cliente avalia pelo celular, sem aplicativo nem cadastro, e as notas baixas chegam ao painel com a mesa e o comentário.",
          tags: ["Next.js", "NestJS", "PostgreSQL", "Prisma"],
          visual: [
            "mesa 12",
            "A comida chegou fria.",
            "Mesa 12 · nota baixa no painel",
            "dados de exemplo",
          ],
        },
        {
          key: "monitrip",
          name: "MoniTrip",
          href: "https://monitrip.enz0rd.com",
          kicker: "Viagem em grupo",
          headline: "Alguém vigia o preço por você.",
          description:
            "Você diz de onde sai, quanto quer gastar e quando (ou deixa em aberto). O MoniTrip acompanha os voos e avisa o grupo por push quando surge uma oportunidade, inclusive em destinos que ninguém tinha considerado.",
          tags: ["Next.js", "Neon", "PWA", "Web Push"],
          visual: ["Florianópolis", "Destino em aberto"],
        },
        {
          key: "cskills",
          name: "cskills",
          href: "https://cskills.enz0rd.com",
          kicker: "Catálogo + segurança",
          headline: "Mais de 4.600 skills, cada uma com nota.",
          description:
            "Catálogo não oficial de plugins e skills do Claude Code. Uma análise estática dá nota de 0 a 5 e aponta o arquivo e a linha de cada sinal. O índice é refeito a cada 6 horas por GitHub Actions.",
          tags: ["Next.js", "TypeScript", "GitHub Actions"],
          visual: ["nota de segurança", "arquivo:linha"],
        },
        {
          key: "notchly",
          name: "Notchly",
          href: "https://notchly.enz0rd.com",
          kicker: "Voz local no Linux",
          headline: "Chame pelo nome. O notch responde.",
          description:
            "Assistente de voz que roda na sua máquina, com nome de ativação personalizado e vários idiomas. Ollama, Whisper e Piper por baixo, um notch animado em cima, ícone na bandeja e AppImage.",
          tags: ["Python", "Ollama", "Whisper", "Piper"],
          visual: ["ouvindo"],
        },
        {
          key: "ars",
          name: "Project Ars",
          href: "https://projectars.enz0rd.com",
          kicker: "Design vetorial open-source",
          headline: "Um editor que desenha junto com você.",
          description:
            "Editor de design vetorial com assistente de IA integrado. Funciona com Claude, OpenAI e o protocolo MCP, então um agente também consegue automatizar o design.",
          tags: ["React", "TypeScript", "Supabase", "MCP"],
          visual: ["Claude", "MCP"],
        },
        {
          key: "quickurl",
          name: "quickurl",
          href: "https://quickurl.com.br",
          kicker: "Encurtador",
          headline: "Do link gigante ao slug que você escolheu.",
          description:
            "Encurtador de URLs rápido e minimalista, com slugs personalizados e estatísticas de clique.",
          tags: ["Next.js", "PostgreSQL"],
          visual: ["https://exemplo.com/um/caminho/muito/longo?utm=campanha", "quickurl.com.br/seu-slug"],
        },
      ],
    },
    projects: {
      title: "Projetos",
      note: "Uma seleção de produtos e experimentos feitos com tecnologias web.",
      selectedLabel: "Projeto selecionado",
      visitLabel: "Visitar projeto",
      items: [
        {
          name: "MesaPulse",
          href: "https://mesapulse.enz0rd.com",
          description:
            "Produto próprio para restaurantes: um QR Code em cada mesa, o cliente avalia pelo celular, sem aplicativo nem cadastro, e o painel mostra as notas baixas com a mesa e o comentário.",
          tags: ["Next.js", "NestJS", "PostgreSQL"],
        },
        {
          name: "MoniTrip",
          href: "https://monitrip.enz0rd.com",
          description:
            "Assistente de oportunidades de viagem: informe origem, orçamento e datas (ou deixe em aberto) e seja avisado quando surgir algo que vale a pena, inclusive destinos que você não considerou.",
          tags: ["Next.js", "Neon", "PWA"],
        },
        {
          name: "cskills",
          href: "https://cskills.enz0rd.com",
          description:
            "Catálogo não oficial de mais de 4.600 plugins e skills do Claude Code, com nota de segurança de 0 a 5 por análise estática (arquivo e linha de cada sinal) e índice atualizado a cada 6 horas por GitHub Actions.",
          tags: ["Next.js", "TypeScript", "GitHub Actions"],
        },
        {
          name: "Notchly", 
          href: "https://notchly.enz0rd.com",
          description: "Assistente de voz local para Linux com notch animado: nome de ativação personalizado, multilíngue, Ollama + Whisper + Piper, ícone na bandeja. AppImage.",
          tags: ["Python"],
        },
        {
          name: "Project Ars",
          href: "https://projectars.enz0rd.com",
          description:
            "Editor de design vetorial open-source com assistente de IA integrado, com suporte a Claude, OpenAI e ao protocolo MCP para automação de designs.",
          tags: ["React", "TypeScript", "Supabase"],
        },
        {
          name: "quickurl",
          href: "https://quickurl.com.br",
          description:
            "Encurtador de URLs rápido e minimalista, com slugs personalizados e estatísticas de clique.",
          tags: ["Next.js", "PostgreSQL"],
        },
        {
          name: "Verbo",
          href: "https://verbo.enz0rd.com/",
          description:
            "Jogo diário de adivinhação de palavras em português, no estilo 'adivinhe a palavra do dia' — mas sempre com um verbo no infinitivo.",
          tags: ["React", "Next.js"],
        },
        {
          name: "Estúdio Puçá",
          href: "https://estudiopuca.com.br",
          description:
            "Site institucional desenvolvido para um estúdio criativo, com foco em uma vitrine limpa do trabalho.",
          tags: ["Next.js"],
        },
        {
          name: "Yakibot",
          href: "https://github.com/enz0rd/yakibot",
          description:
            "Bot para Discord com comandos de moderação e utilidades para servidores da comunidade.",
          tags: ["Node.js", "Discord.js"],
        },
        {
          name: "ToDoList",
          href: "https://github.com/enz0rd/ToDoList_Rocketseat",
          description:
            "Aplicativo de gerenciamento de tarefas construído durante os estudos de fundamentos do React.",
          tags: ["React"],
        },
        {
          name: "LumaClone",
          href: "https://github.com/enz0rd/LumaClone",
          description:
            "Clone de front-end da plataforma de eventos Luma, recriando sua interface e animações.",
          tags: ["React", "CSS"],
        },
        {
          name: "Instaz0rd",
          href: "https://github.com/enz0rd/instaz0rd",
          description:
            "Clone de feed social inspirado no Instagram, criado para praticar arquitetura de componentes.",
          tags: ["React"],
        },
        {
          name: "muito mais",
          href: "https://github.com/enz0rd?tab=repositories",
          description: "Confira o restante dos meus repositórios no GitHub.",
          tags: [],
        },
      ],
    },
    experience: {
      title: "Experiências profissionais",
      items: [
        {
          role: "Desenvolvedor Web Júnior",
          company: "Zucchetti Brasil",
          period: "Jun 2026 — Atual",
          href: ZUCCHETTI_URL,
        },
        {
          role: "Analista de Sistemas",
          company: "Gdoor Zucchetti",
          period: "Jun 2024 — Jul 2026",
          href: GDOOR_URL,
        },
        {
          role: "Desenvolvedor Back End",
          company: "Bright",
          period: "Mar 2024 — Ago 2024",
        },
        {
          role: "Suporte",
          company: "Gdoor Zucchetti",
          period: "Jan 2023 — Jun 2024",
          href: GDOOR_URL,
        },
        {
          role: "Designer Gráfico",
          company: "MicroSite Agência Digital",
          period: "Fev 2022 — Dez 2022",
        },
        {
          role: "Estagiário",
          company: "CIEE - Centro de Integração Empresa-Escola",
          period: "Nov 2021 — Fev 2022",
        },
      ],
    },
    education: {
      title: "Formação acadêmica",
      items: [
        {
          degree: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
          institution: "Unochapecó",
          period: "Jan 2026 — Jul 2028",
          href: UNOCHAPECO_URL,
        },
        {
          degree: "Técnico em Tecnologia da Informação",
          institution: "Senac Santa Catarina",
          period: "Mar 2024 — Dez 2024",
        },
        {
          degree: "Técnico em Programação",
          institution: "Senac Santa Catarina",
          period: "Jul 2022 — Dez 2022",
        },
        {
          degree: "Ensino Médio Completo",
          institution: "E.E.B. Vidal Ramos Júnior",
          period: "2020 — 2022",
        },
      ],
    },
    certifications: {
      title: "Certificações",
      issuedLabel: "Emitido em",
      items: [
        { name: "Programador Web", issuer: "Senac Santa Catarina", date: "Jan 2025" },
        {
          name: "Programador de Sistemas",
          issuer: "Senac Santa Catarina",
          date: "Ago 2024",
          note: "Programa Jovem Programador 2024 · 200 horas",
        },
        { name: "Fundamentos do React", issuer: "Rocketseat", date: "Nov 2024" },
        { name: "Curso de Java", issuer: "Rocketseat", date: "Out 2023" },
      ],
    },
    skills: { title: "Habilidades" },
    footer: {
      social: "Você pode me encontrar em",
      builtWith: "feito com Next.js",
    },
    contact: {
      label: "Contato",
      subject: "Contato via portfólio",
    },
  },
  en: {
    nav: {
      label: "Main navigation",
      presentation: "About",
      projects: "Projects",
      experience: "Experience",
      education: "Education",
      certifications: "Certifications",
      skills: "Skills",
    },
    hero: {
      role: "Fullstack Developer",
      location: "Concórdia, SC, Brazil",
      bio: "Fullstack developer experienced in TypeScript, JavaScript, React and Node.js, building robust and scalable applications. I started programming in January 2023 and have since built projects ranging from an email system to an educational platform inspired by Google Classroom, plus several RESTful APIs with Express.js. My focus is shipping high-quality, maintainable code.",
      ctaProjects: "View projects",
    },
    featured: {
      title: "Latest work",
      note: "What I built most recently. Scroll to see each one in action.",
      visitLabel: "Visit",
      items: [
        {
          key: "mesapulse",
          name: "MesaPulse",
          href: "https://mesapulse.enz0rd.com",
          kicker: "Restaurantes",
          headline: "What the table thought, straight to whoever can fix it.",
          description:
            "My own product for restaurants. A QR code on each table, the guest rates from their phone with no app or sign-up, and low ratings reach the dashboard with the table and the comment. In Portuguese.",
          tags: ["Next.js", "NestJS", "PostgreSQL", "Prisma"],
          visual: [
            "table 12",
            "The food arrived cold.",
            "Table 12 · low rating on the dashboard",
            "sample data",
          ],
        },
        {
          key: "monitrip",
          name: "MoniTrip",
          href: "https://monitrip.enz0rd.com",
          kicker: "Group travel",
          headline: "Someone watches the price for you.",
          description:
            "Tell it where you leave from, your budget and your dates (or leave them open). MoniTrip tracks flights and pings the group with a push when an opportunity shows up, including destinations nobody had considered.",
          tags: ["Next.js", "Neon", "PWA", "Web Push"],
          visual: ["Florianópolis", "Open destination"],
        },
        {
          key: "cskills",
          name: "cskills",
          href: "https://cskills.enz0rd.com",
          kicker: "Catalog + security",
          headline: "4,600+ skills, each one scored.",
          description:
            "An unofficial catalog of Claude Code plugins and skills. Static analysis gives a 0 to 5 score and points to the file and line of every signal. The index is rebuilt every 6 hours by GitHub Actions.",
          tags: ["Next.js", "TypeScript", "GitHub Actions"],
          visual: ["security score", "file:line"],
        },
        {
          key: "notchly",
          name: "Notchly",
          href: "https://notchly.enz0rd.com",
          kicker: "Local voice on Linux",
          headline: "Say its name. The notch answers.",
          description:
            "A voice assistant that runs on your machine, with a custom wake name and multiple languages. Ollama, Whisper and Piper underneath, an animated notch on top, a tray icon and an AppImage.",
          tags: ["Python", "Ollama", "Whisper", "Piper"],
          visual: ["listening"],
        },
        {
          key: "ars",
          name: "Project Ars",
          href: "https://projectars.enz0rd.com",
          kicker: "Open-source vector design",
          headline: "An editor that draws along with you.",
          description:
            "A vector design editor with a built-in AI assistant. It works with Claude, OpenAI and the MCP protocol, so an agent can automate the design too.",
          tags: ["React", "TypeScript", "Supabase", "MCP"],
          visual: ["Claude", "MCP"],
        },
        {
          key: "quickurl",
          name: "quickurl",
          href: "https://quickurl.com.br",
          kicker: "URL shortener",
          headline: "From a giant link to the slug you picked.",
          description:
            "A fast, minimal URL shortener with custom slugs and click analytics.",
          tags: ["Next.js", "PostgreSQL"],
          visual: ["https://example.com/a/very/long/path?utm=campaign", "quickurl.com.br/your-slug"],
        },
      ],
    },
    projects: {
      title: "Projects",
      note: "A selection of products and experiments built with web technologies.",
      selectedLabel: "Selected project",
      visitLabel: "Visit project",
      items: [
        {
          name: "MesaPulse",
          href: "https://mesapulse.enz0rd.com",
          description:
            "My own product for restaurants: a QR code on each table, the customer rates from their phone with no app or sign-up, and the dashboard shows low ratings with the table and the comment. In Portuguese.",
          tags: ["Next.js", "NestJS", "PostgreSQL"],
        },
        {
          name: "MoniTrip",
          href: "https://monitrip.enz0rd.com",
          description:
            "A travel opportunity assistant: set origin, budget and dates (or leave them open) and get notified when something worth it shows up, including destinations you hadn't considered.",
          tags: ["Next.js", "Neon", "PWA"],
        },
        {
          name: "cskills",
          href: "https://cskills.enz0rd.com",
          description:
            "Unofficial catalog of 4,600+ Claude Code plugins and skills, each with a 0–5 security score from static analysis (file and line for every signal), re-indexed every 6 hours by GitHub Actions.",
          tags: ["Next.js", "TypeScript", "GitHub Actions"],
        },
        {
          name: "Notchly", 
          href: "https://notchly.enz0rd.com",
          description: "Local voice assistant for Linux with an animated notch: custom wake name, multilingual, Ollama + Whisper + Piper, tray icon. AppImage.",
          tags: ["Python"],
        },
        {
          name: "Project Ars",
          href: "https://projectars.enz0rd.com",
          description:
            "An open-source vector design editor with a built-in AI assistant, supporting Claude, OpenAI and the MCP protocol for design automation.",
          tags: ["React", "TypeScript", "Supabase"],
        },
        {
          name: "quickurl",
          href: "https://quickurl.com.br",
          description: "A fast, minimal URL shortener with custom slugs and click analytics.",
          tags: ["Next.js", "PostgreSQL"],
        },
        {
          name: "Verbo",
          href: "https://verbo.enz0rd.com/",
          description:
            "A daily Portuguese word guessing game in the style of 'guess the word of the day' — but always with an infinitive verb.",
          tags: ["React", "Next.js"],
        },
        {
          name: "Estúdio Puçá",
          href: "https://estudiopuca.com.br",
          description:
            "A business website built for a creative studio, focused on a clean showcase of their work.",
          tags: ["Next.js"],
        },
        {
          name: "Yakibot",
          href: "https://github.com/enz0rd/yakibot",
          description: "A custom Discord bot with moderation and utility commands for community servers.",
          tags: ["Node.js", "Discord.js"],
        },
        {
          name: "ToDoList",
          href: "https://github.com/enz0rd/ToDoList_Rocketseat",
          description: "A task management app built while studying React fundamentals.",
          tags: ["React"],
        },
        {
          name: "LumaClone",
          href: "https://github.com/enz0rd/LumaClone",
          description: "A front-end clone of the Luma events platform, recreating its UI and animations.",
          tags: ["React", "CSS"],
        },
        {
          name: "Instaz0rd",
          href: "https://github.com/enz0rd/instaz0rd",
          description: "An Instagram-inspired social feed clone built to practice component architecture.",
          tags: ["React"],
        },
        {
          name: "much more",
          href: "https://github.com/enz0rd?tab=repositories",
          description: "Check out the rest of my repositories on GitHub.",
          tags: [],
        },
      ],
    },
    experience: {
      title: "Professional Experience",
      items: [
        {
          role: "Junior Web Developer",
          company: "Zucchetti Brasil",
          period: "Jun 2026 — Present",
          href: ZUCCHETTI_URL,
        },
        {
          role: "Systems Analyst",
          company: "Gdoor Zucchetti",
          period: "Jun 2024 — Jul 2026",
          href: GDOOR_URL,
        },
        {
          role: "Back End Developer",
          company: "Bright",
          period: "Mar 2024 — Aug 2024",
        },
        {
          role: "Support",
          company: "Gdoor Zucchetti",
          period: "Jan 2023 — Jun 2024",
          href: GDOOR_URL,
        },
        {
          role: "Graphic Designer",
          company: "MicroSite Agência Digital",
          period: "Feb 2022 — Dec 2022",
        },
        {
          role: "Intern",
          company: "CIEE - Centro de Integração Empresa-Escola",
          period: "Nov 2021 — Feb 2022",
        },
      ],
    },
    education: {
      title: "Education",
      items: [
        {
          degree: "Associate Degree in Systems Analysis and Development",
          institution: "Unochapecó",
          period: "Jan 2026 — Jul 2028",
          href: UNOCHAPECO_URL,
        },
        {
          degree: "Technical Degree in Information Technology",
          institution: "Senac Santa Catarina",
          period: "Mar 2024 — Dec 2024",
        },
        {
          degree: "Technical Degree in Programming",
          institution: "Senac Santa Catarina",
          period: "Jul 2022 — Dec 2022",
        },
        {
          degree: "High School Diploma",
          institution: "E.E.B. Vidal Ramos Júnior",
          period: "2020 — 2022",
        },
      ],
    },
    certifications: {
      title: "Certifications",
      issuedLabel: "Issued",
      items: [
        { name: "Programador Web", issuer: "Senac Santa Catarina", date: "Jan 2025" },
        {
          name: "Programador de Sistemas",
          issuer: "Senac Santa Catarina",
          date: "Aug 2024",
          note: "Jovem Programador 2024 program · 200 hours",
        },
        { name: "Fundamentos do React", issuer: "Rocketseat", date: "Nov 2024" },
        { name: "Curso de Java", issuer: "Rocketseat", date: "Oct 2023" },
      ],
    },
    skills: { title: "Skills" },
    footer: {
      social: "You can find me on",
      builtWith: "built with Next.js",
    },
    contact: {
      label: "Contact",
      subject: "Portfolio contact",
    },
  },
};

export const SKILLS: { name: string; hover: string }[] = [
  { name: "TypeScript", hover: "hover:text-blue-500" },
  { name: "JavaScript", hover: "hover:text-yellow-500" },
  { name: "React", hover: "hover:text-sky-500" },
  { name: "Next.js", hover: "hover:text-foreground" },
  { name: "Node.js", hover: "hover:text-green-500" },
  { name: "Vue.js", hover: "hover:text-emerald-500" },
  { name: "PHP", hover: "hover:text-violet-500" },
  { name: "Laravel", hover: "hover:text-red-500" },
  { name: "PostgreSQL", hover: "hover:text-blue-400" },
  { name: "MySQL", hover: "hover:text-cyan-500" },
  { name: "HTML", hover: "hover:text-orange-500" },
  { name: "CSS", hover: "hover:text-blue-500" },
  { name: "Socket.io", hover: "hover:text-purple-500" },
  { name: "RabbitMQ", hover: "hover:text-orange-600" },
  { name: "AWS", hover: "hover:text-amber-500" },
  { name: "Playwright", hover: "hover:text-green-600" },
];
