/*
 * ProspectFlow — Templates de Abordagem em 3 Toques
 * 5 nichos x 3 toques x 4 variações = 60 templates.
 *
 * Variáveis por toque:
 *   toque1: {nome}, {cidade}, {gancho}
 *   toque2: {nome}, {cidade}, {gancho}, {link}
 *   toque3: {nome}, {cidade}
 */
(function (global) {
  'use strict';

  var NICHOS = {
    barbearia: {
      nome: 'Barbearia',
      toque1: [
        {
          id: 'barbearia_t1_01',
          texto: `Fala, vi a {nome} em {cidade} e dei uma olhada no Instagram de vocês.
Reparei numa coisa: {gancho}
A agenda fica toda no direct, então cada horário depende de alguém responder antes do cliente desistir.
Vocês preferem continuar assim ou já pensaram em deixar o cliente marcar sozinho?`
        },
        {
          id: 'barbearia_t1_02',
          texto: `Oi, encontrei a {nome} em {cidade} e olhei como vocês organizam os horários.
O ponto que notei foi este: {gancho}
Muita gente quer cortar cabelo ou fazer a barba, mas não acha um lugar claro para ver os horários livres.
Como o cliente de vocês faz hoje para descobrir se tem vaga?`
        },
        {
          id: 'barbearia_t1_03',
          texto: `Boa tarde, passei pelo perfil da {nome} em {cidade}.
Uma coisa me chamou atenção: {gancho}
O visual de vocês está bem cuidado, mas quem quer agendar não encontra um botão claro para chamar no WhatsApp.
Isso é uma escolha de vocês ou só falta alguém para ajustar essa parte?`
        },
        {
          id: 'barbearia_t1_04',
          texto: `Oi, vi a {nome} em {cidade} e olhei as fotos dos cortes de vocês.
Anotei o seguinte: {gancho}
O cliente chama no direct, espera resposta e às vezes marca com outra barbearia enquanto isso.
Vocês sentem que perdem horário assim ou o movimento pelo direct dá conta?`
        }
      ],
      toque2: [
        {
          id: 'barbearia_t2_01',
          texto: `Oi, {nome}, só passando para retomar.
O que reparei em {cidade} foi isto: {gancho}
Deixei um exemplo de 1 minuto mostrando o cliente marcando horário sozinho: {link}
Olha com calma e me diz se vale a pena eu adaptar para vocês.`
        },
        {
          id: 'barbearia_t2_02',
          texto: `Olá, deixo aqui o exemplo que comentei com a {nome}.
Recapitulando: {gancho}
Aqui está um exemplo de 1 minuto de como a agenda com botão no Instagram funcionaria em {cidade}: {link}
Se não for prioridade, é só me dizer que eu não volto a insistir.`
        },
        {
          id: 'barbearia_t2_03',
          texto: `Oi, {nome}, só um retorno rápido.
Retomando em uma frase: {gancho}
Aqui está um exemplo de 1 minuto de como os horários ficariam organizados em {cidade}: {link}
Vale a pena eu adaptar essa ideia para vocês ou prefere que eu encerre?`
        },
        {
          id: 'barbearia_t2_04',
          texto: `Boa tarde, {nome}, passando para deixar o exemplo.
O que vi em {cidade} foi simples: {gancho}
Deixei um exemplo de 1 minuto de como um botão de agendamento tiraria essa carga do direct: {link}
Se fizer sentido, seguimos; se não, fico tranquilo e não insisto.`
        }
      ],
      toque3: [
        {
          id: 'barbearia_t3_01',
          texto: `Oi, esta é minha última mensagem para a {nome}.
Se quiser ver como a agenda ficaria, responde “manda” que eu envio.
Se não for o momento aí em {cidade}, sem problema e não insisto mais.`
        },
        {
          id: 'barbearia_t3_02',
          texto: `Olá, encerro por aqui minha conversa com a {nome}.
Se quiser receber o exemplo, é só responder “manda”.
Se preferir deixar para depois em {cidade}, tudo certo e não volto a escrever.`
        },
        {
          id: 'barbearia_t3_03',
          texto: `Oi, esta é a última mensagem que envio para a {nome}.
Se fizer sentido ver a agenda e o botão de horário, responde “manda” que eu envio.
Se não for prioridade em {cidade}, fico tranquilo e encerro.`
        },
        {
          id: 'barbearia_t3_04',
          texto: `Bom dia, não quero ocupar mais seu tempo na {nome}.
Se quiser que eu envie o exemplo, responde só “manda”.
Se não for o momento em {cidade}, fica tranquilo que não volto a insistir.`
        }
      ]
    },
    'estetica-automotiva': {
      nome: 'Estética Automotiva',
      toque1: [
        {
          id: 'estetica_t1_01',
          texto: `Oi, encontrei a {nome} em {cidade} e vi os trabalhos de vocês no Instagram.
O detalhe que notei foi este: {gancho}
Quando o orçamento só sai pelo direct, cada interessado precisa esperar alguém responder para saber o valor.
Isso costuma travar algum serviço ou o volume pelo direct dá conta?`
        },
        {
          id: 'estetica_t1_02',
          texto: `Boa tarde, encontrei a {nome} em {cidade}; os antes e depois de vocês chamam atenção.
Uma coisa que notei: {gancho}
Mesmo com fotos boas, quem vê o resultado não encontra um caminho direto para pedir orçamento no WhatsApp.
Vocês deixam esse contato só na bio ou existe algum outro lugar que eu não encontrei?`
        },
        {
          id: 'estetica_t1_03',
          texto: `Oi, achei a {nome} em {cidade} enquanto procurava estéticas automotivas da região.
Reparei no seguinte: {gancho}
Responder cada orçamento no direct toma tempo e ainda deixa o cliente sem saber o valor enquanto espera.
Vocês já têm uma tabela pronta ou cada carro exige uma resposta diferente?`
        },
        {
          id: 'estetica_t1_04',
          texto: `Fala, encontrei a {nome} em {cidade} e fiquei olhando os resultados que vocês postam.
O ponto que me chamou atenção foi este: {gancho}
Quem se impressiona com o antes e depois não consegue avançar para um orçamento sem mandar mensagem e esperar.
Como vocês fazem hoje para transformar essa curiosidade em conversa?`
        }
      ],
      toque2: [
        {
          id: 'estetica_t2_01',
          texto: `Oi, só retomando o que falei com a {nome}.
O ponto era este: {gancho}
Deixei um exemplo de 1 minuto que mostra o orçamento funcionando em {cidade}: {link}
Se gostar, eu adapto para os serviços de vocês; se não, encerro por aqui.`
        },
        {
          id: 'estetica_t2_02',
          texto: `Oi, {nome}, rapidinho.
Retomando em uma frase o que vi em {cidade}: {gancho}
Olha um exemplo de 1 minuto de como o cliente veria os serviços e chamaria no WhatsApp: {link}
Me diz se faz sentido continuar essa conversa.`
        },
        {
          id: 'estetica_t2_03',
          texto: `Olá, passando para deixar o exemplo que prometi para a {nome}.
Só para lembrar o que notei em {cidade}: {gancho}
Separei um exemplo de 1 minuto de como o orçamento pode ficar mais simples para o cliente: {link}
Se não for útil agora, fico tranquilo e não insisto.`
        },
        {
          id: 'estetica_t2_04',
          texto: `Oi, {nome}, só um retorno curto.
O que me chamou atenção em {cidade} foi isto: {gancho}
Separei um exemplo de 1 minuto com o orçamento e o agendamento funcionando na prática: {link}
Vale a pena eu te mostrar como ficaria com os serviços de vocês?`
        }
      ],
      toque3: [
        {
          id: 'estetica_t3_01',
          texto: `Oi, minha parte termina aqui com a {nome}.
Se quiser ver o exemplo de orçamento e agendamento, responde “manda” que eu envio.
Se não for prioridade aí em {cidade}, sem problema e não insisto mais.`
        },
        {
          id: 'estetica_t3_02',
          texto: `Olá, deixo você seguir a rotina em {cidade} e encerro por aqui.
Se quiser ver o exemplo que preparei para a {nome}, responde “manda”.
Se não for prioridade agora, sem problema e não volto a escrever.`
        },
        {
          id: 'estetica_t3_03',
          texto: `Oi, esta é a última vez que escrevo.
Se fizer sentido ver como o cliente pediria orçamento, responde “manda” que eu envio.
Se não for o momento para a {nome} em {cidade}, fico tranquilo e não insisto mais.`
        },
        {
          id: 'estetica_t3_04',
          texto: `Boa tarde, encerro por aqui e deixo a {nome} seguir o dia em {cidade}.
Se quiser ver o exemplo depois, responde só “manda”.
Se não for prioridade, fica tranquilo que não volto a insistir.`
        }
      ]
    },
    hamburgueria: {
      nome: 'Hamburgueria',
      toque1: [
        {
          id: 'hamburgueria_t1_01',
          texto: `Oi, encontrei a {nome} em {cidade} e fiquei com fome só de ver as fotos.
Uma coisa que notei: {gancho}
Quando o cardápio está em foto no feed, o cliente precisa ampliar, procurar preço e às vezes desiste antes de pedir.
Vocês já pensaram em ter o cardápio atualizado em um lugar só?`
        },
        {
          id: 'hamburgueria_t1_02',
          texto: `Fala, vi a {nome} em {cidade} e olhei como vocês recebem os pedidos.
O detalhe que anotei foi este: {gancho}
Mensagem de pedido no meio de conversa se mistura com dúvida de cliente e fica difícil conferir item, endereço e troco.
Vocês conseguem dar conta no WhatsApp ou já aconteceu de algum pedido passar batido?`
        },
        {
          id: 'hamburgueria_t1_03',
          texto: `Boa tarde, encontrei a {nome} em {cidade} e vi que o delivery de vocês está no iFood.
Reparei nisto: {gancho}
A vitrine do aplicativo é boa, mas cada pedido sai com taxa e o cliente muitas vezes nem sabe que existe um canal direto com vocês.
Vocês já têm algum canal próprio ou o iFood acabou virando a única porta?`
        },
        {
          id: 'hamburgueria_t1_04',
          texto: `Oi, vi a {nome} em {cidade} e fiquei olhando o cardápio que vocês postam.
Um detalhe me chamou atenção: {gancho}
Com foto no feed e pedido no meio do WhatsApp, é fácil o cliente se confundir com preço, adicional e taxa de entrega.
Como está sendo para vocês manter isso organizado hoje?`
        }
      ],
      toque2: [
        {
          id: 'hamburgueria_t2_01',
          texto: `Oi, só retomando o contato com a {nome}.
O ponto era este: {gancho}
Montei um exemplo de 1 minuto de cardápio digital com pedido que chega pronto no WhatsApp em {cidade}: {link}
Se fizer sentido, adapto com os lanches de vocês; se não, encerro por aqui.`
        },
        {
          id: 'hamburgueria_t2_02',
          texto: `Oi, {nome}, passando rapidinho.
Retomando em uma frase o que notei: {gancho}
Aqui está um exemplo de 1 minuto de como o pedido chegaria organizado em {cidade}, sem taxa de aplicativo: {link}
Olha com calma e me diz se vale a pena conversar.`
        },
        {
          id: 'hamburgueria_t2_03',
          texto: `Olá, deixo aqui o exemplo para a {nome}.
Sobre o que comentei em {cidade}: {gancho}
Separei um exemplo de 1 minuto do cardápio e do botão de pedido funcionando na prática: {link}
Se não for prioridade agora, é só ignorar esta mensagem.`
        },
        {
          id: 'hamburgueria_t2_04',
          texto: `Oi, {nome}, só para retomar.
O que vi em {cidade} foi isto: {gancho}
Aqui está um exemplo de 1 minuto com cardápio próprio e pedido direto no WhatsApp: {link}
Vale a pena eu mostrar como ficaria com o nome e os lanches de vocês?`
        }
      ],
      toque3: [
        {
          id: 'hamburgueria_t3_01',
          texto: `Oi, encerro minha parte com a {nome} por aqui.
Se quiser ver o cardápio digital funcionando, responde “manda” que eu envio.
Se não for o momento aí em {cidade}, sem problema e não insisto mais.`
        },
        {
          id: 'hamburgueria_t3_02',
          texto: `Olá, esta é a última vez que falo com a {nome}.
Se quiser receber o exemplo de pedido no WhatsApp, é só responder “manda”.
Se preferir deixar para depois em {cidade}, tudo certo e não volto a escrever.`
        },
        {
          id: 'hamburgueria_t3_03',
          texto: `Oi, minha mensagem para a {nome} termina aqui.
Se fizer sentido ver o cardápio próprio no ar, responde “manda” que eu envio.
Se não for prioridade em {cidade}, fico tranquilo e encerro.`
        },
        {
          id: 'hamburgueria_t3_04',
          texto: `Bom dia, não quero ocupar mais seu tempo na {nome}.
Se quiser que eu envie o exemplo sem taxa de aplicativo, responde só “manda”.
Se não for o momento em {cidade}, fico tranquilo e não insisto mais.`
        }
      ]
    },
    clinica: {
      nome: 'Clínica',
      toque1: [
        {
          id: 'clinica_t1_01',
          texto: `Oi, vi a {nome} em {cidade} enquanto pesquisava clínicas da região.
Uma coisa me chamou atenção: {gancho}
Quem encontra vocês no Google não acha uma página própria para confirmar horários e falar com a recepção.
É proposital atender só pelo Instagram ou isso acabou ficando em segundo plano?`
        },
        {
          id: 'clinica_t1_02',
          texto: `Oi, encontrei a {nome} em {cidade} e olhei as avaliações de vocês.
O detalhe que anotei foi este: {gancho}
Quem gosta do atendimento não encontra um caminho simples para chamar a clínica no WhatsApp.
Vocês percebem isso ou as avaliações já trazem gente suficiente?`
        },
        {
          id: 'clinica_t1_03',
          texto: `Olá, vi o perfil da {nome} em {cidade} e fiquei um tempo olhando a bio de vocês.
Reparei nisto: {gancho}
Quem chega pelo Instagram precisa passar pelo Linktree e por mais um clique até encontrar o WhatsApp da clínica.
Vocês têm ideia de quantas pessoas param no caminho e não chegam a chamar?`
        },
        {
          id: 'clinica_t1_04',
          texto: `Oi, estava vendo clínicas em {cidade} e a {nome} apareceu no Google.
Só que encontrei o seguinte: {gancho}
A ficha tem telefone, mas falta um lugar único com especialidades, avaliações e botão para chamar no WhatsApp.
Hoje quem cuida disso é a recepção ou vocês deixam o contato só nas redes?`
        }
      ],
      toque2: [
        {
          id: 'clinica_t2_01',
          texto: `Oi, passando para retomar a conversa com a {nome}.
O ponto que levantei foi este: {gancho}
Separei um exemplo de 1 minuto para você ver como a página funcionaria em {cidade}: {link}
Dá uma olhada e me diz se faz sentido para vocês.`
        },
        {
          id: 'clinica_t2_02',
          texto: `Oi, {nome}, passando só para retomar.
O que notei em {cidade} foi isto: {gancho}
Deixei um exemplo de 1 minuto com botão de avaliação e contato direto no WhatsApp: {link}
Se fizer sentido, adapto para a clínica de vocês; se não, encerro por aqui.`
        },
        {
          id: 'clinica_t2_03',
          texto: `Olá, deixo aqui o exemplo que comentei com a {nome}.
Recapitulando o que vi em {cidade}: {gancho}
Aqui está um exemplo de 1 minuto de como um caminho direto para o WhatsApp funcionaria na clínica: {link}
Se não for útil agora, é só me dizer que eu não insisto.`
        },
        {
          id: 'clinica_t2_04',
          texto: `Oi, {nome}, prometo ser rápido.
Retomando em uma frase: {gancho}
Aqui está um exemplo de 1 minuto de como eu resolveria isso para uma clínica em {cidade}: {link}
Vale a pena eu adaptar essa ideia para vocês ou prefere que eu encerre?`
        }
      ],
      toque3: [
        {
          id: 'clinica_t3_01',
          texto: `Oi, esta é minha última mensagem sobre a {nome}.
Se quiser ver como a página ficaria, responde “manda” que eu te envio.
Se não for o momento aí em {cidade}, sem problema e não insisto mais.`
        },
        {
          id: 'clinica_t3_02',
          texto: `Olá, não quero tomar mais seu tempo na {nome}.
Se quiser receber o exemplo, é só responder “manda”.
Se preferir deixar para outro momento em {cidade}, tudo certo e encerro por aqui.`
        },
        {
          id: 'clinica_t3_03',
          texto: `Oi, última mensagem da minha parte para a {nome}.
Se fizer sentido ver a página, responde “manda” que eu envio na hora.
Se não for prioridade em {cidade}, fico tranquilo e não volto a escrever.`
        },
        {
          id: 'clinica_t3_04',
          texto: `Bom dia, encerro minha parte por aqui.
Se quiser que eu mande o exemplo para a {nome}, responde só “manda”.
Se não for o momento aí em {cidade}, pode ficar tranquilo que não volto a insistir.`
        }
      ]
    },
    outros: {
      nome: 'Outros',
      toque1: [
        {
          id: 'outros_t1_01',
          texto: `Oi, encontrei a {nome} em {cidade} enquanto olhava negócios da região.
Uma coisa que anotei: {gancho}
Isso já está resolvido do lado de vocês ou ainda não foi para frente?`
        },
        {
          id: 'outros_t1_02',
          texto: `Olá, tudo certo com a {nome}?
Vi vocês em {cidade} e reparei no seguinte: {gancho}
Queria só confirmar: esse ponto está em aberto ou já está encaminhado?`
        },
        {
          id: 'outros_t1_03',
          texto: `Oi, achei a {nome} em {cidade} e queria confirmar uma coisa.
O que me chamou atenção foi isto: {gancho}
Vocês já cuidaram disso ou faz parte do que ainda está pendente por aí?`
        },
        {
          id: 'outros_t1_04',
          texto: `Bom dia, encontrei a {nome} em {cidade}.
Um detalhe que registrei: {gancho}
Ele está nos planos de vocês para agora ou nem é prioridade?`
        }
      ],
      toque2: [
        {
          id: 'outros_t2_01',
          texto: `Olá, {nome}, voltando rapidamente ao que comentei.
O ponto que anotei foi este: {gancho}
Deixei um exemplo de 1 minuto de como isso funcionaria na prática em {cidade}: {link}
Se fizer sentido, eu adapto para vocês; se não, encerro por aqui.`
        },
        {
          id: 'outros_t2_02',
          texto: `Oi, {nome}, passando para retomar em uma frase.
O que observei em {cidade} foi isto: {gancho}
Aqui está um exemplo de 1 minuto para você ver na prática o que eu disse: {link}
Me diz se vale seguir com a conversa ou se é melhor deixar para depois.`
        },
        {
          id: 'outros_t2_03',
          texto: `Olá, deixo aqui o exemplo que comentei com a {nome}.
Recapitulando o que vi em {cidade}: {gancho}
Separei um exemplo de 1 minuto de como isso se aplicaria ao negócio de vocês: {link}
Se não fizer sentido, fico tranquilo e não insisto.`
        },
        {
          id: 'outros_t2_04',
          texto: `Oi, {nome}, só um retorno rápido.
Sobre o que reparei em {cidade}: {gancho}
Separei um exemplo de 1 minuto para você avaliar sem compromisso: {link}
Vale a pena eu adaptar essa ideia para a {nome}?`
        }
      ],
      toque3: [
        {
          id: 'outros_t3_01',
          texto: `Oi, {nome}, esta é a última vez que apareço por aqui.
Se quiser ver aquele exemplo que comentei, responde “manda” que eu envio.
Se não for o momento aí em {cidade}, sem problema e não insisto mais.`
        },
        {
          id: 'outros_t3_02',
          texto: `Olá, encerro por aqui meu contato com a {nome}.
Se quiser receber aquele exemplo, é só responder “manda”.
Se preferir deixar para outro momento em {cidade}, tudo certo e não volto a escrever.`
        },
        {
          id: 'outros_t3_03',
          texto: `Oi, esta é minha última mensagem.
Se fizer sentido ver na prática o que eu comentei, responde “manda” que eu envio.
Se não for prioridade para a {nome} em {cidade}, fico tranquilo e encerro.`
        },
        {
          id: 'outros_t3_04',
          texto: `Bom dia, deixo a {nome} à vontade para seguir o dia em {cidade}.
Se quiser receber o exemplo, responde só “manda” que eu envio.
Se não for prioridade agora, fica tranquilo que não volto a escrever.`
        }
      ]
    }
  };

  global.PROSPECTFLOW_TEMPLATES = NICHOS;
})(typeof window !== 'undefined' ? window : globalThis);
