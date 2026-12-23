/**
 * Conteúdo editável do site.
 * Tudo que é informação da clínica fica aqui: troque os valores e o site se atualiza.
 * Campos vazios ('') aparecem como "a informar".
 */

export type Treatment = {
  name: string
  description: string
}

export type Doctor = {
  title: string
  firstName: string
  /** O Código de Ética Odontológica exige nome e CRO em toda divulgação. Ex.: 'CRO/SP 000000'. */
  cro: string
  /** Resumo que aparece na seção "Sobre". */
  focus: string
  /** Somente números, com DDI e DDD. Ex.: '5519999999999'. */
  whatsapp: string
  /** Como o número aparece na tela. */
  whatsappLabel: string
  /** Usuário sem @. */
  instagram: string
}

export const site = {
  title: 'Dra. Paula Cruz & Dr. Leonardo Felix',
  role: 'Cirurgiões-Dentistas',
  city: 'Pirassununga, SP',

  doctors: [
    {
      title: 'Dra. Paula Cruz',
      firstName: 'Paula',
      cro: '',
      focus: 'Clínica geral: avaliações, restaurações, limpezas e tratamento de canal.',
      whatsapp: '',
      whatsappLabel: '',
      instagram: 'paulapieri_cruz',
    },
    {
      title: 'Dr. Leonardo Felix',
      firstName: 'Leonardo',
      cro: 'CRO/SP 143.185',
      focus: 'Cirurgia oral menor. Pós-graduando em Implantodontia. Mais de 6 anos de atuação.',
      whatsapp: '5519995501414',
      whatsappLabel: '(19) 99550-1414',
      instagram: 'leonardofeliix',
    },
  ] as Doctor[],

  contact: {
    /** Linhas do endereço do consultório. */
    address: ['Pirassununga, SP'] as string[],
    /** Link do Google Maps (opcional). */
    mapsUrl: '',
    /** Horários. Ex.: { days: 'Segunda a sexta', hours: '9h às 18h' } */
    hours: [{ days: 'Segunda a sexta', hours: 'Horário comercial' }] as { days: string; hours: string }[],
  },

  /** Tratamentos exibidos na seção "Cuidado em cada detalhe". */
  treatments: [
    {
      name: 'Consultas e Avaliações',
      description: 'Uma conversa sem pressa e um exame completo para entender o que o seu sorriso precisa.',
    },
    {
      name: 'Restaurações',
      description: 'Tratamento de cáries e pequenas fraturas com resina na cor natural do dente.',
    },
    {
      name: 'Limpezas',
      description: 'Remoção de tártaro e placa, com orientações para manter a saúde bucal entre as consultas.',
    },
    {
      name: 'Endodontia',
      description: 'Tratamento de canal para cuidar da parte interna do dente e preservar o seu sorriso natural.',
    },
    {
      name: 'Cirurgia Oral Menor',
      description: 'Extrações, inclusive de sisos, e outros procedimentos cirúrgicos feitos no consultório.',
    },
    {
      name: 'Implantodontia',
      description: 'Avaliação e planejamento para repor dentes perdidos com implantes.',
    },
  ] as Treatment[],
}

export const whatsappHref = (doctor: Doctor) =>
  `https://wa.me/${doctor.whatsapp}?text=${encodeURIComponent(
    `Olá, ${doctor.title.split(' ')[0]} ${doctor.firstName}! Gostaria de agendar uma consulta.`,
  )}`

export const instagramHref = (doctor: Doctor) => `https://instagram.com/${doctor.instagram}`
