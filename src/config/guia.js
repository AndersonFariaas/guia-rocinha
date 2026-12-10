// Conteúdo editável do site. Troque os textos e links de exemplo pelos dados reais.
export const guia = {
  nome: 'Rocinha Vidigal Tour',
  frase: 'with DolarFromRio',

  // Caminho de uma foto em /public (ex.: '/guia.jpg'). Vazio = mostra as iniciais.
  fotoGuia: '/fotos/dolar1.jpeg',

  sobre: [
    'Sou morador do Rio de Janeiro e faço passeios guiados para quem quer conhecer o Rio de perto, além dos cartões-postais.',
    'Os roteiros são a pé, com paradas para conversar, ouvir histórias e ver o dia a dia de quem mora aqui.',
  ],

  destaques: [
    { titulo: 'Passeio na Rocinha', texto: 'Conheço os becos, as histórias e as pessoas da comunidade.' },
    { titulo: 'Passeio no Cristo Redentor', texto: 'Roteiros de algumas horas, com tempo para fotos e perguntas.' },
    { titulo: 'Passeio em outros pontos turísticos', texto: 'Atenção próxima, no ritmo que você preferir.' },
  ],

  /*
   * Passeios exibidos em cards. Cada item abre um detalhe com trajeto, inclusões e fotos.
   * preco: texto livre (ex.: 'R$ 150,00 por pessoa'). Enquanto estiver como 'Consulte valores', o site não mostra número.
   * foto: capa do card (ex.: '/fotos/servicos/vidigal.jpeg'). Null = bloco de cor no lugar da foto.
   * fotos: galeria do detalhe. Cada item: { src, alt } (alt opcional; sem alt, usa o título do passeio).
   *         Lista vazia = o detalhe mostra 'Fotos em breve'.
   * horarios, pontoEncontro e naoInclui são opcionais: o detalhe só mostra quando preenchidos.
   * Os trajetos são rascunhos: revise antes de publicar.
   */
  servicos: [
    {
      id: 'trilha-vidigal',
      categoria: 'Trilha',
      titulo: 'Trilha do Vidigal',
      selo: 'Aventura',
      duracao: '3 a 4 horas',
      dificuldade: 'Moderada',
      preco: 'Consulte valores',
      descricao: 'Começamos na entrada da comunidade, fazemos o check-in e subimos de moto até o topo da Rocinha.',
      horarios: 'Às 9h ou 10h, ou às 14h. Outro horário pode ser combinado, com possível variação no preço.',
      pontoEncontro: 'Metrô São Conrado – Saída A (local totalmente seguro)',
      trajeto: [
        'Check-in na entrada da comunidade e subida de moto até o topo da Rocinha.',
        'Mirante do Laboriaux',
        'Capoeira',
        'Laje Bar',
        'Centro de Artes Wark',
        'Quadra de futsal',
        'Primeira escola da Rocinha',
        'Famosa "Curva em S"',
      ],
      inclui: ['Transporte dentro da Favela', 'Entrada', 'Acesso à laje para fotos e vídeos', 'Guia local especializado'],
      naoInclui: ['Comidas e bebidas', 'Gastos pessoais'],
      recomendacoes: ['Tênis fechado', 'Água', 'Protetor solar'],
      foto: null,
      fotos: [],
    },
    {
      id: 'cristo-redentor',
      categoria: 'Passeio',
      titulo: 'Cristo Redentor',
      selo: 'Clássico',
      duracao: 'aprox. 4 horas',
      dificuldade: 'Fácil',
      preco: 'Consulte valores',
      descricao: 'Visita ao Cristo Redentor, no alto do Corcovado, com a vista panorâmica da cidade.',
      trajeto: [
        'Busca no hotel ou no ponto de encontro combinado.',
        'Subida até o Parque Nacional da Tijuca.',
        'Acesso ao Cristo Redentor, com tempo para fotos no alto.',
        'Retorno ao ponto de encontro.',
      ],
      inclui: ['Guia local', 'Tempo para fotos no alto'],
      recomendacoes: ['Roupa leve', 'Protetor solar', 'Documento com foto'],
      foto: null,
      fotos: [],
    },
    {
      id: 'viagem-de-barco',
      categoria: 'Barco',
      titulo: 'Viagem de barco',
      selo: 'Pelo mar',
      duracao: 'aprox. 3 horas',
      dificuldade: 'Fácil',
      preco: 'Consulte valores',
      descricao: 'Passeio pela Baía de Guanabara, com a cidade vista do mar.',
      trajeto: [
        'Embarque na marina combinada.',
        'Navegação pela baía, com vista do Pão de Açúcar e do Cristo Redentor.',
        'Parada para banho, se o tempo e o mar permitirem.',
        'Desembarque no ponto de partida.',
      ],
      inclui: ['Guia local', 'Embarque e desembarque'],
      recomendacoes: ['Protetor solar', 'Roupa de banho', 'Boné ou chapéu'],
      foto: null,
      fotos: [],
    },
    {
      id: 'trilha-tijuca',
      categoria: 'Trilha',
      titulo: 'Floresta da Tijuca',
      selo: 'Natureza',
      duracao: 'aprox. 3 horas',
      dificuldade: 'Moderada',
      preco: 'Consulte valores',
      descricao: 'Trilha pela Floresta da Tijuca, uma das maiores florestas urbanas do mundo, com cachoeira e mirante.',
      trajeto: [
        'Encontro na entrada do Parque Nacional da Tijuca.',
        'Caminhada até a Cascatinha Taunay, trecho mais leve.',
        'Subida até o trecho escolhido pelo grupo.',
        'Retorno pelo mesmo caminho.',
      ],
      inclui: ['Guia local durante todo o percurso'],
      recomendacoes: ['Tênis fechado', 'Água', 'Roupa leve'],
      foto: null,
      fotos: [],
    },
    {
      id: 'pao-de-acucar',
      categoria: 'Passeio',
      titulo: 'Pão de Açúcar',
      selo: 'Vista 360°',
      duracao: 'aprox. 3 horas',
      dificuldade: 'Fácil',
      preco: 'Consulte valores',
      descricao: 'Bondinho até o Morro da Urca e o Pão de Açúcar, com vista da baía e da Zona Sul.',
      trajeto: [
        'Encontro no ponto combinado.',
        'Subida ao Morro da Urca de bondinho.',
        'Chegada ao Pão de Açúcar, com tempo para fotos.',
        'Retorno ao ponto de encontro.',
      ],
      inclui: ['Guia local', 'Tempo para fotos no mirante'],
      recomendacoes: ['Roupa leve', 'Protetor solar'],
      foto: null,
      fotos: [],
    },
  ],

  /*
   * Fotos da galeria. Coloque o arquivo em public/fotos/ (ex.: public/fotos/mirante.webp)
   * e adicione um item aqui. Use WebP com cerca de 1600 px de largura para ficar leve.
   *
   * { src: '/fotos/mirante.webp', titulo: 'Vista do alto', lugar: 'Mirante', legenda: 'Entardecer com vista para a cidade.' },
   */
  galeria: [
    { src: '/fotos/dolar2.jpeg', titulo: 'Escadaria colorida', lugar: 'Rio de Janeiro', legenda: 'Um dos cantos que fazem parte dos roteiros.' },
    { src: '/fotos/dolar3.jpeg', titulo: 'Vista do alto', lugar: 'Rio de Janeiro', legenda: 'A comunidade vista de cima, com o mar ao fundo.' },
  ],

  /*
   * Pontos do mapa. lat/lng em graus decimais (ex.: -22.9519, -43.2105; pegue no Google Maps com botão direito).
   * Itens sem lat/lng não aparecem no mapa. Tipo: texto curto exibido no marcador.
   */
  mapa: {
    centro: { lat: -22.9885, lng: -43.2482 },
    zoom: 12,
  },

  pontos: [
    { nome: 'Metrô São Conrado (Saída A)', tipo: 'Encontro', descricao: 'Ponto de encontro dos passeios da Rocinha.', lat: -22.9935, lng: -43.2537 },
    { nome: 'Rocinha', tipo: 'Comunidade', descricao: 'Comunidade entre São Conrado e a Gávea, com vista para o mar.', lat: -22.9885, lng: -43.2482 },
    { nome: 'Vidigal', tipo: 'Trilha', descricao: 'Subida pela trilha do Vidigal, com vista para a Rocinha e o mar.', lat: -22.9952, lng: -43.2409 },
    { nome: 'Cascatinha Taunay', tipo: 'Natureza', descricao: 'Cachoeira na Floresta da Tijuca.', lat: -22.9585, lng: -43.2775 },
    { nome: 'Cristo Redentor', tipo: 'Clássico', descricao: 'Vista panorâmica do alto do Corcovado.', lat: -22.9519, lng: -43.2105 },
    { nome: 'Pão de Açúcar', tipo: 'Vista 360°', descricao: 'Bondinho até o Morro da Urca e o Pão de Açúcar.', lat: -22.9495, lng: -43.1562 },
  ],

  /*
   * Comentários exibidos no site. Os itens abaixo são EXEMPLOS: troque por depoimentos reais.
   * nota: de 1 a 5. data: formato AAAA-MM-DD (opcional).
   */
  comentarios: [
    { autor: 'Mariana', nota: 5, mensagem: 'Passeio incrível. Conheci a comunidade de um jeito que nunca imaginei.', data: '2026-01-11' },
    { autor: 'Lucas', nota: 5, mensagem: 'Guia atencioso e cheio de histórias. Com certeza volto para outro roteiro.', data: '2026-01-10' },
  ],

  whatsapp: {
    // Formato internacional, só dígitos: 55 (Brasil) + DDD + número.
    numero: '5521900000000',
    mensagem: 'Olá! Vi seu site e gostaria de saber mais sobre os passeios pela Rocinha.',
    rotulo: 'Chamar no WhatsApp',
  },

  redes: [
    { nome: 'Instagram', usuario: '@seu.perfil', url: 'https://instagram.com/seu.perfil' },
    { nome: 'TikTok', usuario: '@seu.perfil', url: 'https://tiktok.com/@seu.perfil' },
    { nome: 'YouTube', usuario: 'Seu canal', url: 'https://youtube.com/@seu.canal' },
  ],
}
