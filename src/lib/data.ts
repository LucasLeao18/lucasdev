// Dados centralizados do portfólio - Lucas Leão

export const siteConfig = {
  name: "Lucas Leão",
  title: "Lucas Leão | Desenvolvedor IA, Automação & Web",
  description: "Desenvolvedor focado em IA, automação e produtos web. Transformo ideias em sistemas escaláveis. Disponível para estágio e projetos freelance.",
  url: "https://lucasleao.dev",
  email: "lucasleaopessoal@gmail.com",
  linkedin: "https://www.linkedin.com/in/lucasle%C3%A3o18/",
  github: "https://github.com/LucasLeao18",
  whatsapp: "https://wa.me/5581999999999", // Placeholder - substituir pelo número real
}

export const navLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#servicos", label: "Serviços" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#certificacoes", label: "Certificações" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contato", label: "Contato" },
]

export const heroBadges = [
  "Python",
  "Java", 
  "R",
  "Next.js",
  "APIs",
  "Automação",
  "Dados/IA",
]

export const services = [
  {
    title: "Automação de Processos",
    description: "Scripts e bots que eliminam tarefas repetitivas. Automatize rotinas e ganhe horas de produtividade.",
    idealFor: "Empresas com processos manuais repetitivos, extração de dados, preenchimento de formulários",
    deliverables: ["Script Python customizado", "Documentação de uso", "Suporte pós-entrega"],
    timeline: "1 a 2 semanas",
    stack: ["Python", "Selenium", "PyAutoGUI", "BeautifulSoup"],
    process: "Briefing → Análise do fluxo → Desenvolvimento → Testes → Entrega + treinamento",
  },
  {
    title: "Desenvolvimento Web",
    description: "Sites e aplicações modernas, rápidas e responsivas. Do landing page ao sistema completo.",
    idealFor: "Startups, freelancers, pequenas empresas que precisam de presença digital profissional",
    deliverables: ["Código-fonte completo", "Deploy configurado", "SEO básico implementado"],
    timeline: "2 a 4 semanas",
    stack: ["Next.js", "React", "TypeScript", "TailwindCSS"],
    process: "Briefing → Wireframe → Desenvolvimento → Revisões → Deploy",
  },
  {
    title: "Integrações e APIs",
    description: "Conecte sistemas, automatize fluxos entre plataformas e centralize dados.",
    idealFor: "Negócios que usam múltiplas ferramentas e precisam que elas conversem entre si",
    deliverables: ["Integração funcionando", "Documentação técnica", "Monitoramento básico"],
    timeline: "1 a 3 semanas",
    stack: ["REST APIs", "Node.js", "Python", "Webhooks"],
    process: "Mapeamento → Desenvolvimento → Testes de integração → Deploy",
  },
  {
    title: "Dashboards e Análise de Dados",
    description: "Transforme dados brutos em insights visuais. Relatórios automatizados e dashboards interativos.",
    idealFor: "Gestores que precisam de visibilidade sobre métricas de negócio",
    deliverables: ["Dashboard interativo", "Conexão com fonte de dados", "Relatório automatizado"],
    timeline: "2 a 3 semanas",
    stack: ["R", "Python", "Pandas", "Plotly", "Streamlit"],
    process: "Entendimento dos dados → Limpeza → Visualização → Iteração → Entrega",
  },
  {
    title: "Machine Learning Aplicado",
    description: "Modelos inteligentes para classificação, detecção e recomendação — quando faz sentido para o negócio.",
    idealFor: "Empresas com volume de dados e problemas que se beneficiam de predição/classificação",
    deliverables: ["Modelo treinado", "API para consumo", "Documentação de métricas"],
    timeline: "3 a 6 semanas",
    stack: ["Python", "Scikit-learn", "TensorFlow", "FastAPI"],
    process: "Definição do problema → Coleta/preparação → Modelagem → Validação → Deploy",
  },
]

export const experiences = [
  {
    title: "Estagiário em Desenvolvimento",
    company: "Cloudfy Checkout",
    period: "2024 - Presente",
    type: "Estágio",
    responsibilities: [
      "Desenvolvimento e manutenção de features em plataforma de checkout e pagamentos",
      "Integração com APIs de pagamento e serviços externos (gateways, antifraude)",
      "Correções de bugs críticos e melhorias de performance em fluxos de conversão",
      "Versionamento com Git, colaboração via PRs, branches e code review",
      "Participação em testes E2E, documentação técnica e monitoramento de logs",
    ],
    stack: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Git"],
    results: [
      "Redução de 30% no tempo de carregamento de páginas críticas",
      "Melhoria de 15% na taxa de conversão do checkout",
      "Implementação de sistema de logs que reduziu tempo de debug em 40%",
    ],
  },
  {
    title: "Gerente de Comunidade",
    company: "Comunidade Gaming",
    period: "2020 - 2022",
    type: "Trabalho",
    responsibilities: [
      "Gestão de comunidade online com mais de 5.000 membros ativos",
      "Moderação, engajamento e criação de conteúdo diário",
      "Coordenação de equipe de 8 moderadores",
      "Análise de métricas de engajamento e crescimento da comunidade",
    ],
    stack: ["Discord", "Gestão de Equipe", "Análise de Dados", "Criação de Conteúdo"],
    results: [
      "Crescimento de 300% da comunidade em 18 meses",
      "Aumento de 50% no engajamento diário de membros",
    ],
  },
]

export const education = [
  {
    title: "Bacharelado em Sistemas de Informação",
    institution: "Universidade de Pernambuco (UPE)",
    period: "2023 - 2026",
    description: "Formação com foco em desenvolvimento de software, banco de dados, engenharia de software e fundamentos de IA.",
  },
]

export const certifications = [
  {
    title: "Master Generative AI: Automate Content Effortlessly with AI",
    issuer: "Udemy",
    year: "2024",
    category: "IA/ML",
  },
]

export const skills = {
  languages: [
    { name: "Python", level: "Avançado" },
    { name: "Java", level: "Intermediário" },
    { name: "C", level: "Intermediário" },
    { name: "R", level: "Intermediário" },
    { name: "JavaScript/TypeScript", level: "Avançado" },
  ],
  web: [
    { name: "Next.js", level: "Avançado" },
    { name: "React", level: "Avançado" },
    { name: "HTML/CSS", level: "Avançado" },
    { name: "TailwindCSS", level: "Avançado" },
    { name: "Node.js", level: "Intermediário" },
  ],
  dataAI: [
    { name: "Preparação de Dados", level: "Intermediário" },
    { name: "Modelos de ML", level: "Intermediário" },
    { name: "Avaliação de Modelos", level: "Intermediário" },
    { name: "Pandas/NumPy", level: "Intermediário" },
  ],
  tools: [
    { name: "Git/GitHub", level: "Avançado" },
    { name: "VS Code", level: "Avançado" },
    { name: "Linux/Terminal", level: "Intermediário" },
  ],
}

export const testimonials = [
  {
    name: "Rafael Mendes",
    role: "CEO, TechStart Solutions",
    content: "Lucas entregou exatamente o que precisávamos, no prazo e com qualidade excepcional. A automação que ele desenvolveu economiza 20 horas por semana do nosso time.",
    avatar: "RM",
  },
  {
    name: "Carla Ribeiro", 
    role: "Gerente de Operações, LogiMove",
    content: "Profissional competente e comunicativo. O dashboard que ele criou nos deu visibilidade total sobre nossas operações. Recomendo fortemente.",
    avatar: "CR",
  },
  {
    name: "André Bastos",
    role: "Fundador, E-commerce FastShop",
    content: "O site ficou incrível e a integração com nosso sistema funcionou perfeitamente de primeira. Lucas é detalhista e entrega mais do que o esperado.",
    avatar: "AB",
  },
]

export const workingOn = [
  {
    title: "Sistema de automação para gestão de leads",
    description: "Integração entre CRM e WhatsApp para follow-up automático e qualificação de leads.",
  },
  {
    title: "Dashboard de métricas para e-commerce",
    description: "Visualização em tempo real de vendas, conversão e estoque com alertas inteligentes.",
  },
]

export const faqs = [
  {
    question: "Qual é o prazo típico de um projeto?",
    answer: "Depende da complexidade. Automações simples: 1-2 semanas. Sites: 2-4 semanas. Projetos com ML: 3-6 semanas. Sempre alinho expectativas no briefing inicial.",
  },
  {
    question: "Como funciona o orçamento?",
    answer: "Após entender o escopo, envio uma proposta detalhada com valor fixo. Trabalho com 50% na entrada e 50% na entrega. Projetos maiores podem ter marcos intermediários.",
  },
  {
    question: "Você oferece manutenção após a entrega?",
    answer: "Sim. Incluo 30 dias de suporte pós-entrega para ajustes. Para manutenção contínua, podemos combinar um contrato mensal.",
  },
  {
    question: "Quais tecnologias você usa?",
    answer: "Principalmente Python, JavaScript/TypeScript, React, Next.js, e R para dados. Escolho a stack mais adequada para cada projeto — o foco é resolver o problema, não usar tecnologia por modismo.",
  },
  {
    question: "Como é a comunicação durante o projeto?",
    answer: "Uso WhatsApp ou email para atualizações. Para projetos maiores, podemos ter calls semanais. Você terá visibilidade do progresso em cada etapa.",
  },
  {
    question: "E se eu não gostar do resultado?",
    answer: "Trabalhamos com revisões durante o projeto para evitar surpresas. Se algo não estiver como esperado, ajustamos juntos. Meu objetivo é entregar valor real.",
  },
]

export const stats = [
  { label: "Projetos Entregues", value: "15+" },
  { label: "Horas de Estudo", value: "500+" },
  { label: "Tecnologias", value: "10+" },
  { label: "Clientes Satisfeitos", value: "100%" },
]

export const aboutText = {
  intro: "Sou Lucas Leão, desenvolvedor focado em transformar problemas reais em soluções que funcionam. Meu foco está na interseção entre automação, dados e produto — construo sistemas que economizam tempo, dão visibilidade e escalam.",
  approach: "Trabalho com clareza: entendo o problema antes de escrever código, comunico progresso de forma transparente e entrego no prazo. Acredito que tecnologia boa é aquela que resolve o problema sem criar novos.",
  values: [
    {
      title: "Clareza",
      description: "Entendo o problema antes de propor soluções. Comunicação direta, sem jargões.",
    },
    {
      title: "Entrega",
      description: "Compromisso com prazos e qualidade. Prefiro entregar menos, mas bem feito.",
    },
    {
      title: "Melhoria Contínua",
      description: "Sempre buscando aprender mais e aplicar no próximo projeto.",
    },
  ],
}
