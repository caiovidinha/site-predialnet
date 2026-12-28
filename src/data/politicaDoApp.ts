// Política de privacidade do app Minha Predialnet. O MESMO texto está no app, em
// src/domain/politicaDePrivacidade.ts. O endereço desta página é o informado nas
// lojas (App Store e Google Play): não mude nem apague. Mudou aqui, mude lá.
export const EMAIL_PRIVACIDADE = "contato@predialnet.com.br";
export const POLITICA_ATUALIZADA_EM = "27/12/2026";

interface Secao {
  titulo?: string;
  texto?: string[];
  itens?: string[];
}

export const POLITICA_DE_PRIVACIDADE: Secao[] = [
  {
    texto: [
      "Esta política vale para o aplicativo Minha Predialnet. Ela explica quais informações o aplicativo usa, para que servem, por quanto tempo ficam guardadas e quais são os seus direitos.",
    ],
  },
  {
    titulo: "Informações que usamos",
    itens: [
      "Cadastro: nome, CPF, e-mail, telefone, endereço e número de cliente, que já fazem parte do seu contrato.",
      "Contrato e faturas: planos, valores, vencimentos, pagamentos e situação da conexão.",
      "Aparelho: modelo, fabricante, sistema operacional, versão do aplicativo e um código que identifica a instalação.",
      "Notificações: o código que permite enviar avisos ao seu aparelho, se você autorizar.",
      "Teste de velocidade: os resultados dos testes que você faz, com data e aparelho.",
      "Uso do aplicativo: telas abertas, botões tocados, respostas dos nossos sistemas e erros, com data e hora, ligados à sua conta.",
    ],
  },
  {
    titulo: "Como funciona o registro de uso",
    texto: [
      "O registro de uso existe para o suporte entender um problema sem você precisar explicar cada passo, e para a gente corrigir erros.",
      "Ele não grava a sua tela nem o que você digita. Senhas nunca são registradas. Antes do envio, o aplicativo remove dos registros valores, CPF, e-mail, telefone e códigos.",
      "Só a nossa equipe tem acesso, e os registros são apagados depois de 30 dias.",
    ],
  },
  {
    titulo: "O que não coletamos",
    itens: [
      "Localização, contatos, fotos, câmera e microfone.",
      "Rosto ou digital: quando você entra com a biometria, quem confere é o próprio aparelho. A gente só recebe a resposta de que deu certo.",
      "Dados para anúncios: o aplicativo não acompanha você em outros aplicativos ou sites.",
    ],
  },
  {
    titulo: "Para que usamos",
    itens: [
      "Mostrar seu contrato, suas faturas e a situação da sua conexão.",
      "Prestar suporte e responder às suas solicitações.",
      "Enviar avisos sobre fatura, serviço, ofertas e atualizações.",
      "Corrigir erros, proteger a sua conta e melhorar o aplicativo.",
    ],
  },
  {
    titulo: "Com quem compartilhamos",
    texto: ["A gente não vende suas informações. Elas só são compartilhadas quando necessário:"],
    itens: [
      "Com fornecedores que ajudam a operar o aplicativo, como os serviços da Apple, do Google e da Expo, que entregam as notificações.",
      "Para cumprir a lei ou uma ordem de autoridade.",
      "Para proteger nossos direitos, quando necessário.",
    ],
  },
  {
    titulo: "Segurança",
    texto: [
      "As informações trafegam com criptografia e o acesso da sua conta fica guardado na área segura do aparelho. Adotamos medidas para evitar acesso não autorizado, alteração ou perda, mas nenhum sistema é totalmente imune a falhas.",
    ],
  },
  {
    titulo: "Por quanto tempo guardamos",
    texto: [
      "Os registros de uso e de erros são apagados depois de 30 dias. As demais informações ficam guardadas enquanto forem necessárias para as finalidades desta política ou pelo prazo que a lei exigir.",
    ],
  },
  {
    titulo: "Seus direitos",
    texto: [
      `Você pode pedir para acessar, corrigir ou excluir suas informações pelo e-mail ${EMAIL_PRIVACIDADE}. Algumas informações do contrato podem precisar ser mantidas por obrigação legal.`,
      "As notificações podem ser desligadas a qualquer momento nos ajustes do aparelho.",
    ],
  },
  {
    titulo: "Excluir a sua conta",
    texto: [
      `No aplicativo, abra Opções, Opções da conta e toque em Excluir minha conta. A senha confirma o pedido e a exclusão acontece na hora. Sem acesso ao aplicativo, peça pelo e-mail ${EMAIL_PRIVACIDADE}, informando o seu CPF.`,
      "São apagados o acesso, o celular de contato, as notificações, os aparelhos e o registro de uso. O contrato, as faturas e os chamados de atendimento não fazem parte da conta do aplicativo e são mantidos pelo prazo que a lei exige.",
    ],
  },
  {
    titulo: "LGPD",
    texto: [
      "Tratamos os dados pessoais de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018): para cumprir o contrato com você, para cumprir obrigações legais, com o seu consentimento, como nas notificações, e pelo interesse legítimo de prestar suporte, corrigir erros e manter o aplicativo seguro.",
    ],
  },
  {
    titulo: "Mudanças nesta política",
    texto: ["Esta política pode ser atualizada. A versão mais recente fica sempre no aplicativo e no nosso site."],
  },
  {
    titulo: "Contato",
    texto: [`Dúvidas sobre privacidade? Escreva para ${EMAIL_PRIVACIDADE}.`],
  },
];
