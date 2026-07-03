export type Product = {
  id: string;
  slug: string;
  title: string;
  category: string;
  price: number;
  subtitle: string;
  description: string;
  bullets: string[];
  cover: string;
  filePath: string;
};

export const products: Product[] = [
  {
    id: 'eng-prompt-001',
    slug: 'engenharia-de-prompt',
    title: 'Engenharia de Prompt',
    category: 'Inteligência Artificial',
    price: 97,
    subtitle: 'Mais de 200 prompts para ChatGPT, Gemini, Claude, Power BI, SQL, Python e negócios.',
    description: 'Um guia prático para usar IA como ferramenta de produtividade, criação de conteúdo, análise de dados e vendas.',
    bullets: ['Prompts profissionais', 'Aplicações para negócios', 'Modelos prontos para copiar', 'Ideal para consultores e empreendedores'],
    cover: '/capas/engenharia-prompt.svg',
    filePath: 'ebooks/engenharia-de-prompt.pdf'
  },
  {
    id: 'crente-auto-001',
    slug: 'o-crente-automatico',
    title: 'O Crente Automático',
    category: 'Cristão',
    price: 39.9,
    subtitle: 'Uma reflexão confrontativa sobre fé, rotina e presença real diante de Deus.',
    description: 'Livro cristão baseado na ideia do crente que ora, lê, jejua e frequenta a igreja no automático, sem entrega verdadeira.',
    bullets: ['Linguagem simples', 'Base bíblica', 'Aplicação atual', 'Ideal para estudo e pregação'],
    cover: '/capas/crente-automatico.svg',
    filePath: 'ebooks/o-crente-automatico.pdf'
  },
  {
    id: 'revista-log-001',
    slug: 'revista-executiva-insightbi',
    title: 'Revista Executiva InsightBI',
    category: 'Logística e Inteligência',
    price: 29.9,
    subtitle: 'Análises executivas sobre sinistros, riscos logísticos e inteligência operacional.',
    description: 'Produto digital para empresas de logística, seguradoras, RH e transportadoras que precisam transformar dados em decisão.',
    bullets: ['Indicadores executivos', 'Mapas e padrões de risco', 'Linguagem para decisão', 'Formato de revista premium'],
    cover: '/capas/revista-insightbi.svg',
    filePath: 'ebooks/revista-executiva-insightbi.pdf'
  }
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}
