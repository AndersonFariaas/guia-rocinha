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
