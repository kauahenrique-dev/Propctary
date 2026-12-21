/*
 * ProspectFlow — Banco de Templates Rotativos (Anti-Bloqueio)
 * ---------------------------------------------------------------------------
 * 4 nichos x 8 variações curtas (3 a 4 linhas cada) = 32 templates.
 * Variáveis substituídas pelo ProspectFlow: {nome}, {cidade} e {link}.
 * Estilos: curta | dor | portfolio
 *   - curta:     3 a 4 linhas, direto ao ponto
 *   - dor:       problema real do negócio + solução + chamada
 *   - portfolio: portfólio local, modelo pronto e entrega em 48h
 */
(function (global) {
  'use strict';

  var ESTILOS = {
    curta: 'Curta e Direta',
    dor: 'Focada em Dor',
    portfolio: 'Portfólio Local (48h)'
  };

  var NICHOS = {
    'barbearia': {
      nome: 'Barbearia',
      linkPadrao: 'https://barbearia-eta-two.vercel.app/',
      templates: [
        {
          id: 'barbearia-01',
          estilo: 'curta',
          titulo: 'Agenda no WhatsApp',
          texto: `Fala, pessoal da {nome}!
Sou dev aqui de {cidade} e montei um modelo de site para barbearia com agendamento que cai direto no WhatsApp de vocês.
Olha como ficou: {link}
Faz sentido para a rotina da barbearia?`
        },
        {
          id: 'barbearia-02',
          estilo: 'curta',
          titulo: 'Tabela de cortes + agenda online',
          texto: `Opa, tudo certo aí na {nome}?
Fiz um site modelo para barbearias de {cidade} com tabela de cortes e agenda online no WhatsApp.
Dá uma olhada: {link}`
        },
        {
          id: 'barbearia-03',
          estilo: 'curta',
          titulo: 'Cliente fecha horário sozinho',
          texto: `Boa tarde, equipe da {nome}!
Criei um modelo de site para barbearia em {cidade} com horários e serviços que o cliente já fecha pelo WhatsApp.
Link do modelo: {link}`
        },
        {
          id: 'barbearia-04',
          estilo: 'dor',
          titulo: 'Perder cliente na hora do corte',
          texto: `Fala, pessoal da {nome}!
Sabe aquele cliente que some porque chamou na hora do corte e ninguém atendeu? Com uma agenda automática no WhatsApp ele mesmo marca o horário.
Montei um modelo para barbearias de {cidade}: {link}
Quer que eu te mostre como funciona?`
        },
        {
          id: 'barbearia-05',
          estilo: 'dor',
          titulo: 'Cliente indo para o concorrente',
          texto: `Opa, tudo bem na {nome}?
Perder cliente para a barbearia da esquina por causa de horário é ruim demais. Um site próprio em {cidade} com agendamento no WhatsApp segura essa clientela.
Veja o modelo: {link}
Posso adaptar com os cortes e preços de vocês.`
        },
        {
          id: 'barbearia-06',
          estilo: 'dor',
          titulo: 'Agenda no caderno ou na DM',
          texto: `Fala, equipe da {nome}!
Se a agenda de vocês ainda é só no caderninho ou na DM, o cliente de {cidade} desiste e vai no concorrente. Um site simples com agendamento automático resolve isso.
Olha o modelo que montei: {link}
Pagamento único, sem mensalidade.`
        },
        {
          id: 'barbearia-07',
          estilo: 'portfolio',
          titulo: 'Portfólio local + entrega em 48h',
          texto: `Boa tarde, pessoal da {nome}!
Sou desenvolvedor em {cidade} e estou montando portfólio local com sites para barbearias. Esse aqui já tem agendamento no WhatsApp e visual profissional:
{link}
Se curtirem, entrego a versão de vocês em até 48h.`
        },
        {
          id: 'barbearia-08',
          estilo: 'portfolio',
          titulo: 'Visual profissional no lugar do link na bio',
          texto: `Opa, tudo certo na {nome}?
Esse é um dos modelos do meu portfólio em {cidade}: site para barbearia com tabela de cortes, agenda no WhatsApp e visual mais profissional que link na bio.
Dá uma olhada: {link}
Consigo deixar com a cara da {nome} em 48h, com pagamento único.`
        }
      ]
    },

    'estetica-automotiva': {
      nome: 'Estética Automotiva',
      linkPadrao: 'https://kronos-opencode.vercel.app/',
      templates: [
        {
          id: 'estetica-automotiva-01',
          estilo: 'curta',
          titulo: 'Calculadora por porte do carro',
          texto: `Opa, tudo certo com a equipe da {nome}?
Sou dev em {cidade} e fiz um modelo de site para estética automotiva com calculadora de orçamento por porte (hatch, sedan e SUV).
Olha aqui: {link}
O cliente já chega no WhatsApp de vocês com o valor na mão.`
        },
        {
          id: 'estetica-automotiva-02',
          estilo: 'curta',
          titulo: 'Orçamento automático + planos mensais',
          texto: `Fala, pessoal da {nome}!
Criei um site modelo para estética automotiva em {cidade} com orçamento automático e planos mensais de manutenção.
Link: {link}
Pagamento único, sem mensalidade.`
        },
        {
          id: 'estetica-automotiva-03',
          estilo: 'curta',
          titulo: 'Agendamento direto no WhatsApp',
          texto: `Boa tarde, equipe da {nome}!
Modelo de site para estética automotiva em {cidade} com calculadora por porte do carro e agendamento direto no WhatsApp.
Dá uma olhada: {link}`
        },
        {
          id: 'estetica-automotiva-04',
          estilo: 'dor',
          titulo: 'Orçamento respondido um por um',
          texto: `Opa, tudo bem na {nome}?
Responder orçamento de lavagem e polimento um por um toma um tempo que vocês não têm. Com a calculadora por porte (hatch, sedan, SUV), o cliente de {cidade} já vê o valor e chama no WhatsApp.
Olha o modelo: {link}
Quer que eu adapte para os serviços de vocês?`
        },
        {
          id: 'estetica-automotiva-05',
          estilo: 'dor',
          titulo: 'Demora no orçamento perde cliente',
          texto: `Fala, equipe da {nome}!
Se o orçamento demora, o cliente de {cidade} fecha com o concorrente. Montei um site para estética automotiva com calculadora automática e planos mensais de manutenção.
Veja como ficou: {link}
Pagamento único, sem mensalidade.`
        },
        {
          id: 'estetica-automotiva-06',
          estilo: 'dor',
          titulo: 'Visual de estúdio premium',
          texto: `Boa tarde, pessoal da {nome}!
Estética automotiva boa em {cidade} muitas vezes perde cliente só pela demora no orçamento. Um site com calculadora por porte e planos mensais organiza a demanda e passa visual de estúdio premium.
Olha o modelo: {link}
Posso personalizar com as fotos dos trabalhos de vocês.`
        },
        {
          id: 'estetica-automotiva-07',
          estilo: 'portfolio',
          titulo: 'Portfólio local + entrega em 48h',
          texto: `Opa, tudo certo na {nome}?
Sou desenvolvedor em {cidade} e estou fechando portfólio local com sites para estética automotiva. Esse modelo tem calculadora de orçamento por porte, planos mensais e visual de estúdio premium:
{link}
Se gostarem, entrego a versão de vocês em 48h.`
        },
        {
          id: 'estetica-automotiva-08',
          estilo: 'portfolio',
          titulo: 'Modelo pronto para hatch, sedan e SUV',
          texto: `Fala, pessoal da {nome}!
Esse é um dos meus modelos de portfólio em {cidade}: site para estética automotiva com orçamento automático por hatch, sedan ou SUV e agendamento no WhatsApp.
Confere: {link}
Consigo adaptar com a identidade da {nome} em 48h, com pagamento único.`
        }
      ]
    },

    'hamburgueria-restaurante': {
      nome: 'Hamburgueria',
      linkPadrao: 'https://lanche-hamburgueria-ecru.vercel.app/',
      templates: [
        {
          id: 'hamburgueria-restaurante-01',
          estilo: 'curta',
          titulo: 'Cardápio digital com pedido no WhatsApp',
          texto: `Fala, pessoal da {nome}!
Sou dev em {cidade} e montei um modelo de cardápio digital para hamburgueria: o cliente escolhe os lanches e o pedido chega pronto no WhatsApp de vocês.
Olha aqui: {link}
Sem pagar taxa de aplicativo.`
        },
        {
          id: 'hamburgueria-restaurante-02',
          estilo: 'curta',
          titulo: 'Pedido organizado direto no WhatsApp',
          texto: `Opa, tudo certo com a equipe da {nome}?
Criei um cardápio digital próprio para hamburguerias de {cidade} que manda o pedido organizado direto no WhatsApp.
Link do modelo: {link}
Pagamento único, sem mensalidade.`
        },
        {
          id: 'hamburgueria-restaurante-03',
          estilo: 'curta',
          titulo: 'Entrega ou retirada sem aplicativo',
          texto: `Boa tarde, pessoal da {nome}!
Modelo de site para hamburgueria em {cidade} com cardápio próprio, entrega ou retirada e pedido pronto no WhatsApp.
Dá uma olhada: {link}`
        },
        {
          id: 'hamburgueria-restaurante-04',
          estilo: 'dor',
          titulo: 'Taxas altas de aplicativo comendo a margem',
          texto: `Fala, equipe da {nome}!
Cada pedido pelo aplicativo de entrega sai com uma taxa alta que come a margem de vocês. Com cardápio digital próprio em {cidade}, o pedido chega pronto no WhatsApp e a cozinha ganha agilidade.
Olha o modelo: {link}
Quer que eu adapte com os lanches da {nome}?`
        },
        {
          id: 'hamburgueria-restaurante-05',
          estilo: 'dor',
          titulo: 'Depender só de app de entrega é caro',
          texto: `Opa, tudo bem na {nome}?
Depender só de aplicativo de entrega é caro: as taxas sobem e o cliente nem fica com vocês. Montei um site de pedidos próprio para hamburguerias de {cidade}.
Veja como ficou: {link}
Pagamento único, sem mensalidade.`
        },
        {
          id: 'hamburgueria-restaurante-06',
          estilo: 'dor',
          titulo: 'Cozinha lenta e pedido bagunçado',
          texto: `Boa tarde, equipe da {nome}!
Pedido anotado no papel ou no WhatsApp bagunçado atrasa a cozinha e ainda derruba a margem com taxa de aplicativo. Um cardápio digital próprio deixa o pedido pronto e organizado.
Olha o modelo que fiz para {cidade}: {link}
Posso personalizar com a logo e os lanches de vocês.`
        },
        {
          id: 'hamburgueria-restaurante-07',
          estilo: 'portfolio',
          titulo: 'Portfólio local + entrega em 48h',
          texto: `Opa, tudo certo com o pessoal da {nome}?
Sou desenvolvedor em {cidade} e estou fechando portfólio local com sites para hamburguerias. Esse modelo tem cardápio digital, pedido pronto no WhatsApp e zero taxa de aplicativo:
{link}
Se curtirem, entrego a versão de vocês em 48h.`
        },
        {
          id: 'hamburgueria-restaurante-08',
          estilo: 'portfolio',
          titulo: 'Cardápio próprio com a cara da casa',
          texto: `Fala, equipe da {nome}!
Esse é um dos modelos do meu portfólio em {cidade}: cardápio digital para hamburgueria com pedido direto no WhatsApp, entrega ou retirada e cozinha mais ágil.
Confere: {link}
Consigo adaptar com a identidade da {nome} em 48h, com pagamento único.`
        }
      ]
    },

    'geral-outros': {
      nome: 'Geral / Outros',
      linkPadrao: 'https://kauahenriquedev.vercel.app/',
      templates: [
        {
          id: 'geral-outros-01',
          estilo: 'curta',
          titulo: 'Site rápido com contato no WhatsApp',
          texto: `Fala, pessoal da {nome}!
Sou dev em {cidade} e faço sites rápidos para negócios locais, com contato direto no WhatsApp.
Olha um exemplo do meu trabalho: {link}
Pagamento único, sem mensalidade.`
        },
        {
          id: 'geral-outros-02',
          estilo: 'curta',
          titulo: 'Modelo para quem ainda não tem site',
          texto: `Opa, tudo certo com a equipe da {nome}?
Criei um modelo de site profissional para negócios de {cidade} que ainda não têm presença própria na internet.
Dá uma olhada: {link}
Posso adaptar para a {nome} sem compromisso.`
        },
        {
          id: 'geral-outros-03',
          estilo: 'curta',
          titulo: 'Modelo versátil para negócio local',
          texto: `Boa tarde, equipe da {nome}!
Sou desenvolvedor aqui em {cidade} e montei um site modelo que funciona bem para qualquer negócio local.
Link: {link}
O que acharam?`
        },
        {
          id: 'geral-outros-04',
          estilo: 'dor',
          titulo: 'Cliente pesquisa no Google e não encontra',
          texto: `Fala, pessoal da {nome}!
Quando o cliente de {cidade} pesquisa no Google e não encontra um site de vocês, ele acaba chamando o concorrente. Um site próprio passa confiança e leva o contato direto para o WhatsApp da {nome}.
Olha esse modelo: {link}
Quer que eu monte uma prévia?`
        },
        {
          id: 'geral-outros-05',
          estilo: 'dor',
          titulo: 'Depender só de rede social',
          texto: `Opa, tudo bem na {nome}?
Depender só de rede social na hora de fechar cliente deixa dúvida. Um site simples e rápido em {cidade} resolve isso e ainda economiza mensalidade de plataforma.
Veja o modelo: {link}
Pagamento único, entrega em até 48h.`
        },
        {
          id: 'geral-outros-06',
          estilo: 'dor',
          titulo: 'Não aparecer no Google',
          texto: `Boa tarde, equipe da {nome}!
Negócio local de {cidade} que não aparece no Google perde cliente todo dia para quem aparece. Montei um modelo de site rápido, com botão direto para o WhatsApp de vocês.
Olha aqui: {link}
Posso personalizar com a identidade da {nome}.`
        },
        {
          id: 'geral-outros-07',
          estilo: 'portfolio',
          titulo: 'Portfólio local + entrega em 48h',
          texto: `Fala, pessoal da {nome}!
Sou desenvolvedor em {cidade} e estou montando portfólio local com sites para negócios da região. Esse modelo aqui funciona para vários ramos:
{link}
Se curtirem, entrego a versão de vocês em até 48h, com pagamento único.`
        },
        {
          id: 'geral-outros-08',
          estilo: 'portfolio',
          titulo: 'Site completo com localização e WhatsApp',
          texto: `Opa, tudo certo na {nome}?
Esse é um dos meus modelos de portfólio em {cidade}: site profissional com apresentação do negócio, localização e contato direto no WhatsApp.
Confere: {link}
Consigo deixar com a cara da {nome} em 48h, sem mensalidade.`
        }
      ]
    }
  };

  global.PROSPECTFLOW_TEMPLATES = {
    versao: 1,
    estilos: ESTILOS,
    nichos: NICHOS
  };
})(typeof window !== 'undefined' ? window : globalThis);
