// ════════════════════════════════════════════
//  SOS CARNAÚBA – script.js
// ════════════════════════════════════════════

// ── MAPA INTERATIVO ──────────────────────────
const infoEstados = {
  PI: {
    nome: '🌴 Piauí – O Coração dos Carnaubais',
    texto: 'O Piauí é o <strong>maior produtor de cera de carnaúba do mundo</strong>, respondendo por cerca de 60% da produção nacional. Os carnaubais piauienses se estendem pelas planícies dos rios Parnaíba, Poti e Longá. Municípios como Parnaíba, Buriti dos Lopes e Luzilândia são referências nacionais na exploração sustentável da palmeira.'
  },
  CE: {
    nome: '🌿 Ceará – Tradição e Diversidade',
    texto: 'O Ceará é o <strong>segundo maior produtor de cera de carnaúba</strong> do Brasil. Os carnaubais cearenses concentram-se nas regiões do Vale do Jaguaribe e nas planícies litorâneas. Além da cera, o estado tem tradição forte no artesanato com palha de carnaúba.'
  },
  RN: {
    nome: '🌱 Rio Grande do Norte – Carnaubais Costeiros',
    texto: 'O RN apresenta <strong>carnaubais expressivos</strong> no litoral e nas baixadas úmidas do interior. A produção de cera e artesanato complementa a economia rural de muitos municípios potiguar.'
  },
  MA: {
    nome: '🌾 Maranhão – Carnaubais do Oeste',
    texto: 'O Maranhão possui <strong>carnaubais significativos</strong> na porção ocidental do estado, especialmente nas baixadas costeiras e nas margens de rios. A carnaúba complementa o ecossistema de transição entre cerrado e caatinga.'
  },
  BA: {
    nome: '🌳 Bahia – Ocorrência Pontual',
    texto: 'Na Bahia, a carnaúba ocorre de forma <strong>mais esparsa e localizada</strong>, principalmente nas regiões de transição entre a caatinga e outras fitofisionomias, no norte e oeste baiano.'
  },
  PE: {
    nome: '🌿 Pernambuco – Sertão e Caatinga',
    texto: 'Pernambuco tem <strong>ocorrências pontuais</strong> de carnaúba, principalmente no Sertão. A planta integra o ecossistema da caatinga e tem importância para comunidades rurais locais.'
  },
  PB: {
    nome: '🌱 Paraíba – Sertão Paraibano',
    texto: 'A Paraíba apresenta <strong>ocorrência moderada</strong> de carnaúba, especialmente no Alto Sertão. Comunidades locais utilizam a palmeira para artesanato e consumo.'
  },
  AL: {
    nome: '🌾 Alagoas',
    texto: 'Alagoas possui ocorrência menos expressiva da carnaúba, concentrada em algumas áreas de baixadas úmidas.'
  },
  SE: {
    nome: '🌿 Sergipe',
    texto: 'Sergipe tem registros pontuais de carnaúba em sua região de caatinga, com importância cultural e econômica local.'
  },
};

function mostrarInfo(estado) {
  const info = infoEstados[estado];
  const div = document.getElementById('mapa-info');
  if (info) {
    div.innerHTML = `<strong>${info.nome}</strong><br>${info.texto}`;
    div.classList.add('visivel');
  }
  // Resetar estilos de todos os estados
  document.querySelectorAll('.estado-regiao').forEach(el => {
    el.style.fill = '';
    el.classList.remove('ativo');
  });
  // Destacar o estado clicado
  const el = document.getElementById(estado);
  if (el) {
    el.classList.add('ativo');
    el.style.fill = 'var(--dourado)';
  }
}

// ── QUIZ ─────────────────────────────────────
const perguntas = [
  {
    p: 'Qual é o nome científico da palmeira carnaúba?',
    opcoes: ['Mauritia flexuosa', 'Copernicia prunifera', 'Euterpe oleracea', 'Syagrus coronata'],
    correta: 1,
    explicacao: 'A carnaúba é cientificamente chamada de <em>Copernicia prunifera</em>. Ela pertence à família Arecaceae e é exclusiva do Nordeste brasileiro.'
  },
  {
    p: 'Por qual motivo a carnaúba é chamada de "Árvore da Vida"?',
    opcoes: [
      'Por ser a árvore mais alta do Nordeste',
      'Por crescer muito rápido',
      'Por ser aproveitada integralmente, sem desperdício de nenhuma parte',
      'Por viver mais de 1.000 anos'
    ],
    correta: 2,
    explicacao: 'A carnaúba recebe o título de "Árvore da Vida" porque todas as suas partes são aproveitadas: folhas (cera e palha), frutos (alimento), raízes e até o tronco.'
  },
  {
    p: 'Qual estado brasileiro é o maior produtor de cera de carnaúba do mundo?',
    opcoes: ['Ceará', 'Maranhão', 'Bahia', 'Piauí'],
    correta: 3,
    explicacao: 'O Piauí é o maior produtor de cera de carnaúba do mundo, respondendo por aproximadamente 60% da produção nacional. A carnaúba é inclusive o símbolo do estado.'
  },
  {
    p: 'Em quais produtos do cotidiano a cera de carnaúba pode ser encontrada?',
    opcoes: [
      'Borracha de pneus',
      'Cosméticos, chocolates e polimento de carros',
      'Tecidos sintéticos',
      'Produtos de limpeza com cloro'
    ],
    correta: 1,
    explicacao: 'A cera de carnaúba é usada em cosméticos (batons, rímel), chocolates (brilho das embalagens), polimentos automotivos, cápsulas de remédios e até revestimento de frutas.'
  },
  {
    p: 'Qual é o ponto de fusão da cera de carnaúba, tornando-a única no mundo?',
    opcoes: ['45-50°C', '60-65°C', '83-86°C', '100-110°C'],
    correta: 2,
    explicacao: 'A cera de carnaúba possui ponto de fusão entre 83 e 86°C, o mais alto entre as ceras vegetais. Isso a torna extremamente valiosa para a indústria.'
  },
  {
    p: 'O que os carnaubais fazem pelos recursos hídricos do Nordeste?',
    opcoes: [
      'Consomem muita água e secam os rios',
      'Não têm nenhuma relação com a água',
      'Protegem as margens dos rios, evitando erosão e mantendo os aquíferos',
      'Impedem a formação de chuvas'
    ],
    correta: 2,
    explicacao: 'Os carnaubais crescem naturalmente às margens de rios e riachos, formando matas ciliares que protegem o solo da erosão e ajudam a manter o nível dos lençóis freáticos.'
  }
];

let quizAtual = 0;
let quizPontos = 0;
let respondido = false;

function renderizarPergunta() {
  const q = perguntas[quizAtual];
  document.getElementById('quiz-num').textContent = `Pergunta ${quizAtual + 1} de ${perguntas.length}`;
  document.getElementById('quiz-progress').style.width = `${(quizAtual / perguntas.length) * 100}%`;
  document.getElementById('quiz-score').textContent = `Pontos: ${quizPontos}`;
  document.getElementById('quiz-pergunta').textContent = q.p;
  document.getElementById('quiz-feedback').classList.remove('visivel', 'ok', 'erro');
  document.getElementById('btn-prox').style.display = 'none';
  respondido = false;

  const opcoesDiv = document.getElementById('quiz-opcoes');
  opcoesDiv.innerHTML = '';
  q.opcoes.forEach((opcao, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opcao';
    btn.textContent = opcao;
    btn.onclick = () => responder(i);
    opcoesDiv.appendChild(btn);
  });
}

function responder(indice) {
  if (respondido) return;
  respondido = true;

  const q = perguntas[quizAtual];
  const botoes = document.querySelectorAll('.quiz-opcao');
  botoes.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correta) btn.classList.add('correta');
    else if (i === indice && indice !== q.correta) btn.classList.add('errada');
  });

  const feedback = document.getElementById('quiz-feedback');
  if (indice === q.correta) {
    quizPontos++;
    feedback.innerHTML = `✅ <strong>Correto!</strong> ${q.explicacao}`;
    feedback.className = 'quiz-feedback visivel ok';
  } else {
    feedback.innerHTML = `❌ <strong>Incorreto.</strong> ${q.explicacao}`;
    feedback.className = 'quiz-feedback visivel erro';
  }

  document.getElementById('quiz-score').textContent = `Pontos: ${quizPontos}`;
  document.getElementById('btn-prox').style.display = 'block';
  document.getElementById('btn-prox').textContent =
    quizAtual < perguntas.length - 1 ? 'Próxima →' : 'Ver Resultado';
}

function proximaPergunta() {
  quizAtual++;
  if (quizAtual >= perguntas.length) {
    mostrarResultado();
  } else {
    renderizarPergunta();
  }
}

function mostrarResultado() {
  document.getElementById('quiz-conteudo').style.display = 'none';
  const resultado = document.getElementById('quiz-result');
  resultado.style.display = 'block';

  const pct = quizPontos / perguntas.length;
  let icon, titulo, msg;

  if (pct === 1) {
    icon = '🏆'; titulo = 'Especialista em Carnaúba!';
    msg = `Você acertou <strong>${quizPontos} de ${perguntas.length}</strong> perguntas. Incrível! Você é um verdadeiro guardião da Árvore da Vida. Compartilhe este portal!`;
  } else if (pct >= 0.67) {
    icon = '🌴'; titulo = 'Muito bem!';
    msg = `Você acertou <strong>${quizPontos} de ${perguntas.length}</strong> perguntas. Você já conhece bem a carnaúba. Tente novamente para a pontuação máxima!`;
  } else if (pct >= 0.33) {
    icon = '🌱'; titulo = 'Continue aprendendo!';
    msg = `Você acertou <strong>${quizPontos} de ${perguntas.length}</strong> perguntas. Ainda há muito para descobrir. Explore o portal e tente novamente!`;
  } else {
    icon = '📚'; titulo = 'Hora de aprender!';
    msg = `Você acertou <strong>${quizPontos} de ${perguntas.length}</strong> perguntas. Leia mais sobre a carnaúba neste portal e tente o quiz novamente.`;
  }

  document.getElementById('result-icon').textContent = icon;
  document.getElementById('result-titulo').textContent = titulo;
  document.getElementById('result-score').textContent = `${quizPontos}/${perguntas.length}`;
  document.getElementById('result-msg').innerHTML = msg;
}

function reiniciarQuiz() {
  quizAtual = 0;
  quizPontos = 0;
  respondido = false;
  document.getElementById('quiz-conteudo').style.display = 'block';
  document.getElementById('quiz-result').style.display = 'none';
  renderizarPergunta();
}

// ── DENÚNCIA ─────────────────────────────────
function enviarDenuncia() {
  const tipo      = document.getElementById('tipo-ocorrencia').value;
  const estado    = document.getElementById('estado-denuncia').value;
  const municipio = document.getElementById('municipio').value;
  const descricao = document.getElementById('descricao').value;

  if (!tipo || !estado || !municipio || !descricao) {
    alert('Por favor, preencha os campos obrigatórios (*) antes de enviar.');
    return;
  }

  // Limpar formulário
  ['tipo-ocorrencia', 'estado-denuncia', 'municipio', 'descricao', 'nome', 'contato']
    .forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });

  // Exibir notificação de sucesso
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

// ── ANIMAÇÕES DE SCROLL ───────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ── INICIALIZAÇÃO ─────────────────────────────
renderizarPergunta();