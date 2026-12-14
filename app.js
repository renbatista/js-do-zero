// ============================================================================
// JS do Zero v2 — Aplicação Principal (Offline-First PWA)
// ============================================================================

// ============================================================================
// PARTE 2 ESTADO — Estado centralizado e controle de rolagem por tela
// ============================================================================
const CHAVE_STORAGE = 'js_do_zero_v2_progresso';
const ABAS_VALIDAS = ['trilha', 'aula', 'quiz', 'comandos', 'pratica'];

const estado = {
  abaAtiva: 'trilha',
  aulaAtualId: 'A1',
  quizAulaId: 'A1',
  buscaComando: '',
  filtroPratica: 'todos',
  scrollPorAba: {
    trilha: 0,
    aula: 0,
    quiz: 0,
    comandos: 0,
    pratica: 0
  },
  progresso: {
    aulasConcluidas: [],
    quizRespostas: {},
    completeResolvidos: [],
    praticasFeitas: []
  }
};

let eventoInstalacaoPendente = null;
let workerEmEspera = null;

// ============================================================================
// PARTE 5 PROGRESSO — Persistência segura em localStorage
// ============================================================================
function carregarProgresso() {
  try {
    const salvo = localStorage.getItem(CHAVE_STORAGE);
    if (!salvo) return;
    const dados = JSON.parse(salvo);

    if (Array.isArray(dados.aulasConcluidas)) {
      estado.progresso.aulasConcluidas = dados.aulasConcluidas;
    }
    if (dados.quizRespostas && typeof dados.quizRespostas === 'object') {
      estado.progresso.quizRespostas = dados.quizRespostas;
    }
    if (Array.isArray(dados.completeResolvidos)) {
      estado.progresso.completeResolvidos = dados.completeResolvidos;
    }
    if (Array.isArray(dados.praticasFeitas)) {
      estado.progresso.praticasFeitas = dados.praticasFeitas;
    }
    if (typeof dados.aulaAtualId === 'string' && AULAS.some((a) => a.id === dados.aulaAtualId)) {
      estado.aulaAtualId = dados.aulaAtualId;
    }
    if (typeof dados.quizAulaId === 'string' && AULAS.some((a) => a.id === dados.quizAulaId)) {
      estado.quizAulaId = dados.quizAulaId;
    }
  } catch {
    // Mantém estado padrão caso o armazenamento esteja indisponível ou corrompido
  }
}

function salvarProgresso() {
  try {
    const payload = {
      ...estado.progresso,
      aulaAtualId: estado.aulaAtualId,
      quizAulaId: estado.quizAulaId
    };
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(payload));
  } catch {
    // Ignora falha de cota sem interromper a experiência de estudo
  }
  atualizarResumoCabecalho();
}

function alternarAulaConcluida(aulaId) {
  const lista = estado.progresso.aulasConcluidas;
  const existe = lista.includes(aulaId);
  estado.progresso.aulasConcluidas = existe
    ? lista.filter((id) => id !== aulaId)
    : [...lista, aulaId];
  salvarProgresso();
  renderizarTelaTrilha();
  renderizarTelaAula();
}

function alternarPraticaFeita(praticaId) {
  const lista = estado.progresso.praticasFeitas;
  const existe = lista.includes(praticaId);
  estado.progresso.praticasFeitas = existe
    ? lista.filter((id) => id !== praticaId)
    : [...lista, praticaId];
  salvarProgresso();
  renderizarTelaPratica();
}

function atualizarResumoCabecalho() {
  const el = document.querySelector('#header-progresso');
  if (!el) return;
  const concluidas = estado.progresso.aulasConcluidas.length;
  el.textContent = `${concluidas}/${AULAS.length} aulas concluídas`;
}

// ============================================================================
// UTILITÁRIOS SEGUROS DE DOM
// ============================================================================
function escaparHtml(texto) {
  return String(texto)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function obterTelaElemento(aba) {
  return document.querySelector(`#screen-${aba}`);
}

// ============================================================================
// PARTE 3 TELAS — Navegação independente com preservação de rolagem
// ============================================================================
function trocarAba(novaAba) {
  if (!ABAS_VALIDAS.includes(novaAba) || novaAba === estado.abaAtiva) return;

  // 1. Salva a posição de rolagem da tela atual antes de sair
  const telaAtual = obterTelaElemento(estado.abaAtiva);
  if (telaAtual) {
    estado.scrollPorAba[estado.abaAtiva] = telaAtual.scrollTop;
    telaAtual.classList.remove('is-active');
  }

  // 2. Ativa a nova tela sem alterar a rolagem da página principal
  estado.abaAtiva = novaAba;
  const telaDestino = obterTelaElemento(novaAba);
  if (telaDestino) {
    telaDestino.classList.add('is-active');
    const scrollSalvo = estado.scrollPorAba[novaAba] ?? 0;
    telaDestino.scrollTop = scrollSalvo;
    requestAnimationFrame(() => {
      telaDestino.scrollTop = scrollSalvo;
    });
  }

  // 3. Atualiza botões da barra inferior
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    const ativo = btn.dataset.tab === novaAba;
    btn.classList.toggle('is-active', ativo);
    if (ativo) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  });
}

function abrirAula(aulaId) {
  const scrollAnterior = obterTelaElemento('aula')?.scrollTop ?? 0;
  const mudouAula = estado.aulaAtualId !== aulaId;

  estado.aulaAtualId = aulaId;
  salvarProgresso();
  renderizarTelaAula();
  renderizarTelaTrilha();

  if (mudouAula) {
    estado.scrollPorAba.aula = 0;
  } else {
    estado.scrollPorAba.aula = scrollAnterior;
  }

  trocarAba('aula');
}

function renderizarTelaTrilha() {
  const container = document.querySelector('#conteudo-trilha');
  if (!container) return;

  const concluidas = estado.progresso.aulasConcluidas.length;
  const percentual = Math.round((concluidas / AULAS.length) * 100);
  const totalAcertosQuiz = Object.values(estado.progresso.quizRespostas).filter((r) => r.acertou).length;

  const blocosModulos = MODULOS.map((mod) => {
    const aulasDoModulo = AULAS.filter((a) => a.modulo === mod.id);
    const itensHtml = aulasDoModulo.map((aula) => {
      const feita = estado.progresso.aulasConcluidas.includes(aula.id);
      const atual = estado.aulaAtualId === aula.id;
      return `
        <button type="button" class="aula-item ${atual ? 'is-current' : ''}" data-open-aula="${aula.id}">
          <div>
            <div class="aula-item-meta">Aula ${aula.numero} • ${escaparHtml(aula.tempo)}</div>
            <div class="aula-item-title">${escaparHtml(aula.titulo)}</div>
          </div>
          <span class="badge ${feita ? 'badge-done' : 'badge-todo'}">
            ${feita ? 'Concluída' : 'Estudar'}
          </span>
        </button>
      `;
    }).join('');

    return `
      <div class="modulo-header">
        <h3 class="modulo-title">${escaparHtml(mod.titulo)}</h3>
        <p class="modulo-desc">${escaparHtml(mod.descricao)}</p>
      </div>
      ${itensHtml}
    `;
  }).join('');

  container.innerHTML = `
    <h2 class="section-title">Trilha JS do Zero</h2>
    <p class="section-desc">6 módulos (A–F), 12 aulas práticas e profundas para estudar offline.</p>

    <div class="card">
      <div class="stats-row">
        <strong>Seu progresso geral</strong>
        <span>${percentual}%</span>
      </div>
      <div class="progress-bar-track">
        <div class="progress-bar-fill" style="width: ${percentual}%"></div>
      </div>
      <div class="stats-row">
        <span>Aulas: ${concluidas}/${AULAS.length}</span>
        <span>Quiz: ${totalAcertosQuiz}/${QUIZZES.length} acertos</span>
        <span>PC: ${estado.progresso.praticasFeitas.length}/${PRATICAS_PC.length}</span>
      </div>
    </div>

    ${blocosModulos}
  `;
}

function renderizarTelaAula() {
  const container = document.querySelector('#conteudo-aula');
  if (!container) return;

  const aula = AULAS.find((a) => a.id === estado.aulaAtualId) ?? AULAS[0];
  const concluida = estado.progresso.aulasConcluidas.includes(aula.id);
  const indice = AULAS.findIndex((a) => a.id === aula.id);
  const anterior = AULAS[indice - 1] ?? null;
  const proxima = AULAS[indice + 1] ?? null;

  const opcoesSelect = AULAS.map((a) => `
    <option value="${a.id}" ${a.id === aula.id ? 'selected' : ''}>
      ${a.id} — Aula ${a.numero}: ${escaparHtml(a.titulo)}
    </option>
  `).join('');

  const secoesHtml = aula.secoes.map((sec) => `
    <article class="card lesson-section">
      <h3>${escaparHtml(sec.subtitulo)}</h3>
      <p>${escaparHtml(sec.texto)}</p>
      <pre class="code-block"><code>${escaparHtml(sec.codigo)}</code></pre>
    </article>
  `).join('');

  const pegadinhasHtml = aula.pegadinhas.map((p) => `<li>${escaparHtml(p)}</li>`).join('');
  const errosHtml = aula.errosComuns.map((e) => `<li>${escaparHtml(e)}</li>`).join('');

  let completeHtml = '';
  if (aula.completeCodigo) {
    const jaResolvido = estado.progresso.completeResolvidos.includes(aula.id);
    const c = aula.completeCodigo;
    completeHtml = `
      <div class="complete-box">
        <h4>⚡ Complete o Código (Prática rápida no celular)</h4>
        <p>${escaparHtml(c.enunciado)}</p>
        <pre class="code-block"><code>${escaparHtml(c.codigoAntes)}[ ______ ]${escaparHtml(c.codigoDepois)}</code></pre>
        <div class="complete-input-row">
          <input
            type="text"
            class="text-input"
            id="input-complete-${aula.id}"
            placeholder="Digite o trecho que falta..."
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            value="${jaResolvido ? escaparHtml(c.respostasAceitas[0]) : ''}"
          />
          <button type="button" class="btn btn-primary" data-check-complete="${aula.id}">Verificar</button>
        </div>
        <div id="feedback-complete-${aula.id}">
          ${jaResolvido ? '<div class="feedback-msg feedback-ok">Exercício já concluído! Excelente prática.</div>' : ''}
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="aula-nav-top">
      <select class="select-input" id="select-aula" aria-label="Escolher aula">
        ${opcoesSelect}
      </select>
    </div>

    <h2 class="section-title">Aula ${aula.numero}: ${escaparHtml(aula.titulo)}</h2>
    <p class="section-desc">Módulo ${aula.modulo} • Leitura estimada: ${escaparHtml(aula.tempo)} — ${escaparHtml(aula.resumo)}</p>

    ${secoesHtml}

    <div class="callout">
      <h4>⚠️ Pegadinhas clássicas</h4>
      <ul>${pegadinhasHtml}</ul>
    </div>

    <div class="callout callout-error">
      <h4>🚫 Erros comuns para evitar</h4>
      <ul>${errosHtml}</ul>
    </div>

    ${completeHtml}

    <div class="card">
      <div class="btn-row">
        <button type="button" class="btn ${concluida ? 'btn-success' : 'btn-primary'} btn-full" data-toggle-concluida="${aula.id}">
          ${concluida ? '✓ Aula concluída (desmarcar)' : 'Marcar aula como concluída'}
        </button>
        <button type="button" class="btn btn-secondary btn-full" data-ir-quiz="${aula.id}">
          Fazer Quiz da Aula ${aula.id}
        </button>
      </div>
      <div class="btn-row">
        ${anterior ? `<button type="button" class="btn btn-secondary" data-open-aula="${anterior.id}">← Aula ${anterior.numero}</button>` : ''}
        ${proxima ? `<button type="button" class="btn btn-secondary" data-open-aula="${proxima.id}">Aula ${proxima.numero} →</button>` : ''}
      </div>
    </div>
  `;
}

function verificarCompleteCodigo(aulaId) {
  const aula = AULAS.find((a) => a.id === aulaId);
  if (!aula || !aula.completeCodigo) return;

  const input = document.querySelector(`#input-complete-${aulaId}`);
  const feedback = document.querySelector(`#feedback-complete-${aulaId}`);
  if (!input || !feedback) return;

  const normalizar = (str) => str.trim().replace(/\s+/g, ' ');
  const digitado = normalizar(input.value);
  const aceitas = aula.completeCodigo.respostasAceitas.map(normalizar);

  if (aceitas.includes(digitado)) {
    if (!estado.progresso.completeResolvidos.includes(aulaId)) {
      estado.progresso.completeResolvidos = [...estado.progresso.completeResolvidos, aulaId];
      salvarProgresso();
    }
    feedback.innerHTML = '<div class="feedback-msg feedback-ok">Correto! Você dominou esse trecho de código.</div>';
  } else {
    feedback.innerHTML = `<div class="feedback-msg feedback-err">Ainda não bateu. Dica: ${escaparHtml(aula.completeCodigo.dica)}</div>`;
  }
}

// ============================================================================
// PARTE 4 QUIZ — Quiz filtrado por aula com explicação de acerto e erro
// ============================================================================
function renderizarTelaQuiz() {
  const container = document.querySelector('#conteudo-quiz');
  if (!container) return;

  const perguntas = QUIZZES.filter((q) => q.aulaId === estado.quizAulaId);
  const respondidas = perguntas.filter((q) => Boolean(estado.progresso.quizRespostas[q.id]));
  const acertos = respondidas.filter((q) => estado.progresso.quizRespostas[q.id].acertou).length;

  const opcoesSelect = AULAS.map((a) => `
    <option value="${a.id}" ${a.id === estado.quizAulaId ? 'selected' : ''}>
      ${a.id} — Aula ${a.numero}: ${escaparHtml(a.titulo)}
    </option>
  `).join('');

  const cardsPerguntas = perguntas.map((q, idx) => {
    const respostaSalva = estado.progresso.quizRespostas[q.id];
    const botoesOpcoes = q.opcoes.map((textoOpcao, i) => {
      let classe = '';
      if (respostaSalva) {
        if (i === q.correta) classe = 'is-correct';
        else if (i === respostaSalva.indiceEscolhido) classe = 'is-wrong';
      }
      return `
        <button
          type="button"
          class="quiz-option ${classe}"
          data-quiz-id="${q.id}"
          data-opcao-index="${i}"
          ${respostaSalva ? 'disabled' : ''}
        >
          ${escaparHtml(textoOpcao)}
        </button>
      `;
    }).join('');

    let feedbackHtml = '';
    if (respostaSalva) {
      const ok = respostaSalva.acertou;
      const textoExplicacao = ok ? q.explicacaoAcerto : q.explicacaoErro;
      feedbackHtml = `
        <div class="feedback-msg ${ok ? 'feedback-ok' : 'feedback-err'}">
          <strong>${ok ? 'Acertou!' : 'Não foi dessa vez.'}</strong> ${escaparHtml(textoExplicacao)}
        </div>
      `;
    }

    return `
      <article class="card">
        <div class="aula-item-meta">Pergunta ${idx + 1} de ${perguntas.length} • Aula ${q.aulaId}</div>
        <h3 style="margin: 4px 0 12px; font-size: 1rem;">${escaparHtml(q.pergunta)}</h3>
        ${botoesOpcoes}
        ${feedbackHtml}
      </article>
    `;
  }).join('');

  container.innerHTML = `
    <h2 class="section-title">Quiz por Aula</h2>
    <p class="section-desc">48 perguntas no total (4 por aula) com explicação imediata de acerto e erro.</p>

    <div class="card">
      <label for="select-quiz-aula" class="aula-item-meta" style="display:block; margin-bottom:6px;">
        Filtrar quiz pela aula:
      </label>
      <select class="select-input" id="select-quiz-aula">
        ${opcoesSelect}
      </select>
      <div class="stats-row" style="margin-top:12px;">
        <span>Respondidas: ${respondidas.length}/${perguntas.length}</span>
        <strong>Acertos: ${acertos}/${perguntas.length}</strong>
      </div>
      ${respondidas.length > 0 ? `
        <div class="btn-row">
          <button type="button" class="btn btn-secondary btn-full" data-reset-quiz="${estado.quizAulaId}">
            Refazer Quiz desta Aula
          </button>
        </div>
      ` : ''}
    </div>

    ${cardsPerguntas}
  `;
}

function responderPerguntaQuiz(quizId, indiceEscolhido) {
  const pergunta = QUIZZES.find((q) => q.id === quizId);
  if (!pergunta || estado.progresso.quizRespostas[quizId]) return;

  const telaQuiz = obterTelaElemento('quiz');
  const scrollAntes = telaQuiz ? telaQuiz.scrollTop : 0;

  estado.progresso.quizRespostas[quizId] = {
    indiceEscolhido,
    acertou: indiceEscolhido === pergunta.correta
  };
  salvarProgresso();
  renderizarTelaQuiz();
  renderizarTelaTrilha();

  if (telaQuiz) {
    telaQuiz.scrollTop = scrollAntes;
  }
}

function refazerQuizAula(aulaId) {
  const idsDaAula = QUIZZES.filter((q) => q.aulaId === aulaId).map((q) => q.id);
  idsDaAula.forEach((id) => {
    delete estado.progresso.quizRespostas[id];
  });
  salvarProgresso();
  renderizarTelaQuiz();
  renderizarTelaTrilha();
}

// ============================================================================
// TELA DE COMANDOS (18 comandos buscáveis)
// ============================================================================
function renderizarTelaComandos() {
  const container = document.querySelector('#conteudo-comandos');
  if (!container) return;

  const termo = estado.buscaComando.trim().toLowerCase();
  const filtrados = COMANDOS.filter((cmd) => {
    if (!termo) return true;
    const alvo = `${cmd.nome} ${cmd.categoria} ${cmd.sintaxe} ${cmd.descricao}`.toLowerCase();
    return alvo.includes(termo);
  });

  const listaHtml = filtrados.length > 0
    ? filtrados.map((cmd) => `
        <article class="card">
          <div class="cmd-header">
            <h3 class="cmd-name">${escaparHtml(cmd.nome)}</h3>
            <span class="badge badge-todo">${escaparHtml(cmd.categoria)}</span>
          </div>
          <code class="cmd-syntax">${escaparHtml(cmd.sintaxe)}</code>
          <p style="margin: 0 0 10px; font-size: 0.88rem;">${escaparHtml(cmd.descricao)}</p>
          <pre class="code-block"><code>${escaparHtml(cmd.exemplo)}</code></pre>
        </article>
      `).join('')
    : '<div class="card"><p style="margin:0;">Nenhum comando encontrado para essa busca.</p></div>';

  // Preserva o input se já existir para não perder o foco durante a digitação
  const listaContainer = container.querySelector('#lista-comandos');
  if (listaContainer) {
    listaContainer.innerHTML = listaHtml;
    const contador = container.querySelector('#contador-comandos');
    if (contador) contador.textContent = `${filtrados.length} de ${COMANDOS.length} comandos`;
    return;
  }

  container.innerHTML = `
    <h2 class="section-title">Dicionário de Comandos</h2>
    <p class="section-desc">Consulta rápida offline com os 18 comandos essenciais de JavaScript moderno.</p>

    <div class="card">
      <input
        type="search"
        class="text-input"
        id="input-busca-comando"
        placeholder="Buscar comando (ex: map, fetch, ??, const)..."
        value="${escaparHtml(estado.buscaComando)}"
        aria-label="Buscar comando"
      />
      <div class="stats-row" style="margin-top:8px;">
        <span id="contador-comandos">${filtrados.length} de ${COMANDOS.length} comandos</span>
      </div>
    </div>

    <div id="lista-comandos">${listaHtml}</div>
  `;
}

// ============================================================================
// TELA PRÁTICA NO PC (18 exercícios: 6 iniciante, 6 intermediário, 6 avançado)
// ============================================================================
function renderizarTelaPratica() {
  const container = document.querySelector('#conteudo-pratica');
  if (!container) return;

  const niveis = [
    { id: 'todos', rotulo: 'Todos (18)' },
    { id: 'iniciante', rotulo: 'Iniciante (6)' },
    { id: 'intermediario', rotulo: 'Intermediário (6)' },
    { id: 'avancado', rotulo: 'Avançado (6)' }
  ];

  const chipsHtml = niveis.map((n) => `
    <button type="button" class="chip ${estado.filtroPratica === n.id ? 'is-active' : ''}" data-filtro-pratica="${n.id}">
      ${n.rotulo}
    </button>
  `).join('');

  const listaFiltrada = estado.filtroPratica === 'todos'
    ? PRATICAS_PC
    : PRATICAS_PC.filter((p) => p.nivel === estado.filtroPratica);

  const rotuloNivel = {
    iniciante: 'Iniciante',
    intermediario: 'Intermediário',
    avancado: 'Avançado'
  };

  const cardsHtml = listaFiltrada.map((ex) => {
    const feita = estado.progresso.praticasFeitas.includes(ex.id);
    return `
      <article class="card">
        <div class="cmd-header">
          <span class="badge badge-level-${ex.nivel}">${rotuloNivel[ex.nivel]}</span>
          <span class="aula-item-meta">${escaparHtml(ex.modulo)} • ${ex.id}</span>
        </div>
        <h3 style="margin: 6px 0 8px; font-size: 1rem;">${escaparHtml(ex.titulo)}</h3>
        <p style="margin: 0 0 12px; font-size: 0.9rem; color: var(--text);">${escaparHtml(ex.enunciado)}</p>
        <button type="button" class="btn btn-primary btn-full" data-copiar-enunciado="${ex.id}" style="margin-bottom: 8px;">
          Copiar enunciado
        </button>
        <p class="copia-feedback" data-copia-feedback="${ex.id}" aria-live="polite" style="margin: 0 0 8px; font-size: 0.85rem; min-height: 1em;"></p>
        <button type="button" class="btn ${feita ? 'btn-success' : 'btn-secondary'} btn-full" data-toggle-pratica="${ex.id}">
          ${feita ? '✓ Praticado no PC' : 'Marcar como praticado no PC'}
        </button>
      </article>
    `;
  }).join('');

  container.innerHTML = `
    <h2 class="section-title">Prática no PC</h2>
    <p class="section-desc">18 desafios só com enunciado para você programar do zero no Antigravity, sem solução pronta. Nos exercícios de lógica em arquivo .js, rode pelo Code Runner e ative Run in Terminal quando precisar digitar; nos exercícios de página, abra o HTML no navegador.</p>
    <div class="filter-chips">${chipsHtml}</div>
    ${cardsHtml}
  `;
}

// Copia o enunciado com alternativas: a Clipboard API falha em alguns
// navegadores/contextos (permissão, iframe, app instalado), então caímos
// para o método antigo de seleção e, em último caso, mostramos o texto
// selecionado para a pessoa copiar segurando o dedo.
async function copiarTexto(texto) {
  if (window.isSecureContext && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(texto);
      return true;
    } catch {
      // Sem permissão de área de transferência: tenta o método antigo.
    }
  }

  const area = document.createElement('textarea');
  area.value = texto;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.top = '0';
  area.style.left = '0';
  area.style.fontSize = '16px'; // evita zoom automático no celular
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.focus();
  area.select();
  area.setSelectionRange(0, texto.length);

  let copiou = false;
  try {
    copiou = document.execCommand('copy');
  } catch {
    copiou = false;
  }
  area.remove();
  return copiou;
}

async function copiarEnunciado(praticaId, botao) {
  const ex = PRATICAS_PC.find((p) => p.id === praticaId);
  if (!ex) return;

  const texto = `${ex.titulo}\n\n${ex.enunciado}`;
  const feedback = document.querySelector(`[data-copia-feedback="${praticaId}"]`);
  const rotuloOriginal = botao.textContent;

  if (await copiarTexto(texto)) {
    botao.textContent = '✓ Enunciado copiado';
    if (feedback) feedback.textContent = 'Pronto, é só colar no seu editor.';
    setTimeout(() => { botao.textContent = rotuloOriginal; }, 2000);
    return;
  }

  // Último recurso: texto visível e já selecionado para copiar manualmente.
  if (feedback) {
    feedback.innerHTML = '';
    const aviso = document.createElement('span');
    aviso.textContent = 'Não deu para copiar automático aqui. Segure o texto abaixo e copie:';
    const area = document.createElement('textarea');
    area.value = texto;
    area.readOnly = true;
    area.rows = 5;
    area.style.width = '100%';
    area.style.marginTop = '6px';
    area.style.fontSize = '16px';
    feedback.append(aviso, area);
    area.focus();
    area.select();
    area.setSelectionRange(0, texto.length);
  }
}

// ============================================================================
// EVENTOS GLOBAIS (DELEGAÇÃO) E PWA (SERVICE WORKER + INSTALAÇÃO)
// ============================================================================
function configurarEventos() {
  // Navegação por abas
  document.querySelector('.tab-bar')?.addEventListener('click', (event) => {
    const btn = event.target.closest('.tab-btn');
    if (!btn) return;
    trocarAba(btn.dataset.tab);
  });

  // Salva rolagem continuamente em cada tela independente
  ABAS_VALIDAS.forEach((aba) => {
    const tela = obterTelaElemento(aba);
    if (!tela) return;
    tela.addEventListener('scroll', () => {
      if (estado.abaAtiva === aba) {
        estado.scrollPorAba[aba] = tela.scrollTop;
      }
    }, { passive: true });
  });

  // Delegação de cliques dentro das telas
  document.querySelector('#screens-viewport')?.addEventListener('click', (event) => {
    const btnAula = event.target.closest('[data-open-aula]');
    if (btnAula) {
      abrirAula(btnAula.dataset.openAula);
      return;
    }

    const btnConcluida = event.target.closest('[data-toggle-concluida]');
    if (btnConcluida) {
      alternarAulaConcluida(btnConcluida.dataset.toggleConcluida);
      return;
    }

    const btnIrQuiz = event.target.closest('[data-ir-quiz]');
    if (btnIrQuiz) {
      estado.quizAulaId = btnIrQuiz.dataset.irQuiz;
      salvarProgresso();
      renderizarTelaQuiz();
      estado.scrollPorAba.quiz = 0;
      trocarAba('quiz');
      return;
    }

    const btnComplete = event.target.closest('[data-check-complete]');
    if (btnComplete) {
      verificarCompleteCodigo(btnComplete.dataset.checkComplete);
      return;
    }

    const btnQuizOpcao = event.target.closest('[data-quiz-id]');
    if (btnQuizOpcao) {
      responderPerguntaQuiz(btnQuizOpcao.dataset.quizId, Number(btnQuizOpcao.dataset.opcaoIndex));
      return;
    }

    const btnResetQuiz = event.target.closest('[data-reset-quiz]');
    if (btnResetQuiz) {
      refazerQuizAula(btnResetQuiz.dataset.resetQuiz);
      return;
    }

    const btnFiltroPratica = event.target.closest('[data-filtro-pratica]');
    if (btnFiltroPratica) {
      estado.filtroPratica = btnFiltroPratica.dataset.filtroPratica;
      renderizarTelaPratica();
      return;
    }

    const btnCopiar = event.target.closest('[data-copiar-enunciado]');
    if (btnCopiar) {
      copiarEnunciado(btnCopiar.dataset.copiarEnunciado, btnCopiar);
      return;
    }

    const btnPratica = event.target.closest('[data-toggle-pratica]');
    if (btnPratica) {
      alternarPraticaFeita(btnPratica.dataset.togglePratica);
    }
  });

  // Selects e busca
  document.querySelector('#screens-viewport')?.addEventListener('change', (event) => {
    if (event.target.id === 'select-aula') {
      abrirAula(event.target.value);
    } else if (event.target.id === 'select-quiz-aula') {
      estado.quizAulaId = event.target.value;
      salvarProgresso();
      renderizarTelaQuiz();
    }
  });

  document.querySelector('#screens-viewport')?.addEventListener('input', (event) => {
    if (event.target.id === 'input-busca-comando') {
      estado.buscaComando = event.target.value;
      renderizarTelaComandos();
    }
  });

  // Status online / offline
  const atualizarConexao = () => {
    const pill = document.querySelector('#status-conexao');
    if (!pill) return;
    const online = navigator.onLine;
    pill.textContent = online ? 'Online' : 'Offline';
    pill.classList.toggle('is-offline', !online);
  };
  window.addEventListener('online', atualizarConexao);
  window.addEventListener('offline', atualizarConexao);
  atualizarConexao();
}

function configurarPWA() {
  const btnInstalar = document.querySelector('#btn-instalar');
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    eventoInstalacaoPendente = event;
    btnInstalar?.classList.remove('hidden');
  });

  btnInstalar?.addEventListener('click', async () => {
    if (!eventoInstalacaoPendente) return;
    eventoInstalacaoPendente.prompt();
    await eventoInstalacaoPendente.userChoice;
    eventoInstalacaoPendente = null;
    btnInstalar.classList.add('hidden');
  });

  const bannerAtualizacao = document.querySelector('#update-banner');
  const btnAtualizarSw = document.querySelector('#btn-atualizar-sw');

  btnAtualizarSw?.addEventListener('click', () => {
    if (workerEmEspera) {
      workerEmEspera.postMessage({ type: 'SKIP_WAITING' });
    }
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
      try {
        const registro = await navigator.serviceWorker.register('./sw.js');

        const mostrarBannerSeEsperando = (worker) => {
          workerEmEspera = worker;
          bannerAtualizacao?.classList.remove('hidden');
        };

        if (registro.waiting) {
          mostrarBannerSeEsperando(registro.waiting);
        }

        registro.addEventListener('updatefound', () => {
          const novoWorker = registro.installing;
          if (!novoWorker) return;
          novoWorker.addEventListener('statechange', () => {
            if (novoWorker.state === 'installed' && navigator.serviceWorker.controller) {
              mostrarBannerSeEsperando(novoWorker);
            }
          });
        });

        let recarregando = false;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (recarregando) return;
          recarregando = true;
          window.location.reload();
        });
      } catch {
        // Service Worker indisponível neste contexto (ex: file://)
      }
    });
  }
}

function inicializarApp() {
  carregarProgresso();
  atualizarResumoCabecalho();
  renderizarTelaTrilha();
  renderizarTelaAula();
  renderizarTelaQuiz();
  renderizarTelaComandos();
  renderizarTelaPratica();
  configurarEventos();
  configurarPWA();

  // Suporte aos shortcuts do manifest (#aula, #quiz)
  const hash = window.location.hash.replace('#', '');
  if (ABAS_VALIDAS.includes(hash)) {
    trocarAba(hash);
  }
}

document.addEventListener('DOMContentLoaded', inicializarApp);
