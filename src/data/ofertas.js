/* PLANO x OFERTA (a partir de 15/12/2026)

   Cada velocidade tem duas formas de contratar, cada uma com etiqueta e
   regulamento próprios na Anatel:
   - Plano: só internet, sem Wi-Fi (assineja com &services=false);
   - Oferta: internet + Wi-Fi da Predialnet + livros digitais Skeelo.
   O cliente escolhe entre as duas na janela que abre no "Assinar"
   (OfertaModal.jsx).

   Os PDFs ficam no FTP da Predialnet, em web/download/ (servidos em
   predialnet.com.br/download/), no padrão dos anteriores:
   <início>_a_<fim>_Regulamento_<nome>.pdf e <início>_a_<fim>_Etiqueta-padrao_<nome>.pdf.
   Na Anatel existem também as versões "Connect Fibra" / "Plano Fibra", com o
   mesmo conteúdo; o site linka as "Connect" / "Plano". Prazo de
   comercialização: 15/12/2026 a 31/01/2027. Este arquivo é igual no site e na LP. */

const DOWNLOAD = 'https://www.predialnet.com.br/download/';
const PRAZO = '2026.12.15_a_2027.01.31';

const docs = (nome) => ({
  regulamento: `${DOWNLOAD}${PRAZO}_Regulamento_${nome}.pdf`,
  etiqueta: `${DOWNLOAD}${PRAZO}_Etiqueta-padrao_${nome}.pdf`,
});

export const OFERTAS = {
  '700mega': {
    titulo: '700 Mega',
    velocidade: 'Até 700 Mega de download e 350 Mega de upload',
    plano: {
      nome: 'Plano 700 Sem Wi-Fi',
      codigo: 'PNT2027000275',
      preco: '99,90',
      itens: ['Internet de até 700 Mega', 'Sem roteador Wi-Fi'],
      ...docs('Plano_700_Sem_Wi-Fi'),
    },
    oferta: {
      nome: 'Oferta Connect 700 + Wi-Fi',
      codigo: 'PNT2027000269',
      preco: '99,90',
      itens: ['Internet de até 700 Mega', 'Super Wi-Fi Gigabit incluso', 'E-book Skeelo Premium', 'Audiobook Skeelo Premium'],
      ...docs('Oferta_Connect_700_Wi-Fi'),
    },
  },
  '800mega': {
    titulo: '800 Mega',
    velocidade: 'Até 800 Mega de download e 400 Mega de upload',
    plano: {
      nome: 'Plano 800 Sem Wi-Fi',
      codigo: 'PNT2027000276',
      preco: '124,90',
      itens: ['Internet de até 800 Mega', 'Sem roteador Wi-Fi'],
      ...docs('Plano_800_Sem_Wi-Fi'),
    },
    oferta: {
      nome: 'Oferta Connect 800 + Wi-Fi',
      codigo: 'PNT2027000271',
      preco: '124,90',
      itens: ['Internet de até 800 Mega', 'Wi-Fi 6 incluso', 'E-book Skeelo Premium', 'Audiobook Skeelo Premium', 'Minibook Skeelo'],
      ...docs('Oferta_Connect_800_Wi-Fi'),
    },
  },
  '1giga': {
    titulo: '1 Giga',
    velocidade: 'Até 1 Giga de download e 500 Mega de upload',
    plano: {
      nome: 'Plano 1Gb Sem Wi-Fi',
      codigo: 'PNT2027000277',
      preco: '139,90',
      itens: ['Internet de até 1 Giga', 'Sem roteador Wi-Fi'],
      ...docs('Plano_1Gb_Sem_Wi-Fi'),
    },
    oferta: {
      nome: 'Oferta Connect 1Gb + Wi-Fi',
      codigo: 'PNT2027000273',
      preco: '139,90',
      itens: ['Internet de até 1 Giga', 'Wi-Fi 6 incluso', 'E-book Skeelo Premium', 'Audiobook Skeelo Premium', 'Comeeks Skeelo'],
      ...docs('Oferta_Connect_1Gb_Wi-Fi'),
    },
  },
};

// Livros digitais da oferta, para o resumo no card
export const SKEELO = {
  '700mega': 'E-book e audiobook Skeelo',
  '800mega': 'E-book, audiobook e minibook Skeelo',
  '1giga': 'E-book, audiobook e Comeeks Skeelo',
};

export const AVISO_LEGAL =
  'Condições para contratação por pessoa física, sem franquia de consumo. Instalação sujeita a viabilidade técnica. ' +
  'Válido para locais com fibra óptica em casa (FTTH) ou rede mista (FTTB), exceto Região do Porto Maravilha. ' +
  'Sem taxa de adesão em prédios que já têm o Sistema Predialnet; em condomínios de casas, taxa de adesão de R$ 350,00. ' +
  'Consulte o Regulamento.';

export const assinejaLink = (id, comOferta) =>
  `https://www.predialnet.com.br/assineja?plano=${id}${comOferta ? '' : '&services=false'}`;

/* Livros Skeelo da oferta, para a caixa do card. O que o 800 e o 1 Giga têm
   a mais que o 700 (minibook / Comeeks) vem em destaque. */
const SKEELO_BASE = ['E-book Skeelo Premium', 'Audiobook Skeelo Premium'];
export const skeeloItens = (id) =>
  (OFERTAS[id]?.oferta.itens || [])
    .filter((t) => t.includes('Skeelo'))
    .map((texto) => ({ texto, destaque: !SKEELO_BASE.includes(texto) }));
