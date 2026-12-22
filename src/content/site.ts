/**
 * Conteúdo editável do site.
 * Tudo que é informação da Dra. Paula fica aqui: troque os valores e o site se atualiza.
 * Campos vazios ('') aparecem como "a informar" e os botões de WhatsApp levam à seção de contato.
 */

export type Treatment = {
  name: string
  description: string
  /** Forma da ilustração do card (ver src/components/TreatmentShape.tsx). */
  shape: 'pebble' | 'drop' | 'arch' | 'pearl' | 'shell' | 'leaf'
}

export const site = {
  name: 'Paula Cruz',
  title: 'Dra. Paula Cruz',
  role: 'Cirurgiã-Dentista',
  /** Número do CRO. O Código de Ética Odontológica exige nome e CRO em toda divulgação. Ex.: 'CRO-SP 000000'. */
  cro: '',

  contact: {
    /** Somente números, com DDI e DDD. Ex.: '5511999999999'. */
    whatsapp: '',
    /** Como o número aparece na tela. Ex.: '(11) 99999-9999'. */
    whatsappLabel: '',
    /** Mensagem que já abre escrita no WhatsApp. */
    whatsappMessage: 'Olá, Dra. Paula! Gostaria de agendar uma consulta.',
    /** Usuário sem @. Ex.: 'drapaulacruz'. */
    instagram: '',
    /** Linhas do endereço do consultório. */
    address: [] as string[],
    /** Link do Google Maps (opcional). */
    mapsUrl: '',
    /** Horários. Ex.: { days: 'Segunda a sexta', hours: '9h às 18h' } */
    hours: [] as { days: string; hours: string }[],
  },

  /**
   * Tratamentos exibidos na seção "Cuidado em cada detalhe".
   * Lista inicial sugerida: mantenha apenas o que a Dra. Paula realmente oferece,
   * ajuste os textos e adicione ou remova itens à vontade.
   */
  treatments: [
    {
      name: 'Consulta e avaliação',
      description: 'Uma conversa sem pressa e um exame completo para entender o que o seu sorriso precisa.',
      shape: 'pearl',
    },
    {
      name: 'Limpeza e prevenção',
      description: 'Remoção de tártaro e placa, com orientações para manter a saúde bucal entre as consultas.',
      shape: 'drop',
    },
    {
      name: 'Restaurações',
      description: 'Tratamento de cáries e pequenas fraturas com resina na cor natural do dente.',
      shape: 'pebble',
    },
    {
      name: 'Clareamento dental',
      description: 'Dentes mais claros de forma gradual e acompanhada, respeitando a sensibilidade de cada um.',
      shape: 'shell',
    },
  ] as Treatment[],
}

export const whatsappHref = () =>
  site.contact.whatsapp
    ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(site.contact.whatsappMessage)}`
    : '#contato'

export const instagramHref = () =>
  site.contact.instagram ? `https://instagram.com/${site.contact.instagram}` : ''
