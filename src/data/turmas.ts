export interface Turma {
  slug: string
  name: string
  schedule: string
  age: string
  description: string
  experiences: string[]
  dailyRhythm: string[]
  icon: string
  color: string
}

export const turmas: Turma[] = [
  {
    slug: 'maternal',
    name: 'Maternal',
    schedule: '08h às 12h30',
    age: '6 meses a 4 anos',
    description: 'Um cotidiano acolhedor, com brincadeiras, histórias, movimento e experiências próximas à natureza.',
    experiences: ['Brincar livre e parquinho', 'Desenho e pintura', 'Fazer pão', 'Plantar e cuidar da natureza'],
    dailyRhythm: ['Acolhida tranquila', 'Brincar e explorar', 'Roda de canções e histórias', 'Lanche natural', 'Vivência ao ar livre', 'Despedida'],
    icon: 'ri-seedling-line',
    color: 'sage',
  },
  {
    slug: 'jardim-de-infancia',
    name: 'Jardim de Infância',
    schedule: '08h às 12h30',
    age: '4 a 7 anos',
    description: 'Brincar livre, imaginação e ritmos diários que oferecem segurança para crescer e descobrir.',
    experiences: ['Brincar no parquinho e ao ar livre', 'Desenho, pintura e trabalhos manuais', 'Preparar pão e outras atividades práticas', 'Plantar, cuidar da horta e observar as estações'],
    dailyRhythm: ['Chegada e brincar livre', 'Roda rítmica', 'Atividade artística ou prática', 'Lanche compartilhado', 'Brincadeira no jardim', 'Conto e encerramento'],
    icon: 'ri-flower-line',
    color: 'rose',
  },
  {
    slug: 'fundamental-i',
    name: 'Fundamental I',
    schedule: '07h às 12h',
    age: '7 a 10 anos · 1º ao 5º ano',
    description: 'Aprendizagem viva que une pensamento, sentimento e ação em uma jornada com significado.',
    experiences: ['Aprender por histórias, projetos e atividades práticas', 'Desenho, pintura e expressão artística', 'Brincadeiras e movimento ao ar livre', 'Plantar, cuidar da horta e acompanhar os ciclos da natureza'],
    dailyRhythm: ['Acolhida e movimento', 'Aula principal', 'Pausa e lanche', 'Práticas artísticas', 'Atividades do currículo', 'Encerramento'],
    icon: 'ri-book-open-line',
    color: 'sky',
  },
]

export const contraturno = [
  {
    name: 'Inglês',
    icon: 'ri-translate-2',
    description: 'Contato com a língua inglesa por meio de jogos, músicas, histórias e conversas, ampliando o vocabulário de forma viva e contextualizada.',
  },
  {
    name: 'Trabalhos manuais',
    icon: 'ri-scissors-cut-line',
    description: 'Atividades de criação com diferentes materiais que exercitam coordenação, concentração, imaginação e o prazer de fazer com as próprias mãos.',
  },
  {
    name: 'Alemão',
    icon: 'ri-chat-smile-3-line',
    description: 'Primeiros contatos com a língua alemã em canções, brincadeiras, histórias e expressões do cotidiano.',
  },
  {
    name: 'Cozinha',
    icon: 'ri-cake-3-line',
    description: 'Preparar receitas simples em grupo para explorar sabores, ingredientes e etapas de preparo, praticando cooperação e cuidado.',
  },
  {
    name: 'Natação',
    icon: 'ri-water-flash-line',
    description: 'Vivências na água que incentivam movimento, confiança e familiaridade com o ambiente aquático, respeitando o ritmo de cada criança.',
  },
]
