(() => {
  'use strict';

  const STORAGE_KEY = 'prospectflow_kaua_acumulado_v1';
  const CORRUPT_BACKUP_PREFIX = 'prospectflow_kaua_acumulado_v1_corrompido_';
  const APP_VERSION = 1;
  const DAILY_LIMIT = 25;
  const DEFAULT_CITY = 'Limeira';
  const MAX_BACKUP_SIZE = 15 * 1024 * 1024;

  const STATUS_LABELS = {
    pendente: 'Pendente',
    enviado: 'Mensagem Enviada',
    respondeu: 'Respondeu',
    fechado: 'Fechado',
    sem_interesse: 'Sem Interesse'
  };

  const STATUS_VALUES = Object.keys(STATUS_LABELS);
  const MODE_LABELS = { seguro: '1Âº Contato Seguro (Sem Link)', direto: 'Proposta Direta (Com Link)' };

  const PRESET_NICHES = [
    {
      id: 'estetica-automotiva',
      nome: 'EstÃ©tica Automotiva',
      linkDemo: 'https://kronos-opencode.vercel.app/',
      mensagemComLink: 'Opa, tudo certo com a equipe da {empresa}? Vi o trabalho de vocÃªs aqui em {cidade}. Desenvolvi um modelo de site profissional para estÃ©tica automotiva que calcula o orÃ§amento na hora pelo porte do carro (hatch, sedan, SUV) e manda o agendamento pronto no WhatsApp: {link_demo} â€” Consigo personalizar com as fotos, preÃ§os e serviÃ§os de vocÃªs ainda essa semana. O que acharam do modelo?',
      mensagemSegura: 'Opa, tudo certo com a equipe da {empresa}? Vi o trabalho de vocÃªs aqui em {cidade} e montei um modelo de site exclusivo para estÃ©tica automotiva (com calculadora de orÃ§amento por porte do carro). Posso mandar o link aqui pra vocÃªs darem uma olhada sem compromisso?',
      palavrasChave: ['estetica', 'automotiva', 'lavagem', 'polimento', 'vitrificacao', 'detail', 'detailer', 'oficina', 'carros'],
      personalizado: false
    },
    {
      id: 'barbearia',
      nome: 'Barbearia',
      linkDemo: 'https://barbearia-eta-two.vercel.app/',
      mensagemComLink: 'Fala pessoal da {empresa}, tudo bem? Vi o trabalho de vocÃªs aqui em {cidade}. Criei um modelo de site exclusivo para barbearias com tabela de cortes, clube VIP e agendamento online que jÃ¡ gera o comprovante pronto pro WhatsApp (passa bem mais credibilidade que sÃ³ link na bio): {link_demo} â€” Estou fechando alguns projetos novos na regiÃ£o com condiÃ§Ã£o especial de portfÃ³lio. Faz sentido ter um desses pra {empresa}?',
      mensagemSegura: 'Fala pessoal da {empresa}, tudo bem? Vi o trabalho de vocÃªs aqui em {cidade} e montei um modelo de site exclusivo para barbearia com agendamento online que jÃ¡ manda o comprovante pronto no WhatsApp. Posso te mandar o link aqui pra vocÃª ver como ficou?',
      palavrasChave: ['barbearia', 'barbeiro', 'barba', 'corte masculino', 'visagismo', 'salao masculino'],
      personalizado: false
    },
    {
      id: 'hamburgueria-restaurante',
      nome: 'Hamburgueria / Restaurante',
      linkDemo: 'https://lanche-hamburgueria-ecru.vercel.app/',
      mensagemComLink: 'Opa, tudo certo com o pessoal da {empresa}? Vi vocÃªs aqui em {cidade} e notei que ainda nÃ£o tÃªm um site prÃ³prio para pedidos diretos. Montei um modelo de cardÃ¡pio digital onde o cliente escolhe o lanche, calcula entrega ou retirada, informa o troco e a comanda jÃ¡ chega mastigada no WhatsApp de vocÃªs, sem pagar taxas de aplicativo: {link_demo} â€” Se curtir, consigo adaptar com a logo e os lanches de vocÃªs com um valor bem acessÃ­vel essa semana!',
      mensagemSegura: 'Opa, tudo certo com o pessoal da {empresa}? Vi vocÃªs aqui em {cidade} e montei um modelo de cardÃ¡pio digital onde o cliente monta o lanche, escolhe entrega ou retirada e o pedido jÃ¡ chega pronto no WhatsApp de vocÃªs, sem taxas de aplicativo. Posso mandar o link aqui pra vocÃªs darem uma olhada?',
      palavrasChave: ['hamburgueria', 'hamburguer', 'burger', 'restaurante', 'lanchonete', 'pizzaria', 'pizza', 'cafeteria', 'padaria', 'sushi', 'comida', 'food', 'delivery'],
      personalizado: false
    },
    {
      id: 'geral-outros',
      nome: 'Geral / Outros',
      linkDemo: 'https://kauahenriquedev.vercel.app/',
      mensagemComLink: 'OlÃ¡, equipe da {empresa}! Vi o perfil de vocÃªs aqui em {cidade} e notei que ainda nÃ£o tÃªm um site prÃ³prio. Trabalho criando sites rÃ¡pidos e profissionais para negÃ³cios locais passarem mais confianÃ§a no Google e fecharem mais clientes direto no WhatsApp. Olha alguns exemplos do meu trabalho: {link_demo} â€” Se tiverem interesse, posso montar uma prÃ©via para a {empresa} sem compromisso!',
      mensagemSegura: 'OlÃ¡, equipe da {empresa}! Vi o perfil de vocÃªs aqui em {cidade} e trabalho criando sites rÃ¡pidos para negÃ³cios locais fecharem mais clientes direto no WhatsApp. Posso te mandar um exemplo rÃ¡pido do meu trabalho aqui sem compromisso?',
      palavrasChave: ['geral', 'outros', 'outro', 'diversos'],
      personalizado: false
    }
  ];

  const CUSTOM_NICHE = {
    linkDemo: 'https://kauahenriquedev.vercel.app/',
    mensagemComLink: 'OlÃ¡, equipe da {empresa}! Vi o trabalho de vocÃªs aqui em {cidade}. Desenvolvo sites profissionais para negÃ³cios locais e tenho um modelo que pode valorizar ainda mais a presenÃ§a digital de vocÃªs: {link_demo} â€” Posso personalizar para a {empresa} sem compromisso. O que acharam?',
    mensagemSegura: 'OlÃ¡, equipe da {empresa}! Vi o trabalho de vocÃªs aqui em {cidade} e trabalho criando sites rÃ¡pidos para negÃ³cios locais fecharem mais clientes direto no WhatsApp. Posso mandar um exemplo rÃ¡pido do meu trabalho aqui sem compromisso?'
  };

  const MENSAGEM_FALLBACK = 'OlÃ¡, equipe da {empresa}! Vi o trabalho de vocÃªs aqui em {cidade} e gostaria de apresentar uma ideia de site profissional para o negÃ³cio de vocÃªs. Posso mandar mais detalhes sem compromisso?';

  let state = null;
  let storageAvailable = true;
  let storageBannerReason = '';
  let corruptedStorageFound = false;
  let confirmCallback = null;
  let previewLeadId = null;
  let pendingRestore = null;
  let nichosDraft = null;
  let lastFocusedElement = null;
  let toastSequence = 0;
  let storageListenerReady = false;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function escaparHTML(valor) {
    return String(valor == null ? '' : valor).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[char]));
  }

  function normalizarTexto(valor) {
    return String(valor == null ? '' : valor)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function normalizarBusca(valor) {
    return normalizarTexto(valor).replace(/\s+/g, ' ');
  }

  function gerarId(prefixo = 'lead') {
    try {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') {
        return `${prefixo}_${window.crypto.randomUUID()}`;
      }
    } catch (error) {
      // Fallback abaixo.
    }
    return `${prefixo}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  }

  /**
   * SanitizaÃ§Ã£o oficial dos nÃºmeros de WhatsApp.
   * Remove nÃ£o dÃ­gitos, remove o zero inicial e adiciona 55 em nÃºmeros locais.
   */
  function formatarTelefoneWhatsApp(telefone) {
    let digitos = String(telefone == null ? '' : telefone).replace(/\D/g, '');
    if (digitos.startsWith('0')) {
      digitos = digitos.slice(1);
    }
    if (digitos.length === 10 || digitos.length === 11) {
      digitos = `55${digitos}`;
    }
    return digitos;
  }

  function telefoneValido(telefone) {
    const numero = formatarTelefoneWhatsApp(telefone);
    return numero.length === 12 || numero.length === 13;
  }

  function formatarTelefoneExibicao(telefone) {
    const numero = formatarTelefoneWhatsApp(telefone);
    if (numero.length !== 12 && numero.length !== 13) {
      return String(telefone == null ? '' : telefone).trim() || 'â€”';
    }
    const local = numero.slice(2);
    if (local.length === 11) {
      return `(${local.slice(0, 2)}) ${local.slice(2, 7)}-${local.slice(7)}`;
    }
    if (local.length === 10) {
      return `(${local.slice(0, 2)}) ${local.slice(2, 6)}-${local.slice(6)}`;
    }
    return numero;
  }

  function formatarDataHora(iso) {
    if (!iso) return '';
    const data = new Date(iso);
    if (Number.isNaN(data.getTime())) return '';
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(data.getDate())}/${pad(data.getMonth() + 1)}/${data.getFullYear()} ${pad(data.getHours())}:${pad(data.getMinutes())}`;
  }

  function chaveDataLocal(dataOuIso) {
    const data = dataOuIso instanceof Date ? dataOuIso : new Date(dataOuIso);
    if (Number.isNaN(data.getTime())) return '';
    const pad = (n) => String(n).padStart(2, '0');
    return `${data.getFullYear()}-${pad(data.getMonth() + 1)}-${pad(data.getDate())}`;
  }

  function ehHoje(iso) {
    if (!iso) return false;
    return chaveDataLocal(iso) === chaveDataLocal(new Date());
  }

  function dataIsoValida(valor) {
    if (!valor || typeof valor !== 'string') return null;
    const data = new Date(valor);
    return Number.isNaN(data.getTime()) ? null : data.toISOString();
  }

  function formatarDataArquivo(data = new Date()) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${data.getFullYear()}-${pad(data.getMonth() + 1)}-${pad(data.getDate())}_${pad(data.getHours())}-${pad(data.getMinutes())}`;
  }

  function formatarDataCurtaArquivo(data = new Date()) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${data.getFullYear()}-${pad(data.getMonth() + 1)}-${pad(data.getDate())}`;
  }

  function rotuloStatus(status) {
    return STATUS_LABELS[status] || STATUS_LABELS.pendente;
  }

  function criarEstadoPadrao() {
    const agora = new Date().toISOString();
    return {
      app: 'ProspectFlow',
      schemaVersion: APP_VERSION,
      nichos: PRESET_NICHES.map((nicho) => ({
        ...nicho,
        palavrasChave: [...nicho.palavrasChave]
      })),
      leads: [],
      config: { modoEnvio: 'seguro' },
      criadoEm: agora,
      atualizadoEm: agora
    };
  }

  function clonarNichos(lista) {
    return lista.map((nicho) => ({
      ...nicho,
      palavrasChave: Array.isArray(nicho.palavrasChave) ? [...nicho.palavrasChave] : []
    }));
  }

  function nichoPadraoPorId(id) {
    return PRESET_NICHES.find((nicho) => nicho.id === id) || null;
  }

  function encontrarNichoPorNome(nome, nichos = state ? state.nichos : []) {
    const alvo = normalizarTexto(nome);
    if (!alvo) return null;
    return nichos.find((nicho) => normalizarTexto(nicho.nome) === alvo) || null;
  }

  function normalizarEstado(dados) {
    const padrao = criarEstadoPadrao();
    const resultado = {
      app: 'ProspectFlow',
      schemaVersion: APP_VERSION,
      nichos: [],
      leads: [],
      config: { modoEnvio: 'seguro' },
      criadoEm: padrao.criadoEm,
      atualizadoEm: new Date().toISOString()
    };

    if (!dados || typeof dados !== 'object') {
      return padrao;
    }

    const origem = dados.dados && typeof dados.dados === 'object' ? dados.dados : dados;
    const nichosOrigem = Array.isArray(origem.nichos) ? origem.nichos : [];
    const idsUsados = new Set();

    for (const item of nichosOrigem) {
      if (!item || typeof item !== 'object') continue;
      let id = typeof item.id === 'string' && item.id.trim() ? item.id.trim() : '';
      const nome = typeof item.nome === 'string' && item.nome.trim() ? item.nome.trim() : 'Nicho sem nome';
      if (!id) {
        const nomeNormalizado = normalizarTexto(nome);
        const preset = PRESET_NICHES.find((n) => normalizarTexto(n.nome) === nomeNormalizado);
        id = preset ? preset.id : `nicho_${normalizarTexto(nome).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || Date.now().toString(36)}`;
      }
      let base = id;
      let contador = 2;
      while (idsUsados.has(id)) {
        id = `${base}-${contador}`;
        contador += 1;
      }
      idsUsados.add(id);
      const padraoNicho = nichoPadraoPorId(id) || null;
      const linkDemo = typeof item.linkDemo === 'string'
        ? item.linkDemo.trim()
        : (typeof item.link === 'string' ? item.link.trim() : (padraoNicho ? padraoNicho.linkDemo : ''));
      const mensagemComLink = typeof item.mensagemComLink === 'string' && item.mensagemComLink.trim()
        ? item.mensagemComLink
        : (padraoNicho ? padraoNicho.mensagemComLink : CUSTOM_NICHE.mensagemComLink);
      const mensagemSegura = typeof item.mensagemSegura === 'string' && item.mensagemSegura.trim()
        ? item.mensagemSegura
        : (padraoNicho ? padraoNicho.mensagemSegura : CUSTOM_NICHE.mensagemSegura);
      const palavrasChave = Array.isArray(item.palavrasChave)
        ? item.palavrasChave.filter((p) => typeof p === 'string' && p.trim()).map((p) => p.trim())
        : (padraoNicho ? [...padraoNicho.palavrasChave] : []);
      resultado.nichos.push({
        id,
        nome,
        linkDemo,
        mensagemComLink,
        mensagemSegura,
        palavrasChave,
        personalizado: item.personalizado === true || !padraoNicho
      });
    }

    for (const preset of PRESET_NICHES) {
      if (!resultado.nichos.some((nicho) => nicho.id === preset.id)) {
        resultado.nichos.push({ ...preset, palavrasChave: [...preset.palavrasChave] });
      }
    }

    if (!resultado.nichos.some((nicho) => nicho.id === 'geral-outros')) {
      resultado.nichos.push({ ...PRESET_NICHES[3], palavrasChave: [...PRESET_NICHES[3].palavrasChave] });
    }

    if (origem.config && typeof origem.config === 'object' && (origem.config.modoEnvio === 'seguro' || origem.config.modoEnvio === 'direto')) {
      resultado.config.modoEnvio = origem.config.modoEnvio;
    } else if (origem.modoEnvio === 'seguro' || origem.modoEnvio === 'direto') {
      resultado.config.modoEnvio = origem.modoEnvio;
    }

    const nichosPorId = new Map(resultado.nichos.map((nicho) => [nicho.id, nicho]));
    const nichosPorNome = new Map(resultado.nichos.map((nicho) => [normalizarTexto(nicho.nome), nicho]));
    const leadsOrigem = Array.isArray(origem.leads) ? origem.leads : [];
    const idsLeads = new Set();

    for (const item of leadsOrigem) {
      if (!item || typeof item !== 'object') continue;
      let id = typeof item.id === 'string' && item.id.trim() ? item.id.trim() : gerarId();
      let baseId = id;
      let contador = 2;
      while (idsLeads.has(id)) {
        id = `${baseId}-${contador}`;
        contador += 1;
      }
      idsLeads.add(id);

      const empresa = typeof item.empresa === 'string' ? item.empresa.trim() : (typeof item.nome === 'string' ? item.nome.trim() : '');
      const telefone = typeof item.telefone === 'string' ? item.telefone.trim() : (typeof item.whatsapp === 'string' ? item.whatsapp.trim() : '');
      const cidade = typeof item.cidade === 'string' && item.cidade.trim() ? item.cidade.trim() : DEFAULT_CITY;
      const nichoPorId = typeof item.nichoId === 'string' ? nichosPorId.get(item.nichoId) : null;
      const nichoPorTexto = typeof item.nicho === 'string' ? nichosPorNome.get(normalizarTexto(item.nicho)) : null;
      const nichoFinal = nichoPorId || nichoPorTexto || nichosPorId.get('geral-outros') || resultado.nichos[0];
      const status = STATUS_VALUES.includes(item.status) ? item.status : 'pendente';
      let semSite = true;
      if (typeof item.semSite === 'boolean') {
        semSite = item.semSite;
      } else if (typeof item.temSite === 'boolean') {
        semSite = !item.temSite;
      }
      const dataCadastro = dataIsoValida(item.dataCadastro) || dataIsoValida(item.criadoEm) || new Date().toISOString();
      const dataEnvio = dataIsoValida(item.dataEnvio) || dataIsoValida(item.enviadoEm) || null;
      const observacao = typeof item.observacao === 'string' ? item.observacao : (typeof item.obs === 'string' ? item.obs : '');
      resultado.leads.push({
        id,
        empresa: empresa || 'Empresa sem nome',
        nichoId: nichoFinal ? nichoFinal.id : 'geral-outros',
        cidade,
        telefone,
        semSite,
        status,
        dataCadastro,
        dataEnvio,
        observacao
      });
    }

    resultado.criadoEm = dataIsoValida(origem.criadoEm) || padrao.criadoEm;
    return resultado;
  }

  function testarArmazenamento() {
    try {
      const chaveTeste = `${STORAGE_KEY}__teste__`;
      window.localStorage.setItem(chaveTeste, '1');
      const leitura = window.localStorage.getItem(chaveTeste);
      window.localStorage.removeItem(chaveTeste);
      return leitura === '1';
    } catch (error) {
      return false;
    }
  }

  function lerJsonLocalStorage(chave) {
    try {
      const bruto = window.localStorage.getItem(chave);
      if (!bruto) return { ok: true, vazio: true, valor: null, bruto: null };
      const valor = JSON.parse(bruto);
      return { ok: true, vazio: false, valor, bruto };
    } catch (error) {
      console.error('ProspectFlow: falha ao ler o armazenamento local.', error);
      return { ok: false, vazio: false, valor: null, bruto: null, erro: error };
    }
  }

  function gravarJsonLocalStorage(chave, valor) {
    try {
      const serializado = JSON.stringify(valor);
      window.localStorage.setItem(chave, serializado);
      return { ok: true };
    } catch (error) {
      console.error('ProspectFlow: falha ao gravar o armazenamento local.', error);
      return { ok: false, erro: error };
    }
  }

  function salvarEstado(silencioso = false) {
    if (!state) return false;
    state.atualizadoEm = new Date().toISOString();
    const resultado = gravarJsonLocalStorage(STORAGE_KEY, state);
    if (!resultado.ok) {
      storageAvailable = false;
      storageBannerReason = 'NÃ£o foi possÃ­vel salvar no navegador. Exporte um backup para nÃ£o perder os dados.';
      atualizarBannerArmazenamento();
      if (!silencioso) {
        mostrarToast('NÃ£o foi possÃ­vel salvar no armazenamento local. Use â€œSalvar Backup (.JSON)â€.', 'error', 6500);
      }
      return false;
    }
    if (!storageAvailable) {
      storageAvailable = true;
      storageBannerReason = '';
      atualizarBannerArmazenamento();
    }
    return true;
  }

  function carregarEstadoInicial() {
    storageAvailable = testarArmazenamento();
    if (!storageAvailable) {
      storageBannerReason = 'O armazenamento local estÃ¡ bloqueado neste navegador. Use o backup JSON para preservar os dados.';
      return criarEstadoPadrao();
    }
    const leitura = lerJsonLocalStorage(STORAGE_KEY);
    if (!leitura.ok) {
      corruptedStorageFound = true;
      try {
        const bruto = window.localStorage.getItem(STORAGE_KEY);
        if (bruto) {
          window.localStorage.setItem(`${CORRUPT_BACKUP_PREFIX}${Date.now()}`, bruto);
        }
      } catch (error) {
        console.error('ProspectFlow: nÃ£o foi possÃ­vel preservar a cÃ³pia corrompida.', error);
      }
      storageBannerReason = 'A base local estava corrompida. Uma cÃ³pia de seguranÃ§a foi preservada e o painel iniciou vazio.';
      return criarEstadoPadrao();
    }
    if (leitura.vazio) {
      const padrao = criarEstadoPadrao();
      const gravacao = gravarJsonLocalStorage(STORAGE_KEY, padrao);
      if (!gravacao.ok) {
        storageAvailable = false;
        storageBannerReason = 'NÃ£o foi possÃ­vel inicializar o armazenamento local. Exporte um backup ao terminar.';
      }
      return padrao;
    }
    try {
      return normalizarEstado(leitura.valor);
    } catch (error) {
      console.error('ProspectFlow: base em formato inesperado.', error);
      corruptedStorageFound = true;
      storageBannerReason = 'Os dados locais estavam em um formato inesperado. O painel iniciou com os modelos padrÃ£o.';
      return criarEstadoPadrao();
    }
  }

  const dom = {
    topBaseCount: $('#topBaseCount'),
    topBaseLabel: $('#topBaseLabel'),
    statTotal: $('#statTotal'),
    statSemSite: $('#statSemSite'),
    statHoje: $('#statHoje'),
    statHojeCard: $('#statHojeCard'),
    dailyWarning: $('#dailyWarning'),
    statRespondeu: $('#statRespondeu'),
    statFechados: $('#statFechados'),
    modeSegmented: $('#modeSegmented'),
    btnOpenCsv: $('#btnOpenCsv'),
    btnNewLead: $('#btnNewLead'),
    btnImport: $('#btnImport'),
    btnEditNiches: $('#btnEditNiches'),
    btnSaveBackup: $('#btnSaveBackup'),
    btnRestoreBackup: $('#btnRestoreBackup'),
    searchInput: $('#searchInput'),
    nicheFilter: $('#nicheFilter'),
    statusFilter: $('#statusFilter'),
    filteredCount: $('#filteredCount'),
    leadsSummary: $('#leadsSummary'),
    emptyState: $('#emptyState'),
    tableContainer: $('#tableContainer'),
    leadsTbody: $('#leadsTbody'),
    storageBanner: $('#storageBanner'),
    btnClearBase: $('#btnClearBase'),
    modalLead: $('#modalLead'),
    leadForm: $('#leadForm'),
    leadId: $('#leadId'),
    leadModalEyebrow: $('#leadModalEyebrow'),
    leadModalTitle: $('#leadModalTitle'),
    leadEmpresa: $('#leadEmpresa'),
    leadNicho: $('#leadNicho'),
    leadCidade: $('#leadCidade'),
    leadTelefone: $('#leadTelefone'),
    leadSemSite: $('#leadSemSite'),
    leadStatusField: $('#leadStatusField'),
    leadStatus: $('#leadStatus'),
    leadObservacao: $('#leadObservacao'),
    leadFormAlert: $('#leadFormAlert'),
    btnGoogleMaps: $('#btnGoogleMaps'),
    btnSaveLead: $('#btnSaveLead'),
    modalImport: $('#modalImport'),
    importTextarea: $('#importTextarea'),
    importReport: $('#importReport'),
    btnDoImport: $('#btnDoImport'),
    modalNiches: $('#modalNiches'),
    nichesForm: $('#nichesForm'),
    nichesEditor: $('#nichesEditor'),
    btnAddNiche: $('#btnAddNiche'),
    nichesFormAlert: $('#nichesFormAlert'),
    nichesSaveStatus: $('#nichesSaveStatus'),
    modalCsv: $('#modalCsv'),
    exportAllCount: $('#exportAllCount'),
    exportWorkedCount: $('#exportWorkedCount'),
    csvAlert: $('#csvAlert'),
    modalPreview: $('#modalPreview'),
    previewEyebrow: $('#previewEyebrow'),
    previewCompany: $('#previewCompany'),
    previewPhone: $('#previewPhone'),
    previewNiche: $('#previewNiche'),
    previewMode: $('#previewMode'),
    previewMessage: $('#previewMessage'),
    btnCopyMessage: $('#btnCopyMessage'),
    btnSendFromPreview: $('#btnSendFromPreview'),
    modalConfirm: $('#modalConfirm'),
    confirmEyebrow: $('#confirmEyebrow'),
    confirmTitle: $('#confirmTitle'),
    confirmMessage: $('#confirmMessage'),
    btnConfirmAction: $('#btnConfirmAction'),
    modalRestore: $('#modalRestore'),
    restoreSummary: $('#restoreSummary'),
    restoreAlert: $('#restoreAlert'),
    btnConfirmRestore: $('#btnConfirmRestore'),
    backupFileInput: $('#backupFileInput'),
    toastContainer: $('#toastContainer')
  };

  function obterNichoPorId(id) {
    if (!state) return null;
    return state.nichos.find((nicho) => nicho.id === id) || null;
  }

  function obterNichoDoLead(lead) {
    if (!lead) return null;
    return obterNichoPorId(lead.nichoId) || state.nichos.find((nicho) => nicho.id === 'geral-outros') || state.nichos[0] || null;
  }

  function obterLeadPorId(id) {
    if (!state) return null;
    return state.leads.find((lead) => lead.id === id) || null;
  }

  function leadTrabalhado(lead) {
    return Boolean(lead && lead.dataEnvio) || Boolean(lead && lead.status && lead.status !== 'pendente');
  }

  function contarEnviadosHoje() {
    if (!state) return 0;
    return state.leads.filter((lead) => lead.dataEnvio && ehHoje(lead.dataEnvio)).length;
  }

  function ordenarLeadsParaTabela(leads) {
    return leads.slice().sort((a, b) => {
      const dataA = new Date(a.dataCadastro).getTime() || 0;
      const dataB = new Date(b.dataCadastro).getTime() || 0;
      return dataB - dataA;
    });
  }

  function atualizarBannerArmazenamento() {
    if (!dom.storageBanner) return;
    const deveMostrar = !storageAvailable || corruptedStorageFound;
    dom.storageBanner.hidden = !deveMostrar;
    const span = dom.storageBanner.querySelector('span');
    if (span && storageBannerReason) {
      span.textContent = storageBannerReason;
    }
  }

  function renderStats() {
    if (!state) return;
    const total = state.leads.length;
    const semSite = state.leads.filter((lead) => lead.semSite).length;
    const enviadosHoje = contarEnviadosHoje();
    const respondeu = state.leads.filter((lead) => lead.status === 'respondeu').length;
    const fechados = state.leads.filter((lead) => lead.status === 'fechado').length;

    dom.statTotal.textContent = String(total);
    dom.statSemSite.textContent = String(semSite);
    dom.statHoje.textContent = String(enviadosHoje);
    dom.statRespondeu.textContent = String(respondeu);
    dom.statFechados.textContent = String(fechados);
    dom.topBaseCount.textContent = String(total);
    dom.topBaseLabel.textContent = total === 1 ? 'lead salvo' : 'leads salvos';

    const acimaDoLimite = enviadosHoje > DAILY_LIMIT;
    dom.dailyWarning.hidden = !acimaDoLimite;
    dom.statHojeCard.classList.toggle('warning', acimaDoLimite);
    dom.statHojeCard.title = acimaDoLimite
      ? `VocÃª jÃ¡ registrou ${enviadosHoje} envios hoje. O limite seguro Ã© ${DAILY_LIMIT}.`
      : '';

    dom.exportAllCount.textContent = String(total);
    dom.exportWorkedCount.textContent = String(state.leads.filter(leadTrabalhado).length);
  }

  function renderModeSelector() {
    const modoAtual = state && state.config ? state.config.modoEnvio : 'seguro';
    $$('.mode-btn', dom.modeSegmented).forEach((botao) => {
      const ativo = botao.dataset.mode === modoAtual;
      botao.classList.toggle('active', ativo);
      botao.setAttribute('aria-pressed', ativo ? 'true' : 'false');
    });
  }

  function renderSelectNichos() {
    if (!state) return;

    const valorLeadAtual = dom.leadNicho.value;
    dom.leadNicho.innerHTML = state.nichos
      .map((nicho) => `<option value="${escaparHTML(nicho.id)}">${escaparHTML(nicho.nome)}</option>`)
      .join('');
    if (valorLeadAtual && state.nichos.some((nicho) => nicho.id === valorLeadAtual)) {
      dom.leadNicho.value = valorLeadAtual;
    } else if (state.nichos.length) {
      dom.leadNicho.value = state.nichos[0].id;
    }

    const valorFiltroAtual = dom.nicheFilter.value;
    dom.nicheFilter.innerHTML = '<option value="">Todos os nichos</option>' + state.nichos
      .map((nicho) => `<option value="${escaparHTML(nicho.id)}">${escaparHTML(nicho.nome)}</option>`)
      .join('');
    if (valorFiltroAtual && state.nichos.some((nicho) => nicho.id === valorFiltroAtual)) {
      dom.nicheFilter.value = valorFiltroAtual;
    } else {
      dom.nicheFilter.value = '';
    }
  }

  function obterLeadsFiltrados() {
    const termo = normalizarBusca(dom.searchInput.value);
    const termoDigitos = termo.replace(/\D/g, '');
    const filtroNicho = dom.nicheFilter.value;
    const filtroStatus = dom.statusFilter.value;

    return state.leads.filter((lead) => {
      if (filtroNicho && lead.nichoId !== filtroNicho) return false;
      if (filtroStatus && lead.status !== filtroStatus) return false;
      if (!termo) return true;
      const nicho = obterNichoDoLead(lead);
      const campos = [
        lead.empresa,
        lead.cidade,
        lead.telefone,
        formatarTelefoneExibicao(lead.telefone),
        formatarTelefoneWhatsApp(lead.telefone),
        nicho ? nicho.nome : '',
        lead.observacao,
        rotuloStatus(lead.status)
      ];
      const haystack = normalizarBusca(campos.join(' '));
      if (haystack.includes(termo)) return true;
      if (termoDigitos) {
        const telefoneDigitos = String(lead.telefone || '').replace(/\D/g, '');
        const numeroNormalizado = formatarTelefoneWhatsApp(lead.telefone);
        if (telefoneDigitos.includes(termoDigitos) || numeroNormalizado.includes(termoDigitos)) return true;
      }
      return false;
    });
  }

  function opcoesStatusHTML(statusAtual) {
    return STATUS_VALUES.map((status) => (
      `<option value="${status}"${status === statusAtual ? ' selected' : ''}>${STATUS_LABELS[status]}</option>`
    )).join('');
  }

  function renderEmptyState(total, filtrados) {
    if (filtrados.length > 0) {
      dom.emptyState.hidden = true;
      dom.emptyState.innerHTML = '';
      dom.tableContainer.hidden = false;
      return;
    }
    dom.tableContainer.hidden = true;
    dom.emptyState.hidden = false;

    if (total === 0) {
      dom.emptyState.innerHTML = `
        <div class="empty-art"><svg class="icon" aria-hidden="true"><use href="#i-database"></use></svg></div>
        <h3>Sua base estÃ¡ pronta para comeÃ§ar</h3>
        <p>Cadastre o primeiro lead ou importe uma lista pronta. Tudo fica salvo permanentemente neste navegador, dia apÃ³s dia.</p>
        <div class="empty-actions">
          <button class="btn btn-primary" type="button" data-empty-action="new-lead">
            <svg class="icon" aria-hidden="true"><use href="#i-plus"></use></svg>
            <span>Cadastrar primeiro lead</span>
          </button>
          <button class="btn" type="button" data-empty-action="import">
            <svg class="icon" aria-hidden="true"><use href="#i-upload"></use></svg>
            <span>Importar lista</span>
          </button>
        </div>`;
      return;
    }

    const temFiltro = Boolean(dom.searchInput.value.trim() || dom.nicheFilter.value || dom.statusFilter.value);
    dom.emptyState.innerHTML = `
      <div class="empty-art"><svg class="icon" aria-hidden="true"><use href="#i-search"></use></svg></div>
      <h3>Nenhum lead encontrado</h3>
      <p>${temFiltro ? 'Tente ajustar a busca ou remover os filtros ativos para ver outros registros.' : 'Ainda nÃ£o hÃ¡ registros para exibir.'}</p>
      ${temFiltro ? '<button class="empty-filter-reset" type="button" data-empty-action="clear-filters">Limpar filtros</button>' : ''}`;
  }

  function renderTabela() {
    if (!state) return;
    const total = state.leads.length;
    const filtrados = obterLeadsFiltrados();
    const ordenados = ordenarLeadsParaTabela(filtrados);

    dom.filteredCount.textContent = String(filtrados.length);
    const temFiltro = Boolean(dom.searchInput.value.trim() || dom.nicheFilter.value || dom.statusFilter.value);
    if (total === 0) {
      dom.leadsSummary.textContent = 'Nenhum lead cadastrado ainda.';
    } else if (temFiltro) {
      dom.leadsSummary.textContent = `${filtrados.length} de ${total} lead${total === 1 ? '' : 's'} apÃ³s os filtros.`;
    } else {
      dom.leadsSummary.textContent = `${total} lead${total === 1 ? '' : 's'} na base acumulada.`;
    }

    renderEmptyState(total, filtrados);
    if (!filtrados.length) {
      dom.leadsTbody.innerHTML = '';
      return;
    }

    dom.leadsTbody.innerHTML = ordenados.map((lead) => {
      const nicho = obterNichoDoLead(lead);
      const nomeNicho = nicho ? nicho.nome : 'Geral / Outros';
      const nomeEmpresa = lead.empresa || 'Empresa sem nome';
      const empresaAttr = escaparHTML(nomeEmpresa);
      const idAttr = escaparHTML(lead.id);
      const envioHtml = lead.dataEnvio
        ? `<strong>${escaparHTML(formatarDataHora(lead.dataEnvio))}</strong><small>Envio registrado</small>`
        : '<span class="never">NÃ£o enviado</span><small>Aguardando contato</small>';
      const presencaBadge = lead.semSite
        ? '<span class="badge badge-no-site">SEM SITE</span>'
        : '<span class="badge badge-has-site">TEM SITE</span>';

      return `
        <tr>
          <td class="cell-company" data-label="Empresa">
            <div class="company-cell">
              <span class="company-name" title="${empresaAttr}">${empresaAttr}</span>
              <div class="company-meta">
                <span class="badge badge-niche" title="Nicho">${escaparHTML(nomeNicho)}</span>
                ${presencaBadge}
                <span class="company-city">
                  <svg class="icon" aria-hidden="true"><use href="#i-map"></use></svg>
                  ${escaparHTML(lead.cidade)}
                </span>
              </div>
            </div>
          </td>
          <td class="cell-contact" data-label="Contato">
            <div class="contact-cell">
              <span class="phone-text">${escaparHTML(formatarTelefoneExibicao(lead.telefone))}</span>
            </div>
          </td>
          <td class="cell-send" data-label="Envio">
            <div class="send-time">${envioHtml}</div>
          </td>
          <td class="cell-obs" data-label="ObservaÃ§Ã£o rÃ¡pida">
            <div class="obs-cell">
              <input class="quick-obs" type="text" maxlength="1000" data-action="obs" data-id="${idAttr}" value="${escaparHTML(lead.observacao)}" placeholder="Adicionar observaÃ§Ã£o..." aria-label="ObservaÃ§Ã£o rÃ¡pida de ${empresaAttr}">
            </div>
          </td>
          <td class="cell-status" data-label="Status">
            <div class="status-cell">
              <select class="status-select status-${escaparHTML(lead.status)}" data-action="status" data-id="${idAttr}" aria-label="Status de ${empresaAttr}">
                ${opcoesStatusHTML(lead.status)}
              </select>
            </div>
          </td>
          <td class="cell-actions" data-label="AÃ§Ãµes">
            <div class="row-actions">
              <button class="action-btn" type="button" data-action="preview" data-id="${idAttr}" title="Ver texto da mensagem">
                <svg class="icon" aria-hidden="true"><use href="#i-eye"></use></svg><span>Ver Texto</span>
              </button>
              <button class="action-btn send" type="button" data-action="send" data-id="${idAttr}" title="Abrir conversa no WhatsApp">
                <svg class="icon icon-fill" aria-hidden="true"><use href="#i-whatsapp"></use></svg><span>Enviar WhatsApp</span>
              </button>
              <button class="action-btn" type="button" data-action="edit" data-id="${idAttr}" title="Editar lead">
                <svg class="icon" aria-hidden="true"><use href="#i-edit"></use></svg><span>Editar</span>
              </button>
              <button class="action-btn danger" type="button" data-action="delete" data-id="${idAttr}" title="Excluir lead">
                <svg class="icon" aria-hidden="true"><use href="#i-trash"></use></svg><span>Excluir</span>
              </button>
            </div>
          </td>
        </tr>`;
    }).join('');
  }

  function renderTudo() {
    renderModeSelector();
    renderSelectNichos();
    renderStats();
    renderTabela();
    atualizarBannerArmazenamento();
  }

  function modaisAbertos() {
    return $$('.modal-backdrop').filter((modal) => !modal.hidden);
  }

  function abrirModal(id, opcoes = {}) {
    const modal = document.getElementById(id);
    if (!modal) return;
    if (!modaisAbertos().length) {
      lastFocusedElement = document.activeElement;
    }
    modal.hidden = false;
    document.body.classList.add('modal-open');
    const foco = opcoes.focus instanceof HTMLElement
      ? opcoes.focus
      : modal.querySelector('input:not([type="hidden"]):not([disabled]), textarea:not([disabled]), select:not([disabled]), button:not([disabled])');
    window.setTimeout(() => {
      if (!modal.hidden && foco && typeof foco.focus === 'function') {
        try {
          foco.focus({ preventScroll: true });
        } catch (error) {
          foco.focus();
        }
      }
    }, 30);
  }

  function fecharModal(id) {
    const modal = document.getElementById(id);
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (id === 'modalConfirm') {
      confirmCallback = null;
    }
    if (!modaisAbertos().length) {
      document.body.classList.remove('modal-open');
      if (lastFocusedElement && lastFocusedElement.isConnected && typeof lastFocusedElement.focus === 'function') {
        try {
          lastFocusedElement.focus({ preventScroll: true });
        } catch (error) {
          lastFocusedElement.focus();
        }
      }
      lastFocusedElement = null;
    }
  }

  function mostrarToast(mensagem, tipo = 'info', duracao = 4600) {
    if (!dom.toastContainer) return;
    const tipos = {
      success: 'i-check',
      error: 'i-alert',
      warning: 'i-alert',
      info: 'i-message'
    };
    const icone = tipos[tipo] || tipos.info;
    const toast = document.createElement('div');
    toast.className = `toast toast-${tipo}`;
    toast.setAttribute('role', tipo === 'error' ? 'alert' : 'status');
    toast.dataset.toastId = String(++toastSequence);
    toast.innerHTML = `
      <svg class="icon toast-icon" aria-hidden="true"><use href="#${icone}"></use></svg>
      <div class="toast-text"></div>
      <button class="toast-close" type="button" aria-label="Fechar aviso">
        <svg class="icon" aria-hidden="true"><use href="#i-x"></use></svg>
      </button>`;
    const texto = toast.querySelector('.toast-text');
    if (texto) texto.textContent = mensagem;

    const remover = () => {
      if (!toast.isConnected) return;
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(5px)';
      toast.style.transition = 'opacity .16s ease, transform .16s ease';
      window.setTimeout(() => toast.remove(), 170);
    };
    const fechar = toast.querySelector('.toast-close');
    if (fechar) fechar.addEventListener('click', remover);
    dom.toastContainer.appendChild(toast);

    const atuais = Array.from(dom.toastContainer.children);
    if (atuais.length > 4) {
      atuais.slice(0, atuais.length - 4).forEach((item) => item.remove());
    }
    if (duracao > 0) {
      window.setTimeout(remover, duracao);
    }
  }

  function definirAlerta(el, mensagem, tipo = 'error') {
    if (!el) return;
    if (!mensagem) {
      el.hidden = true;
      el.textContent = '';
      return;
    }
    const classes = { error: '', success: 'success', warning: 'warning' };
    const icone = tipo === 'success' ? 'i-check' : 'i-alert';
    el.hidden = false;
    el.className = `form-alert ${classes[tipo] || ''}`.trim();
    el.innerHTML = `<svg class="icon" aria-hidden="true"><use href="#${icone}"></use></svg><span></span>`;
    const span = el.querySelector('span');
    if (span) span.textContent = mensagem;
  }

  function esconderAlerta(el) {
    if (!el) return;
    el.hidden = true;
    el.textContent = '';
  }

  function prepararModalConfirmacao(opcoes = {}) {
    dom.confirmEyebrow.textContent = opcoes.eyebrow || 'ConfirmaÃ§Ã£o';
    dom.confirmTitle.textContent = opcoes.title || 'Tem certeza?';
    dom.confirmMessage.textContent = opcoes.message || '';
    dom.btnCancelConfirm.hidden = opcoes.showCancel === false;
    dom.btnConfirmAction.textContent = opcoes.confirmLabel || 'Confirmar';
    dom.btnConfirmAction.className = opcoes.tone === 'primary' ? 'btn btn-primary' : 'btn btn-danger';
    confirmCallback = typeof opcoes.onConfirm === 'function' ? opcoes.onConfirm : null;
    abrirModal('modalConfirm', { focus: opcoes.showCancel === false ? dom.btnConfirmAction : dom.btnCancelConfirm });
  }

  function abrirAlerta(titulo, mensagem) {
    prepararModalConfirmacao({
      eyebrow: 'AtenÃ§Ã£o',
      title: titulo,
      message: mensagem,
      confirmLabel: 'Entendi',
      tone: 'primary',
      showCancel: false,
      onConfirm: null
    });
  }

  function abrirFormularioLead(leadId = null) {
    renderSelectNichos();
    esconderAlerta(dom.leadFormAlert);
    const lead = leadId ? obterLeadPorId(leadId) : null;

    if (lead) {
      dom.leadId.value = lead.id;
      dom.leadEmpresa.value = lead.empresa || '';
      dom.leadNicho.value = lead.nichoId;
      dom.leadCidade.value = lead.cidade || DEFAULT_CITY;
      dom.leadTelefone.value = lead.telefone || '';
      dom.leadSemSite.checked = Boolean(lead.semSite);
      dom.leadObservacao.value = lead.observacao || '';
      dom.leadStatus.value = lead.status;
      dom.leadStatusField.hidden = false;
      dom.leadModalEyebrow.textContent = 'Atualizar cadastro';
      dom.leadModalTitle.textContent = 'Editar Lead';
      const span = dom.btnSaveLead.querySelector('span');
      if (span) span.textContent = 'Salvar AlteraÃ§Ãµes';
      abrirModal('modalLead', { focus: dom.leadEmpresa });
      return;
    }

    dom.leadForm.reset();
    dom.leadId.value = '';
    dom.leadCidade.value = DEFAULT_CITY;
    dom.leadSemSite.checked = true;
    dom.leadStatus.value = 'pendente';
    dom.leadStatusField.hidden = true;
    dom.leadObservacao.value = '';
    const nichoFiltrado = dom.nicheFilter.value;
    const nichoInicial = state.nichos.some((nicho) => nicho.id === nichoFiltrado)
      ? nichoFiltrado
      : (state.nichos[0] ? state.nichos[0].id : '');
    dom.leadNicho.value = nichoInicial;
    dom.leadModalEyebrow.textContent = 'Cadastro manual';
    dom.leadModalTitle.textContent = 'Novo Lead';
    const span = dom.btnSaveLead.querySelector('span');
    if (span) span.textContent = 'Salvar Lead';
    abrirModal('modalLead', { focus: dom.leadEmpresa });
  }

  function encontrarLeadPorTelefone(telefone, ignorarId = '') {
    const chave = formatarTelefoneWhatsApp(telefone);
    if (!chave) return null;
    return state.leads.find((lead) => lead.id !== ignorarId && formatarTelefoneWhatsApp(lead.telefone) === chave) || null;
  }

  function salvarLeadFormulario(evento) {
    evento.preventDefault();
    esconderAlerta(dom.leadFormAlert);
    const idExistente = dom.leadId.value.trim();
    const empresa = dom.leadEmpresa.value.trim().replace(/\s+/g, ' ');
    const nichoId = dom.leadNicho.value;
    const cidade = dom.leadCidade.value.trim().replace(/\s+/g, ' ');
    const telefone = dom.leadTelefone.value.trim();
    const observacao = dom.leadObservacao.value.trim();
    const semSite = dom.leadSemSite.checked;

    if (!empresa) {
      definirAlerta(dom.leadFormAlert, 'Informe o nome da empresa para salvar o lead.');
      dom.leadEmpresa.focus();
      return;
    }
    if (!state.nichos.some((nicho) => nicho.id === nichoId)) {
      definirAlerta(dom.leadFormAlert, 'Selecione um nicho vÃ¡lido.');
      dom.leadNicho.focus();
      return;
    }
    if (!cidade) {
      definirAlerta(dom.leadFormAlert, 'Informe a cidade do lead.');
      dom.leadCidade.focus();
      return;
    }
    if (!telefone) {
      definirAlerta(dom.leadFormAlert, 'Informe o nÃºmero de WhatsApp com DDD.');
      dom.leadTelefone.focus();
      return;
    }
    if (!telefoneValido(telefone)) {
      definirAlerta(dom.leadFormAlert, 'Telefone invÃ¡lido. Informe DDD + nÃºmero, com 10 ou 11 dÃ­gitos (ex.: 19 99999-9999).');
      dom.leadTelefone.focus();
      return;
    }

    const duplicado = encontrarLeadPorTelefone(telefone, idExistente);
    if (duplicado) {
      definirAlerta(dom.leadFormAlert, `Este WhatsApp jÃ¡ estÃ¡ na base acumulada para â€œ${duplicado.empresa}â€. NÃ£o Ã© possÃ­vel cadastrar o mesmo nÃºmero duas vezes.`);
      dom.leadTelefone.focus();
      dom.leadTelefone.select();
      return;
    }

    let mensagemSucesso = '';
    if (idExistente) {
      const lead = obterLeadPorId(idExistente);
      if (!lead) {
        definirAlerta(dom.leadFormAlert, 'Este lead nÃ£o foi encontrado. Feche esta janela e tente novamente.');
        return;
      }
      lead.empresa = empresa;
      lead.nichoId = nichoId;
      lead.cidade = cidade;
      lead.telefone = telefone;
      lead.semSite = semSite;
      lead.observacao = observacao;
      lead.status = STATUS_VALUES.includes(dom.leadStatus.value) ? dom.leadStatus.value : lead.status;
      mensagemSucesso = 'Lead atualizado com sucesso.';
    } else {
      const novoLead = {
        id: gerarId('lead'),
        empresa,
        nichoId,
        cidade,
        telefone,
        semSite,
        status: 'pendente',
        dataCadastro: new Date().toISOString(),
        dataEnvio: null,
        observacao
      };
      state.leads.push(novoLead);
      mensagemSucesso = 'Lead cadastrado e salvo na base acumulada.';
    }

    const salvou = salvarEstado();
    fecharModal('modalLead');
    renderTudo();
    mostrarToast(salvou ? mensagemSucesso : `${mensagemSucesso} NÃ£o foi possÃ­vel persistir no navegador.`, salvou ? 'success' : 'warning', 5000);
  }

  function abrirGoogleMapsDoFormulario() {
    const select = dom.leadNicho;
    const nichoTexto = select && select.selectedIndex >= 0 ? select.options[select.selectedIndex].textContent.trim() : 'NegÃ³cios locais';
    const cidade = dom.leadCidade.value.trim() || DEFAULT_CITY;
    const consulta = `${nichoTexto} em ${cidade}`;
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(consulta)}`;
    const janela = window.open(url, '_blank');
    if (janela) {
      try { janela.opener = null; } catch (error) { /* Ignora restriÃ§Ã£o do navegador. */ }
    } else {
      mostrarToast('O navegador bloqueou a nova aba. Permita pop-ups para abrir o Google Maps.', 'warning', 5500);
    }
  }

  function interpolarMensagem(modelo, lead, nicho) {
    const base = typeof modelo === 'string' && modelo.trim() ? modelo : MENSAGEM_FALLBACK;
    return base
      .replace(/\{empresa\}/gi, lead && lead.empresa ? lead.empresa : 'sua empresa')
      .replace(/\{cidade\}/gi, lead && lead.cidade ? lead.cidade : DEFAULT_CITY)
      .replace(/\{link_demo\}/gi, nicho && nicho.linkDemo ? nicho.linkDemo : '')
      .trim();
  }

  function gerarMensagemLead(lead, modo = null) {
    const nicho = obterNichoDoLead(lead);
    const modoFinal = modo === 'direto' || modo === 'seguro' ? modo : state.config.modoEnvio;
    const modelo = modoFinal === 'direto'
      ? (nicho ? nicho.mensagemComLink : MENSAGEM_FALLBACK)
      : (nicho ? nicho.mensagemSegura : MENSAGEM_FALLBACK);
    return interpolarMensagem(modelo, lead, nicho);
  }

  function montarUrlWhatsApp(lead, mensagemFinal) {
    const numeroLimpo = formatarTelefoneWhatsApp(lead.telefone);
    return `https://api.whatsapp.com/send?phone=${numeroLimpo}&text=${encodeURIComponent(mensagemFinal)}`;
  }

  function abrirWhatsAppDoLead(leadId) {
    const lead = obterLeadPorId(leadId);
    if (!lead) {
      mostrarToast('Lead nÃ£o encontrado. Atualize a pÃ¡gina e tente novamente.', 'error');
      return;
    }

    const numeroLimpo = formatarTelefoneWhatsApp(lead.telefone);
    if (numeroLimpo.length !== 12 && numeroLimpo.length !== 13) {
      abrirAlerta(
        'Telefone invÃ¡lido',
        `O WhatsApp de â€œ${lead.empresa}â€ nÃ£o pÃ´de ser aberto porque o telefone informado Ã© invÃ¡lido. Informe DDD + nÃºmero, com 10 ou 11 dÃ­gitos, no botÃ£o Editar.`
      );
      return;
    }

    const mensagemFinal = gerarMensagemLead(lead);
    if (!mensagemFinal) {
      abrirAlerta('Mensagem vazia', 'NÃ£o hÃ¡ uma mensagem configurada para este nicho e modo de envio. Ajuste em â€œEditar Links & Textosâ€.');
      return;
    }

    const url = montarUrlWhatsApp(lead, mensagemFinal);
    const janela = window.open(url, '_blank');
    if (janela) {
      try { janela.opener = null; } catch (error) { /* Ignora restriÃ§Ã£o do navegador. */ }
    } else {
      try {
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        link.remove();
      } catch (error) {
        abrirAlerta('NÃ£o foi possÃ­vel abrir o WhatsApp', 'Permita pop-ups no navegador e tente novamente. A mensagem pode ser copiada pelo botÃ£o â€œVer Textoâ€.');
        return;
      }
    }

    const agora = new Date().toISOString();
    lead.dataEnvio = agora;
    if (lead.status === 'pendente') {
      lead.status = 'enviado';
    }
    const salvou = salvarEstado();
    if (!dom.modalPreview.hidden) fecharModal('modalPreview');
    renderTudo();

    const enviadosHoje = contarEnviadosHoje();
    if (enviadosHoje > DAILY_LIMIT) {
      mostrarToast(`WhatsApp aberto. VocÃª chegou a ${enviadosHoje} envios hoje â€” acima do limite seguro de ${DAILY_LIMIT}. Reduza o ritmo para proteger seu nÃºmero.`, 'warning', 7000);
    } else if (salvou) {
      mostrarToast('WhatsApp aberto e data/hora do envio registrada.', 'success', 4300);
    } else {
      mostrarToast('WhatsApp aberto, mas nÃ£o foi possÃ­vel salvar o registro no navegador.', 'error', 6000);
    }
  }

  function abrirPreviewLead(leadId) {
    const lead = obterLeadPorId(leadId);
    if (!lead) {
      mostrarToast('Lead nÃ£o encontrado. Atualize a pÃ¡gina e tente novamente.', 'error');
      return;
    }
    const nicho = obterNichoDoLead(lead);
    previewLeadId = lead.id;
    dom.previewEyebrow.textContent = `PrÃ©via â€¢ ${nicho ? nicho.nome : 'Geral / Outros'}`;
    dom.previewCompany.textContent = lead.empresa;
    dom.previewPhone.textContent = formatarTelefoneExibicao(lead.telefone);
    dom.previewNiche.textContent = nicho ? nicho.nome : 'Geral / Outros';
    dom.previewMode.textContent = state.config.modoEnvio === 'direto' ? 'Proposta Direta (Com Link)' : '1Âº Contato Seguro (Sem Link)';
    dom.previewMessage.textContent = gerarMensagemLead(lead);
    abrirModal('modalPreview', { focus: dom.btnSendFromPreview });
  }

  async function copiarParaAreaDeTransferencia(texto) {
    if (!texto) return false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(texto);
        return true;
      }
    } catch (error) {
      // Usa o fallback abaixo.
    }
    try {
      const area = document.createElement('textarea');
      area.value = texto;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.left = '-9999px';
      area.style.top = '0';
      document.body.appendChild(area);
      area.focus();
      area.select();
      const copiou = document.execCommand('copy');
      area.remove();
      return copiou;
    } catch (error) {
      console.error('ProspectFlow: falha ao copiar.', error);
      return false;
    }
  }

  async function copiarMensagemPreview() {
    const lead = previewLeadId ? obterLeadPorId(previewLeadId) : null;
    if (!lead) {
      mostrarToast('NÃ£o foi possÃ­vel localizar o lead para copiar a mensagem.', 'error');
      return;
    }
    const texto = gerarMensagemLead(lead);
    const copiou = await copiarParaAreaDeTransferencia(texto);
    if (copiou) {
      mostrarToast('Mensagem copiada para a Ã¡rea de transferÃªncia.', 'success', 3200);
    } else {
      abrirAlerta('NÃ£o foi possÃ­vel copiar', 'Seu navegador bloqueou a cÃ³pia automÃ¡tica. Selecione o texto da prÃ©via manualmente e use Ctrl+C.');
    }
  }

  function alterarModoEnvio(modo) {
    if (modo !== 'seguro' && modo !== 'direto') return;
    if (state.config.modoEnvio === modo) return;
    state.config.modoEnvio = modo;
    const salvou = salvarEstado();
    renderModeSelector();
    if (salvou) {
      mostrarToast(`Modo alterado para ${MODE_LABELS[modo]}.`, 'info', 3400);
    }
  }

  function solicitarExclusaoLead(leadId) {
    const lead = obterLeadPorId(leadId);
    if (!lead) {
      mostrarToast('Lead nÃ£o encontrado.', 'error');
      return;
    }
    prepararModalConfirmacao({
      eyebrow: 'Excluir lead',
      title: 'Excluir permanentemente?',
      message: `O lead â€œ${lead.empresa}â€ serÃ¡ removido da base acumulada.\n\nEsta aÃ§Ã£o nÃ£o pode ser desfeita e nÃ£o afeta planilhas jÃ¡ exportadas.`,
      confirmLabel: 'Excluir lead',
      tone: 'danger',
      onConfirm: () => {
        state.leads = state.leads.filter((item) => item.id !== leadId);
        salvarEstado();
        renderTudo();
        mostrarToast('Lead excluÃ­do da base.', 'success', 3500);
      }
    });
  }

  function solicitarLimpezaDaBase() {
    if (!state.leads.length) {
      mostrarToast('A base jÃ¡ estÃ¡ vazia. Nenhum lead para remover.', 'info');
      return;
    }
    prepararModalConfirmacao({
      eyebrow: 'Zona de perigo',
      title: 'Limpar toda a base de leads?',
      message: `VocÃª estÃ¡ prestes a remover manualmente ${state.leads.length} lead${state.leads.length === 1 ? '' : 's'} da base acumulada.\n\nOs nichos, links, textos e configuraÃ§Ãµes serÃ£o mantidos. Recomendamos baixar uma planilha ou backup antes. Esta aÃ§Ã£o nÃ£o pode ser desfeita.`,
      confirmLabel: 'Limpar base',
      tone: 'danger',
      onConfirm: () => {
        state.leads = [];
        salvarEstado();
        dom.searchInput.value = '';
        dom.nicheFilter.value = '';
        dom.statusFilter.value = '';
        renderTudo();
        mostrarToast('Base de leads limpa manualmente.', 'success', 4000);
      }
    });
  }

  function atualizarObservacaoRapida(leadId, valor) {
    const lead = obterLeadPorId(leadId);
    if (!lead) return;
    if (lead.observacao === valor) return;
    lead.observacao = valor;
    const salvou = salvarEstado(true);
    if (!salvou) {
      mostrarToast('ObservaÃ§Ã£o nÃ£o pÃ´de ser salva no navegador. Use um backup JSON.', 'error', 6000);
    }
  }

  function alterarStatusLead(leadId, status) {
    if (!STATUS_VALUES.includes(status)) return;
    const lead = obterLeadPorId(leadId);
    if (!lead) return;
    lead.status = status;
    salvarEstado();
    renderTudo();
    mostrarToast(`Status atualizado para â€œ${rotuloStatus(status)}â€.`, 'success', 3000);
  }

  function detectarNichoId(textoNicho, nomeEmpresa = '') {
    const nichoTexto = normalizarTexto(textoNicho);
    const alvo = normalizarTexto(`${textoNicho} ${nomeEmpresa}`);

    if (nichoTexto) {
      for (const nicho of state.nichos) {
        const nomeNormalizado = normalizarTexto(nicho.nome);
        if (!nomeNormalizado) continue;
        if (nichoTexto === nomeNormalizado || nichoTexto.includes(nomeNormalizado) || nomeNormalizado.includes(nichoTexto)) {
          return nicho.id;
        }
      }
    }

    for (const nicho of state.nichos) {
      if (nicho.id === 'geral-outros') continue;
      const palavras = Array.isArray(nicho.palavrasChave) ? nicho.palavrasChave : [];
      const padrao = PRESET_NICHES.find((item) => item.id === nicho.id);
      const termos = palavras.length ? palavras : (padrao ? padrao.palavrasChave : []);
      if (termos.some((termo) => {
        const normalizado = normalizarTexto(termo);
        return normalizado && alvo.includes(normalizado);
      })) {
        return nicho.id;
      }
    }

    const geral = state.nichos.find((nicho) => nicho.id === 'geral-outros');
    return geral ? geral.id : state.nichos[0].id;
  }

  function linhaPareceCabecalho(partes) {
    if (!partes || partes.length < 2) return false;
    const primeiro = normalizarTexto(partes[0]);
    const segundo = normalizarTexto(partes[1]);
    return (primeiro === 'nome' || primeiro === 'empresa' || primeiro === 'nome da empresa') &&
      (segundo === 'telefone' || segundo === 'whatsapp' || segundo === 'fone');
  }

  function abrirModalImportacao() {
    dom.importTextarea.value = '';
    dom.importReport.hidden = true;
    dom.importReport.innerHTML = '';
    abrirModal('modalImport', { focus: dom.importTextarea });
  }

  function realizarImportacao() {
    const texto = dom.importTextarea.value;
    if (!texto.trim()) {
      dom.importReport.hidden = false;
      dom.importReport.innerHTML = '<strong>Nada para importar.</strong> Cole pelo menos uma linha no formato <code>Nome; Telefone; Nicho; Cidade</code>.';
      dom.importTextarea.focus();
      return;
    }

    const linhas = texto.split(/\r?\n/);
    const chavesExistentes = new Set(
      state.leads
        .map((lead) => formatarTelefoneWhatsApp(lead.telefone))
        .filter((numero) => numero.length === 12 || numero.length === 13)
    );
    const chavesNovas = new Set();
    const novosLeads = [];
    const erros = [];
    let totalLinhas = 0;
    let duplicados = 0;
    let invalidos = 0;
    let cabecalhoIgnorado = false;

    linhas.forEach((linhaOriginal, indice) => {
      const linha = linhaOriginal.trim();
      if (!linha || linha.startsWith('#')) return;
      totalLinhas += 1;
      let partes = linha.split(';').map((parte) => parte.trim());
      if (partes.length === 1 && linha.includes('\t')) {
        partes = linha.split('\t').map((parte) => parte.trim());
      }
      if (linhaPareceCabecalho(partes)) {
        cabecalhoIgnorado = true;
        return;
      }
      if (partes.length < 2) {
        invalidos += 1;
        erros.push({ linha: indice + 1, texto: 'Formato incompleto. Use Nome; Telefone; Nicho; Cidade.' });
        return;
      }
      if (partes.length > 4) {
        invalidos += 1;
        erros.push({ linha: indice + 1, texto: 'HÃ¡ mais de 4 campos. Remova os pontos e vÃ­rgulas extras.' });
        return;
      }

      const empresa = (partes[0] || '').replace(/\s+/g, ' ').trim();
      const telefone = (partes[1] || '').trim();
      const nichoTexto = (partes[2] || '').trim();
      const cidade = (partes[3] || '').replace(/\s+/g, ' ').trim() || DEFAULT_CITY;

      if (!empresa) {
        invalidos += 1;
        erros.push({ linha: indice + 1, texto: 'O nome da empresa estÃ¡ vazio.' });
        return;
      }
      if (!telefoneValido(telefone)) {
        invalidos += 1;
        erros.push({ linha: indice + 1, texto: `${empresa}: telefone invÃ¡lido. Use DDD + nÃºmero (10 ou 11 dÃ­gitos).` });
        return;
      }

      const chave = formatarTelefoneWhatsApp(telefone);
      if (chavesExistentes.has(chave) || chavesNovas.has(chave)) {
        duplicados += 1;
        erros.push({ linha: indice + 1, texto: `${empresa}: WhatsApp jÃ¡ cadastrado na base.` });
        return;
      }

      chavesNovas.add(chave);
      novosLeads.push({
        id: gerarId('lead'),
        empresa,
        nichoId: detectarNichoId(nichoTexto, empresa),
        cidade,
        telefone,
        semSite: true,
        status: 'pendente',
        dataCadastro: new Date().toISOString(),
        dataEnvio: null,
        observacao: ''
      });
    });

    if (totalLinhas === 0) {
      dom.importReport.hidden = false;
      dom.importReport.innerHTML = '<strong>Nada para importar.</strong> A lista estÃ¡ vazia.';
      return;
    }

    if (novosLeads.length) {
      state.leads.push(...novosLeads);
      salvarEstado();
      renderTudo();
      dom.importTextarea.value = '';
    }

    const partesResumo = [
      `<span class="import-stat ok">${novosLeads.length} importado${novosLeads.length === 1 ? '' : 's'}</span>`,
      `<span class="import-stat dup">${duplicados} duplicado${duplicados === 1 ? '' : 's'}</span>`,
      `<span class="import-stat err">${invalidos} invÃ¡lido${invalidos === 1 ? '' : 's'}</span>`
    ];
    const detalhes = [];
    if (cabecalhoIgnorado) detalhes.push('<li>Linha de cabeÃ§alho detectada e ignorada.</li>');
    const errosVisiveis = erros.slice(0, 50);
    for (const erro of errosVisiveis) {
      detalhes.push(`<li><strong>Linha ${erro.linha}:</strong> ${escaparHTML(erro.texto)}</li>`);
    }
    if (erros.length > 50) {
      detalhes.push(`<li>â€¦ e mais ${erros.length - 50} ocorrÃªncia(s).</li>`);
    }

    dom.importReport.hidden = false;
    dom.importReport.innerHTML = `
      <div class="import-stats">${partesResumo.join('')}</div>
      <div><strong>${totalLinhas}</strong> linha${totalLinhas === 1 ? '' : 's'} analisada${totalLinhas === 1 ? '' : 's'}.${novosLeads.length ? ' A base acumulada foi atualizada.' : ''}</div>
      ${detalhes.length ? `<ul class="import-errors">${detalhes.join('')}</ul>` : '<div style="margin-top:6px;color:#86EFAC;">Tudo certo! Todos os leads vÃ¡lidos foram adicionados.</div>'}
    `;
    dom.importReport.scrollIntoView({ block: 'nearest', behavior: 'smooth' });

    if (novosLeads.length) {
      mostrarToast(`${novosLeads.length} lead${novosLeads.length === 1 ? '' : 's'} importado${novosLeads.length === 1 ? '' : 's'} para a base acumulada.`, 'success', 5000);
    } else if (duplicados && !invalidos) {
      mostrarToast('Nenhum lead novo: todos os nÃºmeros jÃ¡ estavam na base.', 'warning', 5200);
    } else {
      mostrarToast('Nenhum lead foi importado. Confira os detalhes na janela.', 'error', 5200);
    }
  }

  function urlValida(url) {
    try {
      const objeto = new URL(String(url).trim());
      return objeto.protocol === 'http:' || objeto.protocol === 'https:';
    } catch (error) {
      return false;
    }
  }

  function atualizarStatusEditorNichos(mensagem, tipo = 'neutro') {
    if (!dom.nichesSaveStatus) return;
    dom.nichesSaveStatus.textContent = mensagem;
    dom.nichesSaveStatus.style.color = tipo === 'alerta' ? '#FCD34D' : '';
  }

  function renderNichosEditor(idParaAbrir = null) {
    if (!Array.isArray(nichosDraft)) return;
    const algumAberto = $$('.niche-edit[open]', dom.nichesEditor).length > 0;
    dom.nichesEditor.innerHTML = nichosDraft.map((nicho, indice) => {
      const abrir = idParaAbrir
        ? nicho.id === idParaAbrir
        : (!algumAberto && indice === 0);
      return `
        <details class="niche-edit" data-niche-id="${escaparHTML(nicho.id)}"${abrir ? ' open' : ''}>
          <summary>
            <span class="niche-index">${String(indice + 1).padStart(2, '0')}</span>
            <span class="niche-summary-name">${escaparHTML(nicho.nome || 'Nicho sem nome')}</span>
            ${nicho.personalizado ? '<span class="custom-tag">Personalizado</span>' : ''}
            <span class="niche-summary-chevron"><svg class="icon" aria-hidden="true"><use href="#i-chevron-down"></use></svg></span>
          </summary>
          <div class="niche-body">
            <div class="niche-fields">
              <div class="niche-field">
                <label for="niche-nome-${escaparHTML(nicho.id)}">Nome do nicho</label>
                <input id="niche-nome-${escaparHTML(nicho.id)}" type="text" maxlength="100" data-niche-field="nome" value="${escaparHTML(nicho.nome)}" placeholder="Ex.: Pet Shop">
              </div>
              <div class="niche-field">
                <label for="niche-link-${escaparHTML(nicho.id)}">Link demo (URL)</label>
                <input id="niche-link-${escaparHTML(nicho.id)}" type="url" maxlength="600" data-niche-field="linkDemo" value="${escaparHTML(nicho.linkDemo)}" placeholder="https://...">
              </div>
              <div class="niche-field span-2">
                <label for="niche-direto-${escaparHTML(nicho.id)}">Mensagem com link (Proposta Direta)</label>
                <textarea id="niche-direto-${escaparHTML(nicho.id)}" class="message-direct" data-niche-field="mensagemComLink" placeholder="Use {empresa}, {cidade} e {link_demo}.">${escaparHTML(nicho.mensagemComLink)}</textarea>
                <small>VariÃ¡veis: {empresa}, {cidade}, {link_demo}</small>
              </div>
              <div class="niche-field span-2">
                <label for="niche-seguro-${escaparHTML(nicho.id)}">Mensagem segura (1Âº Contato)</label>
                <textarea id="niche-seguro-${escaparHTML(nicho.id)}" data-niche-field="mensagemSegura" placeholder="Use {empresa} e {cidade}.">${escaparHTML(nicho.mensagemSegura)}</textarea>
                <small>VariÃ¡veis: {empresa}, {cidade}</small>
              </div>
            </div>
          </div>
        </details>`;
    }).join('');
  }

  function abrirEditorNichos() {
    nichosDraft = clonarNichos(state.nichos);
    esconderAlerta(dom.nichesFormAlert);
    atualizarStatusEditorNichos('As alteraÃ§Ãµes sÃ£o aplicadas ao salvar.');
    renderNichosEditor();
    abrirModal('modalNiches', { focus: dom.nichesEditor.querySelector('summary') });
  }

  function adicionarNichoPersonalizado() {
    if (!Array.isArray(nichosDraft)) return;
    if (nichosDraft.length >= 20) {
      definirAlerta(dom.nichesFormAlert, 'Limite de 20 nichos atingido. Edite um dos existentes para continuar.');
      return;
    }
    let contador = nichosDraft.length + 1;
    let nome = `Novo Nicho ${contador}`;
    const nomesExistentes = new Set(nichosDraft.map((nicho) => normalizarTexto(nicho.nome)));
    while (nomesExistentes.has(normalizarTexto(nome))) {
      contador += 1;
      nome = `Novo Nicho ${contador}`;
    }
    const novo = {
      id: gerarId('nicho'),
      nome,
      linkDemo: CUSTOM_NICHE.linkDemo,
      mensagemComLink: CUSTOM_NICHE.mensagemComLink,
      mensagemSegura: CUSTOM_NICHE.mensagemSegura,
      palavrasChave: [],
      personalizado: true
    };
    nichosDraft.push(novo);
    renderNichosEditor(novo.id);
    atualizarStatusEditorNichos('Novo nicho adicionado. Salve para confirmar.', 'alerta');
    esconderAlerta(dom.nichesFormAlert);
    const input = dom.nichesEditor.querySelector(`[data-niche-id="${CSS.escape(novo.id)}"] [data-niche-field="nome"]`);
    if (input) {
      input.focus();
      input.select();
    }
  }

  function coletarNichosDoEditor() {
    const cards = $$('.niche-edit', dom.nichesEditor);
    cards.forEach((card) => {
      const id = card.dataset.nicheId;
      const nicho = nichosDraft.find((item) => item.id === id);
      if (!nicho) return;
      const campoNome = card.querySelector('[data-niche-field="nome"]');
      const campoLink = card.querySelector('[data-niche-field="linkDemo"]');
      const campoDireto = card.querySelector('[data-niche-field="mensagemComLink"]');
      const campoSeguro = card.querySelector('[data-niche-field="mensagemSegura"]');
      nicho.nome = campoNome ? campoNome.value.trim() : nicho.nome;
      nicho.linkDemo = campoLink ? campoLink.value.trim() : nicho.linkDemo;
      nicho.mensagemComLink = campoDireto ? campoDireto.value : nicho.mensagemComLink;
      nicho.mensagemSegura = campoSeguro ? campoSeguro.value : nicho.mensagemSegura;
    });
  }

  function focarCampoNichoComErro(card, seletor, mensagem) {
    definirAlerta(dom.nichesFormAlert, mensagem);
    if (card) {
      card.open = true;
      const campo = card.querySelector(seletor);
      if (campo) {
        campo.focus();
        campo.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    }
  }

  function salvarNichosFormulario(evento) {
    evento.preventDefault();
    esconderAlerta(dom.nichesFormAlert);
    coletarNichosDoEditor();

    if (!nichosDraft.length) {
      definirAlerta(dom.nichesFormAlert, 'Ã‰ necessÃ¡rio manter pelo menos um nicho.');
      return;
    }

    const nomesUsados = new Set();
    for (const nicho of nichosDraft) {
      const card = dom.nichesEditor.querySelector(`[data-niche-id="${CSS.escape(nicho.id)}"]`);
      const nomeNormalizado = normalizarTexto(nicho.nome);
      if (!nicho.nome) {
        focarCampoNichoComErro(card, '[data-niche-field="nome"]', 'Todos os nichos precisam de um nome.');
        return;
      }
      if (nomesUsados.has(nomeNormalizado)) {
        focarCampoNichoComErro(card, '[data-niche-field="nome"]', `O nome â€œ${nicho.nome}â€ estÃ¡ repetido. Use um nome diferente para cada nicho.`);
        return;
      }
      nomesUsados.add(nomeNormalizado);
      if (!nicho.linkDemo || !urlValida(nicho.linkDemo)) {
        focarCampoNichoComErro(card, '[data-niche-field="linkDemo"]', `Informe um link demo vÃ¡lido, comeÃ§ando com http:// ou https://, para â€œ${nicho.nome}â€.`);
        return;
      }
      if (!nicho.mensagemComLink.trim()) {
        focarCampoNichoComErro(card, '[data-niche-field="mensagemComLink"]', `A mensagem com link de â€œ${nicho.nome}â€ nÃ£o pode ficar vazia.`);
        return;
      }
      if (!nicho.mensagemSegura.trim()) {
        focarCampoNichoComErro(card, '[data-niche-field="mensagemSegura"]', `A mensagem segura de â€œ${nicho.nome}â€ nÃ£o pode ficar vazia.`);
        return;
      }
    }

    state.nichos = clonarNichos(nichosDraft);
    const salvou = salvarEstado();
    renderTudo();
    fecharModal('modalNiches');
    nichosDraft = null;
    mostrarToast(salvou ? 'Links e textos atualizados com sucesso.' : 'Links e textos atualizados, mas nÃ£o foi possÃ­vel persistir no navegador.', salvou ? 'success' : 'warning', 5000);
  }

  function atualizarResumosNichosAoDigitar(evento) {
    const alvo = evento.target;
    if (!alvo || !alvo.matches('[data-niche-field="nome"]')) return;
    const card = alvo.closest('.niche-edit');
    if (!card) return;
    const resumo = card.querySelector('.niche-summary-name');
    if (resumo) resumo.textContent = alvo.value.trim() || 'Nicho sem nome';
    atualizarStatusEditorNichos('AlteraÃ§Ãµes nÃ£o salvas.', 'alerta');
  }

  function sanitizarCelulaCsv(valor) {
    return String(valor == null ? '' : valor)
      .replace(/\r?\n|\r/g, ' ')
      .replace(/;/g, ',')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function baixarBlob(nomeArquivo, blob) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = nomeArquivo;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1200);
  }

  function obterLeadsParaExportacao(tipo) {
    const base = tipo === 'trabalhados' ? state.leads.filter(leadTrabalhado) : state.leads;
    return ordenarLeadsParaTabela(base);
  }

  function abrirModalCsv() {
    esconderAlerta(dom.csvAlert);
    renderStats();
    abrirModal('modalCsv', { focus: dom.modalCsv.querySelector('[data-export="completa"]') });
  }

  function exportarCsv(tipo) {
    esconderAlerta(dom.csvAlert);
    const leads = obterLeadsParaExportacao(tipo);
    if (!leads.length) {
      definirAlerta(
        dom.csvAlert,
        tipo === 'trabalhados'
          ? 'Ainda nÃ£o hÃ¡ leads enviados ou trabalhados para exportar. A base completa continua salva.'
          : 'A base estÃ¡ vazia. Cadastre ou importe leads antes de baixar a planilha.'
      );
      mostrarToast('NÃ£o hÃ¡ registros para exportar neste recorte.', 'warning', 4300);
      return;
    }

    try {
      const cabecalho = 'Empresa;Nicho;Cidade;Telefone;Tem Site;Status;Data Cadastro;Data Envio WhatsApp;Observacoes';
      const linhas = leads.map((lead) => {
        const nicho = obterNichoDoLead(lead);
        const valores = [
          lead.empresa,
          nicho ? nicho.nome : 'Geral / Outros',
          lead.cidade,
          formatarTelefoneExibicao(lead.telefone),
          lead.semSite ? 'NÃ£o' : 'Sim',
          rotuloStatus(lead.status),
          formatarDataHora(lead.dataCadastro),
          lead.dataEnvio ? formatarDataHora(lead.dataEnvio) : '',
          lead.observacao
        ];
        return valores.map(sanitizarCelulaCsv).join(';');
      });
      const conteudo = `\uFEFF${[cabecalho, ...linhas].join('\r\n')}`;
      const nomeArquivo = tipo === 'trabalhados'
        ? `prospectflow_enviados_trabalhados_${formatarDataCurtaArquivo()}.csv`
        : `prospectflow_base_completa_${formatarDataCurtaArquivo()}.csv`;
      const blob = new Blob([conteudo], { type: 'text/csv;charset=utf-8;' });
      baixarBlob(nomeArquivo, blob);
      fecharModal('modalCsv');
      mostrarToast(`Planilha com ${leads.length} lead${leads.length === 1 ? '' : 's'} baixada. A base continua salva.`, 'success', 5000);
    } catch (error) {
      console.error('ProspectFlow: falha ao gerar CSV.', error);
      definirAlerta(dom.csvAlert, 'NÃ£o foi possÃ­vel gerar a planilha. Tente novamente ou salve um backup JSON.');
      mostrarToast('Falha ao gerar a planilha.', 'error', 5000);
    }
  }

  function salvarBackupJson() {
    try {
      const exportadoEm = new Date().toISOString();
      const payload = {
        app: 'ProspectFlow',
        tipo: 'backup',
        schemaVersion: APP_VERSION,
        chave: STORAGE_KEY,
        exportadoEm,
        totalLeads: state.leads.length,
        dados: state
      };
      const json = JSON.stringify(payload, null, 2);
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      baixarBlob(`prospectflow_backup_${formatarDataArquivo()}.json`, blob);
      mostrarToast('Backup JSON salvo. Guarde o arquivo em local seguro.', 'success', 5000);
    } catch (error) {
      console.error('ProspectFlow: falha ao gerar backup.', error);
      mostrarToast('NÃ£o foi possÃ­vel gerar o backup JSON.', 'error', 5000);
    }
  }

  function prepararRestauracao(payload, nomeArquivo) {
    let base = null;
    try {
      if (!payload || typeof payload !== 'object') {
        throw new Error('ConteÃºdo vazio.');
      }
      if (payload.dados && typeof payload.dados === 'object') {
        base = payload.dados;
      } else if (payload.state && typeof payload.state === 'object') {
        base = payload.state;
      } else {
        base = payload;
      }
      if (!base || !Array.isArray(base.leads)) {
        throw new Error('O arquivo nÃ£o contÃ©m uma lista de leads.');
      }
    } catch (error) {
      mostrarToast('Arquivo de backup invÃ¡lido: nÃ£o foi possÃ­vel encontrar a lista de leads.', 'error', 6500);
      return;
    }

    const estadoRestaurado = normalizarEstado(base);
    pendingRestore = {
      estado: estadoRestaurado,
      nomeArquivo: nomeArquivo || 'backup.json',
      exportadoEm: typeof payload.exportadoEm === 'string' ? payload.exportadoEm : ''
    };

    const dataExportacao = pendingRestore.exportadoEm ? formatarDataHora(pendingRestore.exportadoEm) : 'nÃ£o informada';
    dom.restoreSummary.innerHTML = `
      <strong>${escaparHTML(pendingRestore.nomeArquivo)}</strong>
      <div class="summary-grid">
        <span class="badge">${estadoRestaurado.leads.length} lead${estadoRestaurado.leads.length === 1 ? '' : 's'}</span>
        <span class="badge">${estadoRestaurado.nichos.length} nicho${estadoRestaurado.nichos.length === 1 ? '' : 's'}</span>
        <span class="badge">Exportado em: ${escaparHTML(dataExportacao)}</span>
      </div>
      <div style="margin-top:7px;color:#A1A1AA;">A base atual tem <strong>${state.leads.length}</strong> lead${state.leads.length === 1 ? '' : 's'}.</div>`;
    esconderAlerta(dom.restoreAlert);
    const radioMesclar = dom.modalRestore.querySelector('input[name="restoreMode"][value="merge"]');
    if (radioMesclar) radioMesclar.checked = true;
    abrirModal('modalRestore', { focus: radioMesclar || dom.btnConfirmRestore });
  }

  async function processarArquivoBackup(evento) {
    const input = evento.target;
    const arquivo = input.files && input.files[0] ? input.files[0] : null;
    input.value = '';
    if (!arquivo) return;
    if (arquivo.size > MAX_BACKUP_SIZE) {
      mostrarToast('O arquivo Ã© grande demais para um backup do ProspectFlow (limite de 15 MB).', 'error', 6000);
      return;
    }
    let texto = '';
    try {
      texto = await arquivo.text();
    } catch (error) {
      console.error('ProspectFlow: falha ao ler o arquivo.', error);
      mostrarToast('NÃ£o foi possÃ­vel ler o arquivo selecionado.', 'error', 5500);
      return;
    }
    let payload = null;
    try {
      payload = JSON.parse(texto);
    } catch (error) {
      mostrarToast('JSON invÃ¡lido. Selecione um arquivo de backup exportado pelo ProspectFlow.', 'error', 6500);
      return;
    }
    prepararRestauracao(payload, arquivo.name);
  }

  function mesclarEstadosEstatico(atual, backup) {
    const nichosAtuais = clonarNichos(atual.nichos);
    const idsNichos = new Set(nichosAtuais.map((nicho) => nicho.id));
    for (const nicho of backup.nichos) {
      if (!idsNichos.has(nicho.id)) {
        nichosAtuais.push({
          ...nicho,
          palavrasChave: Array.isArray(nicho.palavrasChave) ? [...nicho.palavrasChave] : []
        });
        idsNichos.add(nicho.id);
      }
    }

    const chavesAtuais = new Set(
      atual.leads
        .map((lead) => formatarTelefoneWhatsApp(lead.telefone))
        .filter((numero) => numero.length === 12 || numero.length === 13)
    );
    const idsAtuais = new Set(atual.leads.map((lead) => lead.id));
    const novos = [];
    let ignorados = 0;

    for (const lead of backup.leads) {
      const chave = formatarTelefoneWhatsApp(lead.telefone);
      const chaveValida = chave.length === 12 || chave.length === 13;
      if ((chaveValida && chavesAtuais.has(chave)) || idsAtuais.has(lead.id)) {
        ignorados += 1;
        continue;
      }
      if (chaveValida) chavesAtuais.add(chave);
      idsAtuais.add(lead.id);
      novos.push({
        ...lead,
        nichoId: idsNichos.has(lead.nichoId) ? lead.nichoId : (idsNichos.has('geral-outros') ? 'geral-outros' : [...idsNichos][0])
      });
    }

    return {
      leads: [...atual.leads, ...novos],
      nichos: nichosAtuais,
      adicionados: novos.length,
      ignorados
    };
  }

  function confirmarRestauracao() {
    if (!pendingRestore) {
      mostrarToast('Nenhum backup foi carregado. Selecione o arquivo novamente.', 'warning');
      return;
    }
    esconderAlerta(dom.restoreAlert);
    const selecionado = dom.modalRestore.querySelector('input[name="restoreMode"]:checked');
    const modo = selecionado ? selecionado.value : 'merge';
    const backup = pendingRestore;

    try {
      if (modo === 'replace') {
        state = normalizarEstado(backup.estado);
        salvarEstado();
        fecharModal('modalRestore');
        pendingRestore = null;
        previewLeadId = null;
        renderTudo();
        mostrarToast(`Backup restaurado: ${state.leads.length} lead${state.leads.length === 1 ? '' : 's'} substituÃ­ram a base anterior.`, 'success', 6000);
        return;
      }

      const resultado = mesclarEstadosEstatico(state, backup.estado);
      state.leads = resultado.leads;
      state.nichos = resultado.nichos;
      salvarEstado();
      fecharModal('modalRestore');
      pendingRestore = null;
      renderTudo();
      const resumo = resultado.ignorados
        ? `${resultado.adicionados} lead${resultado.adicionados === 1 ? '' : 's'} restaurado${resultado.adicionados === 1 ? '' : 's'}; ${resultado.ignorados} jÃ¡ existia${resultado.ignorados === 1 ? '' : 'm'} e nÃ£o foi duplicado.`
        : `${resultado.adicionados} lead${resultado.adicionados === 1 ? '' : 's'} restaurado${resultado.adicionados === 1 ? '' : 's'} para a base acumulada.`;
      mostrarToast(resumo, 'success', 6000);
    } catch (error) {
      console.error('ProspectFlow: falha ao restaurar backup.', error);
      definirAlerta(dom.restoreAlert, 'NÃ£o foi possÃ­vel restaurar este backup. O arquivo pode estar corrompido. Tente novamente.');
      mostrarToast('Falha ao restaurar o backup.', 'error', 5500);
    }
  }

  function tratarCliqueTabela(evento) {
    const botao = evento.target.closest('button[data-action]');
    if (!botao || !dom.leadsTbody.contains(botao)) return;
    const id = botao.dataset.id;
    const acao = botao.dataset.action;
    if (!id) return;
    if (acao === 'preview') abrirPreviewLead(id);
    else if (acao === 'send') abrirWhatsAppDoLead(id);
    else if (acao === 'edit') abrirFormularioLead(id);
    else if (acao === 'delete') solicitarExclusaoLead(id);
  }

  function tratarMudancaTabela(evento) {
    const alvo = evento.target.closest('[data-action]');
    if (!alvo || !dom.leadsTbody.contains(alvo)) return;
    const id = alvo.dataset.id;
    if (!id) return;
    if (alvo.dataset.action === 'obs') {
      atualizarObservacaoRapida(id, alvo.value.trim());
    } else if (alvo.dataset.action === 'status') {
      alterarStatusLead(id, alvo.value);
    }
  }

  function tratarCliqueEstadoVazio(evento) {
    const botao = evento.target.closest('[data-empty-action]');
    if (!botao) return;
    const acao = botao.dataset.emptyAction;
    if (acao === 'new-lead') {
      abrirFormularioLead();
    } else if (acao === 'import') {
      abrirModalImportacao();
    } else if (acao === 'clear-filters') {
      dom.searchInput.value = '';
      dom.nicheFilter.value = '';
      dom.statusFilter.value = '';
      renderTabela();
    }
  }

  function configurarTrapDeFoco(evento) {
    if (evento.key !== 'Tab') return;
    const abertos = modaisAbertos();
    if (!abertos.length) return;
    const modal = abertos[abertos.length - 1].querySelector('.modal');
    if (!modal) return;
    const focaveis = $$(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      modal
    ).filter((elemento) => elemento.offsetParent !== null && !elemento.hidden);
    if (!focaveis.length) return;
    const primeiro = focaveis[0];
    const ultimo = focaveis[focaveis.length - 1];
    const ativo = document.activeElement;
    if (evento.shiftKey && (ativo === primeiro || !modal.contains(ativo))) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && (ativo === ultimo || !modal.contains(ativo))) {
      evento.preventDefault();
      primeiro.focus();
    }
  }

  function configurarEventos() {
    dom.btnNewLead.addEventListener('click', () => abrirFormularioLead());
    dom.btnImport.addEventListener('click', abrirModalImportacao);
    dom.btnEditNiches.addEventListener('click', abrirEditorNichos);
    dom.btnSaveBackup.addEventListener('click', salvarBackupJson);
    dom.btnRestoreBackup.addEventListener('click', () => {
      dom.backupFileInput.value = '';
      dom.backupFileInput.click();
    });
    dom.btnOpenCsv.addEventListener('click', abrirModalCsv);
    dom.btnClearBase.addEventListener('click', solicitarLimpezaDaBase);
    dom.backupFileInput.addEventListener('change', processarArquivoBackup);

    dom.modeSegmented.addEventListener('click', (evento) => {
      const botao = evento.target.closest('.mode-btn');
      if (botao) alterarModoEnvio(botao.dataset.mode);
    });

    dom.leadForm.addEventListener('submit', salvarLeadFormulario);
    dom.btnGoogleMaps.addEventListener('click', abrirGoogleMapsDoFormulario);

    dom.btnDoImport.addEventListener('click', realizarImportacao);
    dom.btnAddNiche.addEventListener('click', adicionarNichoPersonalizado);
    dom.nichesForm.addEventListener('submit', salvarNichosFormulario);
    dom.nichesEditor.addEventListener('input', atualizarResumosNichosAoDigitar);

    dom.modalCsv.addEventListener('click', (evento) => {
      const botao = evento.target.closest('[data-export]');
      if (botao) exportarCsv(botao.dataset.export);
    });

    dom.btnCopyMessage.addEventListener('click', copiarMensagemPreview);
    dom.btnSendFromPreview.addEventListener('click', () => {
      if (previewLeadId) abrirWhatsAppDoLead(previewLeadId);
    });

    dom.btnConfirmAction.addEventListener('click', () => {
      const callback = confirmCallback;
      fecharModal('modalConfirm');
      if (typeof callback === 'function') {
        try {
          callback();
        } catch (error) {
          console.error('ProspectFlow: erro ao executar confirmaÃ§Ã£o.', error);
          mostrarToast('A aÃ§Ã£o foi confirmada, mas ocorreu um erro ao executÃ¡-la.', 'error', 5500);
        }
      }
    });
    dom.btnConfirmRestore.addEventListener('click', confirmarRestauracao);

    dom.searchInput.addEventListener('input', renderTabela);
    dom.nicheFilter.addEventListener('change', renderTabela);
    dom.statusFilter.addEventListener('change', renderTabela);

    dom.leadsTbody.addEventListener('click', tratarCliqueTabela);
    dom.leadsTbody.addEventListener('change', tratarMudancaTabela);
    dom.leadsTbody.addEventListener('keydown', (evento) => {
      if (evento.key === 'Enter' && evento.target.matches('.quick-obs')) {
        evento.preventDefault();
        evento.target.blur();
      }
    });
    dom.emptyState.addEventListener('click', tratarCliqueEstadoVazio);

    document.addEventListener('click', (evento) => {
      const botaoFechar = evento.target.closest('[data-close-modal]');
      if (botaoFechar) {
        evento.preventDefault();
        fecharModal(botaoFechar.dataset.closeModal);
        return;
      }
      if (evento.target.classList && evento.target.classList.contains('modal-backdrop')) {
        fecharModal(evento.target.id);
      }
    });

    document.addEventListener('keydown', (evento) => {
      const abertos = modaisAbertos();
      if (!abertos.length) return;
      if (evento.key === 'Escape') {
        evento.preventDefault();
        fecharModal(abertos[abertos.length - 1].id);
        return;
      }
      configurarTrapDeFoco(evento);
    });

    window.addEventListener('storage', (evento) => {
      if (evento.key !== STORAGE_KEY || !evento.newValue) return;
      try {
        const valor = JSON.parse(evento.newValue);
        state = normalizarEstado(valor);
        renderTudo();
        mostrarToast('A base foi atualizada em outra aba do navegador.', 'info', 4200);
      } catch (error) {
        console.error('ProspectFlow: alteraÃ§Ã£o recebida de outra aba Ã© invÃ¡lida.', error);
      }
    });

    storageListenerReady = true;
  }

  function inicializarAplicacao() {
    state = carregarEstadoInicial();
    configurarEventos();
    renderTudo();

    if (!storageAvailable) {
      mostrarToast('AtenÃ§Ã£o: o armazenamento local estÃ¡ indisponÃ­vel. Salve backups com frequÃªncia.', 'warning', 8000);
    }
    if (corruptedStorageFound) {
      window.setTimeout(() => {
        mostrarToast('A base local anterior estava corrompida. Uma cÃ³pia bruta foi preservada e os modelos padrÃ£o foram carregados.', 'warning', 9000);
      }, 500);
    }
    if (storageListenerReady) {
      console.info('ProspectFlow iniciado. Base acumulada:', state.leads.length, 'lead(s).');
    }
  }

  inicializarAplicacao();
})();