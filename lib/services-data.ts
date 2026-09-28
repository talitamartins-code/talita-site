export type FaqItem = {
  question: string;
  answer: string;
};

export type ServiceSection = {
  heading: string;
  paragraphs?: string[];
  items?: { title: string; text: string }[];
  bullets?: string[];
};

export type ServiceData = {
  slug: string;
  path: string;
  category: "Alto Padrão" | "Aquisição" | "Regularização" | "Distratos";
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  keyword: string;
  h1: string;
  subheadline: string;
  ctaLabel: string;
  ctaWhatsappMessage: string;
  heroImage: string;
  heroImageAlt: string;
  homeCardTitle: string;
  homeCardText: string;
  sections: ServiceSection[];
  faq: FaqItem[];
  finalCtaHeading: string;
  finalCtaText: string;
  relatedSlugs: string[];
};

export const services: ServiceData[] = [
  {
    slug: "assessoria-imoveis-alto-padrao",
    path: "/assessoria-imoveis-alto-padrao",
    category: "Alto Padrão",
    eyebrow: "ASSESSORIA ESPECIALIZADA · ALTO PADRÃO",
    metaTitle: "Advogada para Imóveis de Alto Padrão em Fortaleza | Talita Martins",
    metaDescription:
      "Assessoria jurídica especializada em aquisição de imóveis de alto padrão em Fortaleza. Due diligence completa, contratos e segurança na compra. Fale comigo.",
    keyword: "advogada imóveis de alto padrão Fortaleza",
    h1: "Assessoria Jurídica para Compra de Imóveis de Alto Padrão em Fortaleza",
    subheadline:
      "Aquisições em bairros como Meireles, Aldeota, Cocó e Praia de Iracema envolvem valores elevados e exigem uma análise jurídica proporcional ao risco. Conduzo cada etapa da compra com atenção aos detalhes que fazem a diferença.",
    ctaLabel: "Agendar uma conversa reservada",
    ctaWhatsappMessage:
      "Olá, Talita! Estou avaliando a compra de um imóvel de alto padrão e gostaria de saber mais sobre a assessoria.",
    heroImage: "/images/alto-padrao-hero.jpg",
    heroImageAlt: "Fachada contemporânea em pedra clara e madeira escura, com palmeiras",
    homeCardTitle: "Assessoria para Imóveis de Alto Padrão",
    homeCardText:
      "Aquisições em bairros como Meireles, Aldeota, Cocó e Praia de Iracema envolvem valores elevados — e exigem uma análise jurídica à altura.",
    sections: [
      {
        heading: "Quanto maior o valor, maior o risco de um detalhe passar despercebido",
        paragraphs: [
          "Imóveis de alto padrão costumam envolver estruturas mais complexas: incorporações de grandes construtoras, imóveis de segunda venda com décadas de histórico documental, ou negociações diretas entre pessoas físicas com valores expressivos. Um erro na análise da matrícula, uma cláusula contratual mal redigida ou uma certidão não verificada podem representar prejuízos muito acima do custo da assessoria jurídica.",
          "Minha atuação nesse tipo de aquisição vai além da revisão padrão de contrato — inclui uma investigação minuciosa do histórico do imóvel e do vendedor, para que sua decisão de compra seja tomada com informação completa.",
        ],
      },
      {
        heading: "Como conduzo o processo",
        items: [
          {
            title: "Due diligence documental completa",
            text: "Análise da matrícula atualizada, certidões pessoais dos vendedores (cíveis, trabalhistas, fiscais) e certidões do imóvel, identificando ônus, penhoras ou pendências que possam comprometer a compra.",
          },
          {
            title: "Revisão e elaboração de contratos",
            text: "Contratos de compra e venda, promessa de compra e venda ou permuta, com cláusulas claras sobre prazos, condições de pagamento e responsabilidades de cada parte.",
          },
          {
            title: "Acompanhamento do processo de registro",
            text: "Orientação e acompanhamento junto ao cartório de registro de imóveis, até a efetiva transferência da propriedade em seu nome.",
          },
          {
            title: "Análise de incorporações e imóveis na planta",
            text: "Verificação da regularidade da incorporação, do registro do memorial de incorporação e das garantias contratuais em caso de atraso na entrega.",
          },
          {
            title: "Assessoria em negociação",
            text: "Suporte na negociação de condições contratuais, sempre com o objetivo de proteger seus interesses e reduzir riscos futuros.",
          },
        ],
      },
      {
        heading: "Este serviço é indicado para você que:",
        bullets: [
          "Está avaliando a compra de um imóvel de alto valor em Fortaleza e quer segurança antes de assinar qualquer documento",
          "Já encontrou o imóvel ideal, mas quer uma análise jurídica independente antes de fechar negócio",
          "Está avaliando um investimento imobiliário e precisa de due diligence completa",
          "Busca assessoria contínua para mais de uma aquisição (pessoa física ou jurídica)",
        ],
      },
    ],
    faq: [
      {
        question: "Em que momento da compra devo procurar a assessoria?",
        answer:
          "O ideal é antes de assinar qualquer proposta ou contrato preliminar — mas mesmo que você já tenha um documento em mãos, ainda é possível revisar e ajustar antes da assinatura definitiva.",
      },
      {
        question: "A assessoria cobre imóveis na planta?",
        answer:
          "Sim. Nesses casos, a análise inclui a regularidade da incorporação e as cláusulas de garantia contra atraso na entrega — um ponto frequentemente negligenciado por compradores.",
      },
      {
        question: "Quanto tempo leva a due diligence completa?",
        answer:
          "Depende da complexidade do histórico do imóvel, mas o prazo já contando o tempo de emissão de certidões pelos órgãos públicos é definido caso a caso, na avaliação inicial.",
      },
      {
        question: "Vocês atendem compradores que moram fora de Fortaleza?",
        answer:
          "Sim, todo o processo pode ser conduzido remotamente, com atualizações claras em cada etapa.",
      },
    ],
    finalCtaHeading: "Vamos analisar sua aquisição com a atenção que ela merece?",
    finalCtaText:
      "Cada imóvel de alto padrão tem particularidades próprias. Me chame para uma conversa reservada sobre o seu caso.",
    relatedSlugs: ["due-diligence", "contratos-imobiliarios"],
  },
  {
    slug: "due-diligence",
    path: "/servicos/due-diligence",
    category: "Aquisição",
    eyebrow: "ANÁLISE PREVENTIVA",
    metaTitle: "Due Diligence Imobiliária em Fortaleza | Talita Martins",
    metaDescription:
      "Análise jurídica completa antes de comprar um imóvel em Fortaleza. Verificação de certidões, dívidas e pendências. Compre com segurança. Fale comigo.",
    keyword: "due diligence imobiliária Fortaleza",
    h1: "Due Diligence Imobiliária: Saiba Exatamente o que Está Comprando",
    subheadline:
      "Antes de assinar qualquer contrato, faço uma investigação completa da documentação do imóvel e do vendedor — identificando dívidas, penhoras e pendências que poderiam comprometer sua compra.",
    ctaLabel: "Solicitar análise do meu imóvel",
    ctaWhatsappMessage:
      "Olá, Talita! Estou avaliando um imóvel e gostaria de solicitar uma due diligence antes de fechar negócio.",
    heroImage: "/images/due-diligence-hero.jpg",
    heroImageAlt: "Detalhe arquitetônico em concreto ao entardecer, com brises geométricos",
    homeCardTitle: "Due Diligence / Análise de Risco",
    homeCardText:
      "Verificação completa de certidões e histórico do imóvel antes da compra, identificando dívidas ou pendências ocultas.",
    sections: [
      {
        heading: "A maioria dos problemas em transações imobiliárias já existia antes da compra",
        paragraphs: [
          "Um imóvel pode parecer regular à primeira vista — documentação em ordem, corretor de confiança, negociação tranquila — e ainda assim esconder pendências que só aparecem depois da assinatura: dívidas do antigo proprietário, ações judiciais em andamento, irregularidades no registro ou até disputas de herança não resolvidas.",
          "A due diligence é a etapa que evita que você descubra esses problemas tarde demais. Faço o levantamento completo antes da negociação avançar, para que sua decisão de compra seja baseada em fatos — não em promessas.",
        ],
      },
      {
        heading: "O que está incluso na análise",
        items: [
          {
            title: "Certidões do imóvel",
            text: "Matrícula atualizada, ônus reais, ações reipersecutórias e outras certidões do cartório de registro de imóveis.",
          },
          {
            title: "Certidões pessoais dos vendedores",
            text: "Certidões cíveis, criminais, trabalhistas, fiscais (federal, estadual, municipal) e de protesto — identificando se o vendedor responde a processos que possam gerar penhora do imóvel.",
          },
          {
            title: "Verificação de dívidas vinculadas ao imóvel",
            text: "IPTU, condomínio e outras obrigações que podem ser transferidas ao novo proprietário se não identificadas antes da compra.",
          },
          {
            title: "Análise de irregularidades registrais",
            text: "Divergências entre a construção existente e o que consta na matrícula, averbações pendentes, entre outros pontos que podem travar um financiamento ou uma venda futura.",
          },
          {
            title: "Relatório final com parecer jurídico",
            text: "Um documento claro, sem juridiquês, explicando os riscos encontrados (se houver) e recomendando os próximos passos antes de você assinar qualquer contrato.",
          },
        ],
      },
      {
        heading: "O momento certo para essa análise",
        paragraphs: [
          "O ideal é solicitar a due diligence assim que você tiver interesse real em um imóvel específico — antes de assinar qualquer proposta, sinal ou contrato preliminar. Quanto mais cedo a análise acontece, mais poder de negociação você mantém caso algum problema seja identificado.",
        ],
      },
    ],
    faq: [
      {
        question: "Quanto tempo leva a due diligence?",
        answer:
          "O prazo considera o tempo de emissão das certidões pelos órgãos competentes e é informado com precisão logo na avaliação inicial do seu caso.",
      },
      {
        question: "Posso perder o imóvel por dívida do antigo proprietário?",
        answer:
          "Em alguns casos, sim — especialmente quando há ações judiciais que podem resultar em penhora do bem, mesmo após a venda. É exatamente esse tipo de risco que a due diligence identifica antes da compra.",
      },
      {
        question: "A due diligence serve só para imóveis de alto valor?",
        answer:
          "Não. É recomendada para qualquer compra, mas se torna ainda mais importante quanto maior o valor envolvido — o custo da análise costuma ser bem menor que o prejuízo de um problema não identificado.",
      },
      {
        question: "Vocês emitem um documento formal com o resultado?",
        answer:
          "Sim, você recebe um relatório com o parecer jurídico completo, que pode inclusive ser usado como base para renegociar condições com o vendedor, se necessário.",
      },
    ],
    finalCtaHeading: "Quer comprar com a certeza de que está tudo em ordem?",
    finalCtaText:
      "Me envie os dados do imóvel que você está avaliando e vamos entender juntos o que é preciso verificar antes da compra.",
    relatedSlugs: ["assessoria-imoveis-alto-padrao", "contratos-imobiliarios"],
  },
  {
    slug: "contratos-imobiliarios",
    path: "/servicos/contratos-imobiliarios",
    category: "Aquisição",
    eyebrow: "CONTRATOS",
    metaTitle: "Advogada para Contratos Imobiliários em Fortaleza | Talita Martins",
    metaDescription:
      "Elaboração e revisão de contratos de compra, venda e locação de imóveis em Fortaleza. Evite cláusulas abusivas e proteja seu patrimônio. Fale comigo.",
    keyword: "advogada contrato de compra e venda de imóvel Fortaleza",
    h1: "Contratos Imobiliários: Segurança Jurídica em Cada Cláusula",
    subheadline:
      "Elaboro e reviso contratos de compra, venda, locação e promessa de compra e venda, com atenção a cada cláusula que pode representar risco financeiro para você.",
    ctaLabel: "Enviar meu contrato para análise",
    ctaWhatsappMessage:
      "Olá, Talita! Tenho um contrato imobiliário que gostaria de revisar antes de assinar.",
    heroImage: "/images/contratos-hero.jpg",
    heroImageAlt: "Ambiente interno sofisticado em madeira escura e mármore",
    homeCardTitle: "Contratos Imobiliários",
    homeCardText:
      "Elaboração e revisão de contratos de compra, venda e locação, evitando cláusulas que coloquem seu patrimônio em risco.",
    sections: [
      {
        heading: "Um contrato mal redigido custa muito mais do que parece",
        paragraphs: [
          "É comum que compradores e vendedores utilizem modelos prontos de contrato encontrados na internet, ou aceitem a minuta apresentada pela outra parte sem uma revisão jurídica cuidadosa. O problema é que cláusulas ambíguas, prazos mal definidos ou omissões sobre responsabilidades podem gerar disputas que custam muito mais — em tempo e dinheiro — do que o valor de uma assessoria preventiva.",
          "Meu trabalho é garantir que o contrato reflita exatamente o que foi negociado, com linguagem clara e proteção jurídica para os seus interesses, seja você comprador, vendedor, locador ou locatário.",
        ],
      },
      {
        heading: "Como posso te ajudar",
        items: [
          {
            title: "Contrato de compra e venda",
            text: "Elaboração ou revisão completa, com atenção a condições de pagamento, prazos, responsabilidade por débitos anteriores e cláusulas de rescisão.",
          },
          {
            title: "Promessa de compra e venda",
            text: "Formalização segura de negociações que ainda dependem de condições futuras, como aprovação de financiamento ou quitação de pendências.",
          },
          {
            title: "Contrato de locação (residencial e comercial)",
            text: "Redação de contratos que protegem tanto locador quanto locatário, com cláusulas claras sobre reajuste, garantias, benfeitorias e rescisão.",
          },
          {
            title: "Contrato de permuta",
            text: "Estruturação jurídica de trocas de imóveis, com avaliação de eventuais diferenças de valor e responsabilidades de cada parte.",
          },
          {
            title: "Revisão de contratos já elaborados",
            text: "Análise de contratos apresentados pela outra parte ou pela imobiliária, identificando cláusulas desfavoráveis antes da assinatura.",
          },
        ],
      },
      {
        heading: "Fique atenta a estes pontos",
        bullets: [
          "O contrato foi redigido apenas pela imobiliária ou pela outra parte, sem revisão independente",
          "Existem cláusulas sobre multas, retenção de valores ou rescisão que você não entende completamente",
          "O negócio envolve condições futuras, como aprovação de financiamento ou entrega de documentação",
          "Você está prestes a assinar um contrato de valor elevado sem ter tido tempo de analisá-lo com calma",
        ],
      },
    ],
    faq: [
      {
        question: "A imobiliária já elaborou o contrato, ainda preciso de uma advogada?",
        answer:
          "Sim. A imobiliária representa a intermediação da venda, mas o contrato é elaborado, em geral, com foco em fechar o negócio — não necessariamente com todas as cláusulas de proteção que interessam especificamente a você.",
      },
      {
        question: "Quanto tempo leva a revisão de um contrato?",
        answer:
          "O prazo depende da complexidade do documento e é combinado já na primeira conversa, considerando o tempo que você tem até a assinatura.",
      },
      {
        question: "Posso pedir alterações no contrato depois que a outra parte já assinou?",
        answer:
          "Alterações após a assinatura de uma das partes exigem negociação e, geralmente, um aditivo contratual. Por isso o ideal é revisar antes de qualquer assinatura ser feita.",
      },
      {
        question: "Vocês elaboram contratos para locação de temporada?",
        answer:
          "Sim, contratos de locação por temporada têm particularidades próprias (prazo, rescisão, cauções) e também podem ser elaborados sob medida.",
      },
    ],
    finalCtaHeading: "Antes de assinar, vamos revisar juntas?",
    finalCtaText:
      "Me envie a minuta do contrato ou me conte sobre a negociação, e vamos garantir que tudo esteja alinhado aos seus interesses.",
    relatedSlugs: ["distratos-imobiliarios", "due-diligence"],
  },
  {
    slug: "regularizacao-de-imoveis",
    path: "/servicos/regularizacao-de-imoveis",
    category: "Regularização",
    eyebrow: "REGULARIZAÇÃO",
    metaTitle: "Advogada Regularização de Imóveis em Fortaleza | Talita Martins",
    metaDescription:
      "Regularize a escritura e a documentação do seu imóvel em Fortaleza. Assessoria jurídica completa para vender, financiar ou herdar com segurança.",
    keyword: "advogada regularização de imóveis Fortaleza",
    h1: "Regularização de Imóveis: Coloque a Documentação do seu Patrimônio em Ordem",
    subheadline:
      "Cuido de todo o processo de regularização — de escrituras pendentes a imóveis sem registro — para que você possa vender, financiar ou transmitir seu imóvel sem obstáculos.",
    ctaLabel: "Avaliar a situação do meu imóvel",
    ctaWhatsappMessage:
      "Olá, Talita! Tenho um imóvel que precisa ser regularizado e gostaria de entender o que fazer.",
    heroImage: "/images/regularizacao-hero.jpg",
    heroImageAlt: "Fachada residencial contemporânea em madeira e pedra, com palmeiras",
    homeCardTitle: "Regularização de Imóveis",
    homeCardText:
      "Regularização de escrituras e documentação, resolvendo pendências que impedem a venda ou financiamento do seu imóvel.",
    sections: [
      {
        heading: "Um imóvel irregular é um patrimônio com o valor travado",
        paragraphs: [
          'É mais comum do que parece: imóveis recebidos de herança sem inventário formalizado, construções que nunca tiveram a escritura definitiva registrada, ou compras antigas feitas apenas com "contrato de gaveta". Em todos esses casos, o proprietário de fato não consegue vender, financiar ou usar o imóvel como garantia — porque, para o cartório e para o mercado, a propriedade formal ainda não está em seu nome.',
          "Meu trabalho é identificar o caminho mais rápido e seguro para regularizar cada caso — seja por escritura, inventário, usucapião ou regularização fundiária — devolvendo a você o controle total sobre o seu patrimônio.",
        ],
      },
      {
        heading: "Casos comuns de regularização",
        items: [
          {
            title: "Imóvel sem escritura definitiva",
            text: 'Formalização da transferência de propriedade quando existe apenas contrato particular ("contrato de gaveta") ou compromisso de compra e venda não registrado.',
          },
          {
            title: "Herança não formalizada",
            text: "Regularização de imóveis que passaram de geração em geração sem inventário, impedindo a venda ou o financiamento por qualquer um dos herdeiros.",
          },
          {
            title: "Divergências entre construção e matrícula",
            text: "Correção de descrições desatualizadas — como reformas, ampliações ou desmembramentos não averbados no registro.",
          },
          {
            title: "Imóveis em loteamentos irregulares",
            text: "Orientação sobre os procedimentos de regularização fundiária urbana (REURB) aplicáveis ao caso.",
          },
          {
            title: "Averbações pendentes",
            text: "Inclusão de informações obrigatórias no registro, como construções, casamento, ou baixa de financiamento já quitado.",
          },
        ],
      },
      {
        heading: "Etapas da regularização",
        bullets: [
          "Análise da matrícula e do histórico do imóvel — identificar exatamente o que impede a regularização",
          "Levantamento documental — reunir escrituras antigas, comprovantes, certidões e demais documentos necessários",
          "Definição da via mais adequada — escritura, inventário, usucapião extrajudicial ou regularização fundiária, conforme o caso",
          "Condução do processo — em cartório ou judicialmente, até a emissão da matrícula regularizada",
        ],
      },
    ],
    faq: [
      {
        question: "Quanto tempo demora para regularizar um imóvel?",
        answer:
          "Depende muito da via necessária — uma averbação simples pode levar poucas semanas, enquanto um processo de usucapião ou inventário pode levar meses. Após analisar seu caso, consigo te dar um prazo mais preciso.",
      },
      {
        question: 'Meu imóvel tem só um "contrato de gaveta", ainda dá para regularizar?',
        answer:
          "Sim, na maioria dos casos. O contrato particular é um ponto de partida importante para comprovar a posse e conduzir o processo de regularização pela via adequada.",
      },
      {
        question: "Posso vender um imóvel que ainda não está regularizado?",
        answer:
          "É possível, mas extremamente arriscado — tanto para você quanto para o comprador. O ideal é regularizar antes de colocar o imóvel à venda, evitando que o negócio caia por problemas documentais.",
      },
      {
        question: "Regularização e usucapião são a mesma coisa?",
        answer:
          "Não necessariamente. Usucapião é uma das vias possíveis de regularização, usada quando não há título de propriedade válido. Existem outras formas, como escrituração direta ou regularização fundiária, dependendo do seu caso.",
      },
    ],
    finalCtaHeading: "Vamos entender o que falta para regularizar seu imóvel?",
    finalCtaText:
      "Me conte a situação atual da documentação e vamos identificar juntos o caminho mais rápido para colocar tudo em ordem.",
    relatedSlugs: ["usucapiao", "inventario-e-partilha"],
  },
  {
    slug: "usucapiao",
    path: "/servicos/usucapiao",
    category: "Regularização",
    eyebrow: "USUCAPIÃO",
    metaTitle: "Advogada Usucapião em Fortaleza | Talita Martins",
    metaDescription:
      "Advogada especialista em usucapião em Fortaleza. Conduzo o processo extrajudicial ou judicial até o registro do imóvel em seu nome. Fale comigo.",
    keyword: "advogada usucapião Fortaleza",
    h1: "Usucapião: Transforme a Posse do seu Imóvel em Propriedade Registrada",
    subheadline:
      "Conduzo processos de usucapião extrajudicial e judicial em Fortaleza, do levantamento da documentação à sentença ou registro definitivo em cartório.",
    ctaLabel: "Avaliar meu caso de usucapião",
    ctaWhatsappMessage:
      "Olá, Talita! Tenho um imóvel que ocupo há anos e gostaria de entender sobre o processo de usucapião.",
    heroImage: "/images/usucapiao-hero.jpg",
    heroImageAlt: "Residência contemporânea branca com piscina e área externa",
    homeCardTitle: "Usucapião",
    homeCardText:
      "Condução do processo de usucapião extrajudicial ou judicial, do levantamento documental à sentença.",
    sections: [
      {
        heading: "Quando a posse pode virar propriedade",
        paragraphs: [
          "Usucapião é o reconhecimento legal de que quem ocupa um imóvel de forma mansa, pacífica e ininterrupta por determinado período — mesmo sem escritura registrada em seu nome — pode se tornar o proprietário formal desse bem. É comum em situações como imóveis herdados sem inventário, terrenos ocupados há anos sem documentação, ou compras antigas feitas apenas por contrato particular.",
          "Cada modalidade de usucapião (extraordinária, ordinária, especial urbana, entre outras) tem requisitos próprios de tempo de posse e condições. Meu trabalho começa justamente em identificar qual modalidade se aplica ao seu caso e o caminho mais rápido para o registro.",
        ],
      },
      {
        heading: "Etapas do processo de usucapião",
        items: [
          {
            title: "Análise do caso e da modalidade aplicável",
            text: "Verificação do tempo de posse, da natureza do imóvel e dos requisitos legais para definir se o caminho é extrajudicial (em cartório) ou judicial.",
          },
          {
            title: "Levantamento documental",
            text: "Reunião de provas da posse: contas de consumo, IPTU, testemunhas, ata notarial, entre outros documentos que comprovem a ocupação ao longo do tempo.",
          },
          {
            title: "Condução do processo",
            text: "Protocolo e acompanhamento junto ao cartório (via extrajudicial) ou ajuizamento da ação (via judicial), com atualizações claras sobre cada etapa.",
          },
          {
            title: "Registro definitivo",
            text: "Após decisão favorável, acompanhamento até a efetiva averbação da propriedade em seu nome na matrícula do imóvel.",
          },
        ],
      },
      {
        heading: "Nem todo caso precisa passar pelo judiciário",
        paragraphs: [
          "Desde 2015, é possível realizar o usucapião diretamente em cartório, sem necessidade de processo judicial — desde que haja consenso entre as partes envolvidas e a documentação necessária esteja completa. Esse caminho costuma ser mais rápido. Quando há contestação de vizinhos, herdeiros ou terceiros, ou documentação insuficiente para a via extrajudicial, o processo judicial se torna necessário. Avalio seu caso para indicar, desde o início, qual caminho é mais viável.",
        ],
      },
    ],
    faq: [
      {
        question: "Quanto tempo demora um processo de usucapião?",
        answer:
          "Varia bastante conforme a modalidade e se há contestação. A via extrajudicial, quando não há oposição, costuma ser mais rápida do que a judicial.",
      },
      {
        question: "Preciso morar no imóvel para ter direito ao usucapião?",
        answer:
          "Depende da modalidade. Algumas exigem moradia no imóvel; outras admitem apenas o uso produtivo ou a posse com intenção de dono, sem residência efetiva.",
      },
      {
        question: "E se alguém contestar meu pedido de usucapião?",
        answer:
          "Se houver contestação na via extrajudicial, o processo é encaminhado para a via judicial, onde a disputa será analisada por um juiz.",
      },
      {
        question: "Quais documentos preciso reunir para começar?",
        answer:
          "Em geral: comprovantes de tempo de posse (contas, IPTU), eventual contrato de compra, e informações sobre o proprietário registral do imóvel. Na primeira conversa, já te oriento sobre a documentação específica do seu caso.",
      },
    ],
    finalCtaHeading: "Sua posse pode virar propriedade registrada",
    finalCtaText:
      "Me conte há quanto tempo você ocupa o imóvel e qual documentação já possui, e vamos identificar o melhor caminho para regularizar em seu nome.",
    relatedSlugs: ["regularizacao-de-imoveis"],
  },
  {
    slug: "inventario-e-partilha",
    path: "/servicos/inventario-e-partilha",
    category: "Regularização",
    eyebrow: "INVENTÁRIO E PARTILHA",
    metaTitle: "Advogada Inventário de Imóveis em Fortaleza | Talita Martins",
    metaDescription:
      "Advogada especialista em inventário e partilha de imóveis em Fortaleza. Conduzo o processo extrajudicial ou judicial com agilidade e sem conflitos.",
    keyword: "advogada inventário de imóvel Fortaleza",
    h1: "Inventário e Partilha de Imóveis: Transmita o Patrimônio com Segurança e sem Conflitos",
    subheadline:
      "Conduzo processos de inventário extrajudicial e judicial envolvendo imóveis em Fortaleza, garantindo uma partilha justa entre os herdeiros e a regularização definitiva da propriedade.",
    ctaLabel: "Avaliar meu caso de inventário",
    ctaWhatsappMessage:
      "Olá, Talita! Preciso formalizar um inventário envolvendo imóvel e gostaria de entender o processo.",
    heroImage: "/images/inventario-hero.jpg",
    heroImageAlt: "Sala de estar clara vista de cima, ambiente familiar e acolhedor",
    homeCardTitle: "Inventário e Partilha de Imóveis",
    homeCardText:
      "Assessoria em inventários com bens imóveis, garantindo uma partilha justa e sem conflitos prolongados.",
    sections: [
      {
        heading: "Um imóvel em nome de quem já faleceu é um patrimônio parado",
        paragraphs: [
          "Enquanto o inventário não é formalizado, o imóvel permanece registrado em nome da pessoa falecida — o que impede a venda, o financiamento ou até mesmo a divisão de fato entre os herdeiros. É comum que famílias adiem esse processo por anos, seja por desconhecimento do procedimento, seja para evitar desgaste entre os herdeiros.",
          "O problema é que, quanto mais tempo passa, maior a chance de complicações: dívidas relacionadas ao imóvel se acumulam, novos herdeiros podem surgir (em caso de falecimento de um dos herdeiros originais) e o processo tende a ficar mais custoso. Meu trabalho é conduzir esse processo da forma mais ágil possível, com transparência entre todos os envolvidos.",
        ],
      },
      {
        heading: "Inventário extrajudicial ou judicial: qual se aplica ao seu caso",
        paragraphs: [
          "Quando todos os herdeiros são maiores, capazes e estão de acordo com a partilha, o inventário pode ser feito diretamente em cartório — via extrajudicial, mais rápida e menos custosa. Quando há herdeiro menor de idade, incapaz, testamento, ou divergência entre os herdeiros sobre a partilha, o processo precisa seguir pela via judicial. Avalio seu caso desde a primeira conversa para indicar qual caminho é possível.",
        ],
        items: [
          {
            title: "Levantamento de bens e documentação",
            text: "Identificação de todos os imóveis e demais bens do espólio, além dos documentos pessoais dos herdeiros e do falecido.",
          },
          {
            title: "Cálculo de tributos",
            text: "Apuração do ITCMD (imposto sobre herança) devido, conforme a legislação do Ceará.",
          },
          {
            title: "Elaboração da partilha",
            text: "Definição de como os bens serão divididos entre os herdeiros, buscando um acordo justo e evitando disputas prolongadas.",
          },
          {
            title: "Formalização e registro",
            text: "Lavratura da escritura de inventário (via extrajudicial) ou homologação judicial, seguida do registro dos imóveis em nome dos herdeiros.",
          },
        ],
      },
      {
        heading: "Casos comuns em inventário e partilha",
        bullets: [
          "Imóvel único a ser dividido entre múltiplos herdeiros",
          "Herança com imóveis e outros bens (contas, veículos, participações societárias)",
          "Inventários 'esquecidos' há anos, com o falecido ainda constando como proprietário",
          "Divergências entre herdeiros sobre a forma de dividir ou vender o imóvel",
          "Necessidade de vender o imóvel herdado para dividir o valor entre os herdeiros",
        ],
      },
    ],
    faq: [
      {
        question: "Quanto tempo demora um inventário?",
        answer:
          "Um inventário extrajudicial, sem divergências entre herdeiros, pode ser concluído em poucos meses. Já um inventário judicial, especialmente com disputas, pode levar consideravelmente mais tempo.",
      },
      {
        question: "Existe prazo para abrir o inventário?",
        answer:
          "A lei prevê prazo de 60 dias após o falecimento para dar início ao processo, sob pena de multa sobre o imposto de herança (ITCMD) — mas é possível e recomendável regularizar mesmo que esse prazo já tenha passado.",
      },
      {
        question: "Todos os herdeiros precisam concordar para fazer o inventário extrajudicial?",
        answer:
          "Sim. Havendo qualquer discordância sobre a partilha, ou herdeiro menor/incapaz, o processo precisa seguir pela via judicial.",
      },
      {
        question: "É possível vender o imóvel antes de finalizar o inventário?",
        answer:
          "Não é possível vender formalmente um imóvel que ainda está em nome do falecido. É necessário concluir ao menos a etapa que permite a transferência para os herdeiros antes de formalizar a venda.",
      },
    ],
    finalCtaHeading: "Vamos organizar o inventário com clareza para todos os herdeiros?",
    finalCtaText:
      "Me conte a situação da família e dos imóveis envolvidos, e vamos identificar juntos o caminho mais ágil para a partilha.",
    relatedSlugs: ["regularizacao-de-imoveis"],
  },
  {
    slug: "distratos-imobiliarios",
    path: "/servicos/distratos-imobiliarios",
    category: "Distratos",
    eyebrow: "DISTRATO IMOBILIÁRIO",
    metaTitle: "Advogada Distrato Imobiliário em Fortaleza | Talita Martins",
    metaDescription:
      "Atraso na entrega do imóvel ou quer desistir da compra na planta? Advogada especialista em distrato imobiliário em Fortaleza. Fale comigo.",
    keyword: "advogada distrato imobiliário Fortaleza",
    h1: "Distrato Imobiliário: Reverta a Compra com Segurança e Recupere seus Valores",
    subheadline:
      "Atuo em casos de atraso na entrega, desistência da compra ou descumprimento contratual por parte da construtora, buscando a devolução correta dos valores pagos e, quando cabível, indenização.",
    ctaLabel: "Avaliar meu caso de distrato",
    ctaWhatsappMessage:
      "Olá, Talita! Estou com um problema de atraso/distrato na compra do meu imóvel e gostaria de orientação.",
    heroImage: "/images/distratos-hero.jpg",
    heroImageAlt: "Detalhe arquitetônico abstrato em concreto branco e vidro",
    homeCardTitle: "Distratos Imobiliários",
    homeCardText:
      "Atuação em casos de atraso na entrega ou desistência de imóveis na planta, buscando a devolução correta dos valores.",
    sections: [
      {
        heading: "Quando é possível cancelar a compra de um imóvel",
        paragraphs: [
          "Distrato imobiliário é o cancelamento de um contrato de compra e venda — geralmente de imóvel na planta — antes ou depois da entrega das chaves. Pode partir do comprador, que desiste do negócio por motivos pessoais ou financeiros, ou ser motivado por descumprimento da construtora, como atraso na entrega além do prazo contratual e da tolerância legal.",
          "Em qualquer um dos casos, o valor a ser devolvido e as condições da rescisão dependem de cláusulas contratuais e da legislação aplicável — especialmente a Lei do Distrato (Lei 13.786/2015). Muitos contratos preveem retenções que ultrapassam o que é legalmente permitido, e é justamente aí que a análise jurídica se torna essencial.",
        ],
      },
      {
        heading: "Casos comuns de distrato",
        items: [
          {
            title: "Atraso na entrega do imóvel",
            text: "Análise do prazo contratual, do período de tolerância (geralmente 180 dias) e das opções disponíveis: aguardar, rescindir com devolução de valores, ou buscar indenização por danos.",
          },
          {
            title: "Desistência da compra pelo comprador",
            text: "Orientação sobre os percentuais de retenção considerados legais, evitando cobranças abusivas por parte da construtora.",
          },
          {
            title: "Descumprimento de especificações do projeto",
            text: "Casos em que o imóvel entregue não corresponde ao que foi contratado — metragem, acabamento, área comum — abrindo espaço para negociação ou ação judicial.",
          },
          {
            title: "Vícios construtivos após a entrega",
            text: "Infiltrações, rachaduras e outros problemas estruturais identificados após o recebimento das chaves.",
          },
          {
            title: "Negociação extrajudicial com a construtora",
            text: "Tentativa de acordo direto antes de qualquer ação judicial, buscando uma solução mais rápida.",
          },
        ],
      },
      {
        heading: "Seus direitos na rescisão do contrato",
        paragraphs: [
          "A Lei do Distrato estabelece limites para a retenção de valores pelas construtoras em caso de desistência do comprador, além de prever penalidades para o descumprimento de prazos por parte da incorporadora. Isso significa que, mesmo havendo cláusulas contratuais prevendo retenções altas, elas podem ser questionadas judicialmente quando ultrapassam os limites legais. Cada caso exige uma análise específica do contrato e das circunstâncias envolvidas.",
        ],
      },
    ],
    faq: [
      {
        question: "Quanto tempo de atraso me dá direito a rescindir o contrato?",
        answer:
          "Em geral, contratos preveem um prazo de tolerância de até 180 dias além da data de entrega prevista. Ultrapassado esse prazo, o comprador pode ter direito a rescindir o contrato ou buscar indenização, dependendo do caso.",
      },
      {
        question: "Quanto a construtora pode reter se eu desistir da compra?",
        answer:
          "A lei estabelece percentuais máximos de retenção, que variam conforme o regime do empreendimento (patrimônio de afetação ou não). Analiso o contrato para verificar se a retenção prevista está dentro do que é legalmente permitido.",
      },
      {
        question: "Tenho direito a indenização por atraso na entrega?",
        answer:
          "Em muitos casos, sim — especialmente quando o atraso gera prejuízos comprováveis, como custo de aluguel no período de espera. Avalio se essa cobrança se aplica ao seu caso.",
      },
      {
        question: "Preciso entrar com ação judicial ou dá para resolver direto com a construtora?",
        answer:
          "Sempre que possível, busco primeiro uma negociação extrajudicial, que costuma ser mais rápida. Quando não há acordo, a via judicial garante que seus direitos sejam respeitados.",
      },
    ],
    finalCtaHeading: "Seu imóvel atrasou ou você quer desistir da compra?",
    finalCtaText:
      "Me envie o contrato e me conte a situação, e vamos avaliar juntos as opções para reverter o negócio com segurança.",
    relatedSlugs: ["contratos-imobiliarios"],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
