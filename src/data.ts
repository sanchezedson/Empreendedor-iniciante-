import { CurriculumModule, QuizQuestion, Testimonial } from "./types";

export const CURRICULUM_MODULES: CurriculumModule[] = [
  {
    id: 1,
    title: "Módulo 1: O Despertar da Oportunidade",
    duration: "Semana 1",
    description: "Aprenda a treinar seu olhar para enxergar oportunidades de negócios onde a maioria vê problemas. Vamos desmistificar o 'mito da ideia genial' e focar em problemas reais.",
    topics: [
      "Como identificar dores de mercado que as pessoas imploram para resolver",
      "O mito da ideia revolucionária vs. a execução disciplinada",
      "Mapeamento de tendências de consumo e micro-nichos lucrativos",
      "Autoavaliação de habilidades empreendedoras individuais"
    ],
    outcome: "Você sairá desta semana com pelo menos 3 ideias de negócios perfeitamente alinhadas com suas habilidades e com demanda real de mercado."
  },
  {
    id: 2,
    title: "Módulo 2: Validação Expressa (Sem Gastar Nada)",
    duration: "Semana 2",
    description: "Nunca gaste dinheiro para criar algo antes de saber se as pessoas vão comprar. Domine metodologias eficientes para falar com clientes e testar a demanda nos primeiros dias.",
    topics: [
      "A arte de entrevistar clientes sem induzir respostas (The Mom Test)",
      "Criação de Landing Pages de teste rápido em menos de 2 horas",
      "Como conseguir suas primeiras 50 respostas de interesse orgânico",
      "Metas de validação: quando seguir em frente ou pivotar a ideia"
    ],
    outcome: "Você terá dados reais provando se as pessoas realmente querem o seu produto/serviço antes de investir um único centavo na produção."
  },
  {
    id: 3,
    title: "Módulo 3: Construindo o MVP (Mínimo Viável)",
    duration: "Semana 3",
    description: "Descubra como estruturar e entregar a primeiríssima versão do seu produto ou serviço utilizando ferramentas gratuitas ou de baixíssimo custo (no-code).",
    topics: [
      "Conceito de MVP: faça o simples de forma extraordinária",
      "Ferramentas no-code essenciais para criar serviços e pequenos e-commerces",
      "Desenho do fluxo de entrega de valor do início ao fim",
      "Coleta rápida de feedbacks para a versão 2.0"
    ],
    outcome: "Seu primeiro protótipo funcional ou especificação de serviço estará no ar, pronto para receber os primeiros clientes de teste."
  },
  {
    id: 4,
    title: "Módulo 4: Finanças sem Dor para Não-Financeiros",
    duration: "Semana 4",
    description: "Perder o medo da matemática dos negócios. Entenda como precificar seu produto de forma lucrativa, como calcular custos e como gerenciar seu fluxo de caixa de maneira super visual.",
    topics: [
      "Custos Fixos vs. Variáveis de forma lúdica e sem jargões",
      "Fórmula de precificação descomplicada para produtos e serviços",
      "Ponto de Equilíbrio: quanto preciso vender para cobrir as contas?",
      "Construindo um fluxo de caixa mensal simplificado"
    ],
    outcome: "Você terá sua planilha financeira pessoal de negócios desenhada, com a exata margem de lucro ideal de seu novo projeto."
  },
  {
    id: 5,
    title: "Módulo 5: Marketing de Atração e Primeiras Vendas",
    duration: "Semana 5",
    description: "Como alcançar clientes sem precisar gastar milhões em anúncios. Foco em tráfego orgânico, produção de conteúdo estratégico e redes sociais para marcas iniciantes.",
    topics: [
      "Psicologia de vendas: o que faz uma pessoa tomar a decisão de comprar?",
      "Copywriting para iniciantes: escrevendo textos que vendem de verdade",
      "Estratégia de conteúdo orgânico irresistível para Instagram, TikTok e WhatsApp",
      " abordagem direta estruturada para fechar as primeiras 10 vendas manuais"
    ],
    outcome: "Você dominará o funil de atração e terá um script de vendas validado para iniciar conversas comerciais de alta conversão."
  },
  {
    id: 6,
    title: "Módulo 6: Da Informalidade ao Crescimento",
    duration: "Semana 6",
    description: "Prepare seu negócio para crescer de maneira segura e legal. Entenda os primeiros passos de formalização e como planejar os próximos meses de forma realista.",
    topics: [
      "Como e quando abrir um MEI (Microempreendedor Individual) sem burocracia",
      "Planejamento de rotina empreendedora para quem trabalha CLT",
      "Contratação de primeiros parceiros ou prestadores de serviço",
      "O plano de ação para os próximos 90 dias após o curso"
    ],
    outcome: "Um plano de ação detalhado de 90 dias, passo a passo, para consolidar seu negócio dentro da legalidade e crescer de forma sustentável."
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "O que melhor define seu maior desejo em relação a empreender hoje?",
    options: [
      {
        text: "Ter autonomia total, ditar meus próprios horários e não ter chefes limitando minhas escolhas.",
        score: 2,
        feedback: "Você valoriza fortemente a autonomia pessoal, o que é um dos maiores combustíveis para empreendedores persistirem."
      },
      {
        text: "Montar uma renda extra sólida para complementar meu salário sem precisar arriscar tudo de vez.",
        score: 1,
        feedback: "Abordagem prudente! Muitos dos negócios mais bem-sucedidos começaram como projetos paralelos inteligentes (side-hustles)."
      },
      {
        text: "Tenho uma ideia incrível que acredito que pode mudar a vida de muitas pessoas e mudar o mercado.",
        score: 3,
        feedback: "Foco em impacto e inovação! Ideias ambiciosas são ótimas, desde que acompanhadas de forte validação prática."
      }
    ]
  },
  {
    id: 2,
    text: "Se você recebesse uma resposta negativa de um cliente em potencial sobre sua ideia, qual seria sua reação?",
    options: [
      {
        text: "Ficaria desanimado e provavelmente pensaria que a ideia toda não serve para nada.",
        score: 1,
        feedback: "O desânimo é normal, mas aprenda que um 'não' precoce é, na verdade, um presente que poupa seu tempo e dinheiro!"
      },
      {
        text: "Perguntaria exatamente o porquê de ele não gostar e o que eu poderia ajustar para atender à sua dor.",
        score: 3,
        feedback: "Mentalidade excelente! O feedback negativo de clientes é a matéria-prima mais valiosa para pivotar e acertar o alvo."
      },
      {
        text: "Apenas ignoraria e procuraria outras pessoas até achar alguém que gostasse da ideia atual.",
        score: 2,
        feedback: "Persistência é boa, mas tome cuidado para não ignorar sinais óbvios do mercado em busca de validação ilusória."
      }
    ]
  },
  {
    id: 3,
    text: "Quanto tempo realista você consegue investir por semana para construir seu projeto?",
    options: [
      {
        text: "Apenas 1 a 3 horas semanais. Meu tempo é extremamente disputado devido a outros compromissos.",
        score: 1,
        feedback: "Mesmo com pouco tempo, o segredo é o foco no que realmente gera valor (falar com clientes), evitando perfumaria."
      },
      {
        text: "De 5 a 10 horas semanais. Consigo dedicar algumas noites e períodos nos fins de semana.",
        score: 3,
        feedback: "É o tempo ideal de largada! Esse foco parcial consistente é perfeito para validar ideias de forma sustentável."
      },
      {
        text: "Mais de 15 horas semanais. Estou livre e focado em fazer acontecer o quanto antes.",
        score: 2,
        feedback: "Excelente disponibilidade! Mas atenção: canalize essa energia em fazer testes de rua e não em construir códigos ou slides perfeitos."
      }
    ]
  },
  {
    id: 4,
    text: "Qual é o seu maior medo ou receio na hora de começar seu próprio negócio?",
    options: [
      {
        text: "Perder dinheiro, investir um valor alto que me faça falta se as coisas não derem certo.",
        score: 3,
        feedback: "Esse medo é super saudável e racional! Por isso, nosso método foca em validação com zero investimento inicial."
      },
      {
        text: "A burocracia, impostos, abertura de empresa e toda a papelada confusa do Brasil.",
        score: 2,
        feedback: "A burocracia assusta de longe, mas no MEI o processo inicial dura literalmente 10 minutos de forma totalmente digital."
      },
      {
        text: "Não conseguir vender, ficar com vergonha ou não saber como oferecer meu produto.",
        score: 1,
        feedback: "Vendas não são um 'dom divino', são técnicas e processos replicáveis de escuta ativa que qualquer um pode treinar."
      }
    ]
  },
  {
    id: 5,
    text: "Ao começar uma loja ou serviço, de onde viria o dinheiro para os gastos iniciais?",
    options: [
      {
        text: "Acho que precisaria buscar empréstimos nos bancos ou investidores anjo logo no início.",
        score: 1,
        feedback: "Cuidado de iniciante! Começar endividado é receita de estresse. Use nossa metodologia de autofinanciamento estruturado (bootstrapping)."
      },
      {
        text: "Planejo vender uma versão simples antes mesmo dela estar pronta para financiar a produção e o desenvolvimento.",
        score: 3,
        feedback: "Parabéns, você tem o DNA do empreendedor moderno! A pré-venda ativa é a forma mais segura do mundo de financiar projetos."
      },
      {
        text: "Usaria minhas economias ou reserva de emergência pessoal para estruturar tudo do zero.",
        score: 2,
        feedback: "Usar reservas é válido, desde que você limite o teto máximo de custo inicial a algo irrisório e não estresse sua economia familiar."
      }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Ana Beatriz Ramos",
    role: "Fundadora da 'Amor d'Amora' Velas Aromáticas",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    quote: "Aos 27 anos, eu achava que abrir uma empresa exigia R$ 50 mil e um escritório físico. No curso, aprendi a validar minha ideia de velas aromáticas no Instagram em 3 dias usando apenas um formulário gratuito. Fiz minha primeira venda antes de comprar a cera. No mês passado, faturei R$ 6.300 de forma totalmente independente!",
    rating: 5,
    tags: ["Artesanato", "Instagram Orgânico", "Validação em 3 Dias"]
  },
  {
    id: 2,
    name: "Bruno G. Castanheira",
    role: "Idealizador do 'Cão Contente' adestramento focado",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    quote: "Eu trabalho como CLT das 8h às 18h em finanças corporativas. Minha paixão sempre foi psicologia canina. O curso me deu a estrutura exata para criar um consultoria de adestramento paralela nos sábados. Hoje, ganho quase o mesmo no meu 'extra' do que no emprego, com a paz de espírito planejando minha transição segura.",
    rating: 5,
    tags: ["Transição CLT", "Serviço Consultoria", "Renda Extra Sólida"]
  },
  {
    id: 3,
    name: "Daniela Nogueira",
    role: "Criadora da 'Marmitaria Verde & Prática'",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    quote: "O módulo de finanças e precificação pagou o curso dez vezes mais. Eu cobrava barato demais pelas marmitas integrais achando que o preço baixo atraía clientes. Ajustei minhas margens, passei a comunicar valor de verdade e perdi o medo de vender mais caro. Meu lucro líquido dobrou instantaneamente no mês seguinte.",
    rating: 5,
    tags: ["Alimentos", "Precificação Lucrativa", "Margens Saudáveis"]
  }
];

export const FAQ_LIST = [
  {
    question: "Preciso ter uma ideia de negócio pré-definida para fazer o curso?",
    answer: "Absolutamente não! O Módulo 1 foi desenhado exatamente para quem quer empreender mas não sabe por onde começar. Vamos te dar ferramentas práticas baseadas em soluções cotidianas e tendências atuais para que você identifique e escolha a melhor ideia ao longo da primeira semana."
  },
  {
    question: "Eu não entendo nada de administração ou marketing. Vou dar conta?",
    answer: "Sim, sem dúvida. O nosso curso foi planejado do extremo zero. Evitamos jargões corporativos complicados, termos técnicos em inglês desnecessários e linguagens contábeis chatas. Tudo é explicado de forma visual, usando exemplos práticos do dia a dia (padarias, freelancers, lojas de bairro e e-commerces simples) que qualquer pessoa entende."
  },
  {
    question: "Consigo conciliar as aulas com o trabalho atual e obrigações?",
    answer: "Com certeza. 85% de nossos alunos são trabalhadores CLT, estudantes universitários ou mães de família ocupadas. O curso exige de 3 a 5 horas semanais de estudo e aplicação. As aulas são gravadas e você pode assistir de qualquer dispositivo no horário que for mais conveniente para você."
  },
  {
    question: "Terei suporte individual se me perder durante a validação?",
    answer: "Sim. Além das aulas ricas em passos práticos, você terá acesso imediato à nossa comunidade exclusiva de alunos no Discord e mentorias em grupo quinzenais ao vivo, onde analisamos e damos feedback sincero sobre as Landing Pages, os MVPs e as finanças dos alunos reais."
  },
  {
    question: "O curso oferece certificado oficial?",
    answer: "Sim! Ao concluir todas as aulas práticas e preencher o seu plano de ação simplificado de 90 dias, você receberá um certificado digital de conclusão do curso 'Iniciação Empreendedora Avançada', perfeito para carimbar as suas novas conquistas de carreira."
  },
  {
    question: "E se eu entrar e perceber que o curso não é para mim?",
    answer: "Oferecemos garantia irrestrita de 15 dias de satisfação. Você se inscreve hoje, assiste aos dois primeiros módulos, participa das mentorias e, se achar que o conteúdo não agregou valor ou que não é o seu momento, basta enviar um único e-mail para nós. Devolvemos 100% de seu dinheiro investido, sem perguntas e sem letras miúdas."
  }
];
