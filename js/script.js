/* =============================================
   EDUPRIME — APP.JS
   Application Logic & Data
   ============================================= */

// ==================== DATA ====================
const DATA = {
  alunos: [
    {
      id: 1,
      nome: "Ana Beatriz Rodrigues",
      turma: "9º A",
      responsavel: "Maria Rodrigues",
      tel: "(85) 99234-5678",
      status: "Ativo",
      nota: 9.2,
      faltas: 2,
      avatar: "#2563EB",
    },
    {
      id: 2,
      nome: "Carlos Eduardo Lima",
      turma: "8º B",
      responsavel: "José Lima",
      tel: "(85) 98765-4321",
      status: "Ativo",
      nota: 8.7,
      faltas: 4,
      avatar: "#7C3AED",
    },
    {
      id: 3,
      nome: "Fernanda Souza",
      turma: "7º A",
      responsavel: "Ana Souza",
      tel: "(85) 91234-5678",
      status: "Ativo",
      nota: 9.8,
      faltas: 0,
      avatar: "#10B981",
    },
    {
      id: 4,
      nome: "Gabriel Oliveira",
      turma: "9º B",
      responsavel: "Pedro Oliveira",
      tel: "(85) 99999-1234",
      status: "Inativo",
      nota: 5.2,
      faltas: 18,
      avatar: "#EF4444",
    },
    {
      id: 5,
      nome: "Isabela Costa",
      turma: "6º A",
      responsavel: "Lúcia Costa",
      tel: "(85) 98888-7654",
      status: "Ativo",
      nota: 7.9,
      faltas: 6,
      avatar: "#F59E0B",
    },
    {
      id: 6,
      nome: "João Paulo Martins",
      turma: "8º A",
      responsavel: "Paulo Martins",
      tel: "(85) 97777-8765",
      status: "Ativo",
      nota: 8.1,
      faltas: 3,
      avatar: "#2563EB",
    },
    {
      id: 7,
      nome: "Laura Mendes",
      turma: "7º B",
      responsavel: "Sandra Mendes",
      tel: "(85) 96666-2345",
      status: "Transferido",
      nota: 7.5,
      faltas: 8,
      avatar: "#EC4899",
    },
    {
      id: 8,
      nome: "Mateus Alves",
      turma: "9º A",
      responsavel: "Roberto Alves",
      tel: "(85) 95555-3456",
      status: "Ativo",
      nota: 8.9,
      faltas: 1,
      avatar: "#7C3AED",
    },
    {
      id: 9,
      nome: "Nicole Ferreira",
      turma: "6º B",
      responsavel: "Carla Ferreira",
      tel: "(85) 94444-4567",
      status: "Ativo",
      nota: 9.5,
      faltas: 0,
      avatar: "#10B981",
    },
    {
      id: 10,
      nome: "Rafael Santos",
      turma: "8º B",
      responsavel: "Daniel Santos",
      tel: "(85) 93333-5678",
      status: "Ativo",
      nota: 6.8,
      faltas: 11,
      avatar: "#F59E0B",
    },
    {
      id: 11,
      nome: "Sofia Carvalho",
      turma: "9º B",
      responsavel: "Mariana Carvalho",
      tel: "(85) 92222-6789",
      status: "Ativo",
      nota: 9.1,
      faltas: 2,
      avatar: "#EC4899",
    },
    {
      id: 12,
      nome: "Thiago Barbosa",
      turma: "7º A",
      responsavel: "Ricardo Barbosa",
      tel: "(85) 91111-7890",
      status: "Inativo",
      nota: 4.8,
      faltas: 22,
      avatar: "#EF4444",
    },
  ],
  mensalidades: [
    {
      id: 1,
      aluno: "Ana Beatriz Rodrigues",
      turma: "9º A",
      valor: 850,
      mes: "Abril/2026",
      status: "Pago",
      venc: "05/04/2026",
    },
    {
      id: 2,
      aluno: "Carlos Eduardo Lima",
      turma: "8º B",
      valor: 850,
      mes: "Abril/2026",
      status: "Pendente",
      venc: "05/04/2026",
    },
    {
      id: 3,
      aluno: "Fernanda Souza",
      turma: "7º A",
      valor: 780,
      mes: "Abril/2026",
      status: "Pago",
      venc: "05/04/2026",
    },
    {
      id: 4,
      aluno: "Gabriel Oliveira",
      turma: "9º B",
      valor: 850,
      mes: "Abril/2026",
      status: "Atrasado",
      venc: "05/04/2026",
    },
    {
      id: 5,
      aluno: "Isabela Costa",
      turma: "6º A",
      valor: 720,
      mes: "Abril/2026",
      status: "Pendente",
      venc: "10/04/2026",
    },
    {
      id: 6,
      aluno: "João Paulo Martins",
      turma: "8º A",
      valor: 850,
      mes: "Abril/2026",
      status: "Atrasado",
      venc: "05/04/2026",
    },
    {
      id: 7,
      aluno: "Laura Mendes",
      turma: "7º B",
      valor: 780,
      mes: "Abril/2026",
      status: "Pago",
      venc: "08/04/2026",
    },
    {
      id: 8,
      aluno: "Mateus Alves",
      turma: "9º A",
      valor: 850,
      mes: "Abril/2026",
      status: "Pago",
      venc: "05/04/2026",
    },
    {
      id: 9,
      aluno: "Nicole Ferreira",
      turma: "6º B",
      valor: 720,
      mes: "Abril/2026",
      status: "Pendente",
      venc: "10/04/2026",
    },
    {
      id: 10,
      aluno: "Rafael Santos",
      turma: "8º B",
      valor: 850,
      mes: "Abril/2026",
      status: "Atrasado",
      venc: "05/04/2026",
    },
  ],
  ranking: [
    { nome: "Fernanda Souza", turma: "7º A", media: 9.8, faltas: 0 },
    { nome: "Nicole Ferreira", turma: "6º B", media: 9.5, faltas: 0 },
    { nome: "Ana Beatriz Rodrigues", turma: "9º A", media: 9.2, faltas: 2 },
    { nome: "Sofia Carvalho", turma: "9º B", media: 9.1, faltas: 2 },
    { nome: "Mateus Alves", turma: "9º A", media: 8.9, faltas: 1 },
    { nome: "Carlos Eduardo Lima", turma: "8º B", media: 8.7, faltas: 4 },
    { nome: "João Paulo Martins", turma: "8º A", media: 8.1, faltas: 3 },
    { nome: "Isabela Costa", turma: "6º A", media: 7.9, faltas: 6 },
    { nome: "Laura Mendes", turma: "7º B", media: 7.5, faltas: 8 },
    { nome: "Rafael Santos", turma: "8º B", media: 6.8, faltas: 11 },
  ],
  avisos: [
    {
      tipo: "Urgente",
      titulo: "Reunião de pais e mestres",
      corpo:
        "Confirmamos a reunião de pais e mestres para o dia 20 de Abril às 19h no auditório principal. Presença obrigatória para responsáveis.",
      autor: "Dir. Patricia Alves",
      tempo: "Hoje, 09:00",
      icon: "📢",
      cor: "danger",
    },
    {
      tipo: "Evento",
      titulo: "Semana Cultural 2026",
      corpo:
        "A semana cultural acontecerá de 28 de Abril a 03 de Maio. Os alunos devem preparar seus projetos. Inscrições abertas até 18/04.",
      autor: "Coord. Renata Lima",
      tempo: "Ontem, 14:30",
      icon: "🎨",
      cor: "blue",
    },
    {
      tipo: "Informativo",
      titulo: "Novo sistema de frequência digital",
      corpo:
        "A partir de 15 de Abril o lançamento de frequência será feito exclusivamente pelo sistema EduPrime. Professores receberão o treinamento via email.",
      autor: "TI Escolar",
      tempo: "2 dias atrás",
      icon: "💡",
      cor: "success",
    },
  ],
  turmas: ["6º A", "6º B", "7º A", "7º B", "8º A", "8º B", "9º A", "9º B"],
  disciplinas: [
    "Matemática",
    "Português",
    "Ciências",
    "História",
    "Geografia",
    "Inglês",
    "Educação Física",
    "Arte",
  ],
};

let currentPage = "dashboard";
let charts = {};
let alunosFiltrados = [...DATA.alunos];
let currentAlunoPage = 1;
const ALUNOS_PER_PAGE = 8;

// ==================== AUTH ====================
function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById("login-email").value;
  const pass = document.getElementById("login-password").value;
  const btn = document.getElementById("btn-login");

  if (email !== "admin@eduprime.com.br" || pass !== "admin123") {
    showToast(
      "Credenciais inválidas",
      "Verifique email e senha e tente novamente.",
      "error",
    );
    return;
  }

  btn.querySelector(".btn-text").style.display = "none";
  btn.querySelector(".btn-loader").style.display = "flex";
  btn.disabled = true;

  setTimeout(() => {
    document.getElementById("login-screen").classList.add("fade-out");
    setTimeout(() => {
      document.getElementById("login-screen").style.display = "none";
      document.getElementById("app").style.display = "flex";
      initApp();
      showToast(
        "Bem-vindo de volta!",
        "Acesso realizado com sucesso.",
        "success",
      );
    }, 500);
  }, 1400);
}

function handleLogout() {
  document.getElementById("app").style.display = "none";
  const ls = document.getElementById("login-screen");
  ls.style.display = "flex";
  ls.classList.remove("fade-out");
  document.getElementById("login-form").reset();
  const btn = document.getElementById("btn-login");
  btn.querySelector(".btn-text").style.display = "flex";
  btn.querySelector(".btn-loader").style.display = "none";
  btn.disabled = false;
  showToast("Sessão encerrada", "Até logo!", "info");
}

function togglePassword() {
  const inp = document.getElementById("login-password");
  inp.type = inp.type === "password" ? "text" : "password";
}

// ==================== APP INIT ====================
function initApp() {
  navigate("dashboard", document.querySelector(".nav-item"));
  renderCalendarWidget();
}

// ==================== NAVIGATION ====================
function navigate(page, el) {
  document
    .querySelectorAll(".nav-item")
    .forEach((i) => i.classList.remove("active"));
  if (el) el.classList.add("active");

  // close mobile sidebar
  document.getElementById("sidebar").classList.remove("mobile-open");
  document.querySelector(".sidebar-overlay")?.classList.remove("active");

  currentPage = page;
  const content = document.getElementById("page-content");
  content.innerHTML = "";

  // Skeleton
  content.innerHTML = `<div style="display:grid;gap:16px">
    <div class="skeleton" style="height:40px;width:280px;border-radius:10px"></div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px">
      ${Array(4).fill('<div class="skeleton" style="height:110px;border-radius:16px"></div>').join("")}
    </div>
    <div style="display:grid;grid-template-columns:2fr 1fr;gap:16px">
      <div class="skeleton" style="height:280px;border-radius:16px"></div>
      <div class="skeleton" style="height:280px;border-radius:16px"></div>
    </div>
  </div>`;

  setTimeout(() => {
    content.innerHTML = "";
    const div = document.createElement("div");
    div.className = "page active";
    div.innerHTML = pages[page]
      ? pages[page]()
      : "<p>Página não encontrada</p>";
    content.appendChild(div);
    if (page === "dashboard") initCharts();
    if (page === "alunos") renderAlunosTable();
    if (page === "ranking") renderRanking();
    if (page === "calendario") renderCalendar();
    if (page === "notas") renderNotas();
  }, 600);

  // Update notif dropdown
  closeDropdowns();
}

// ==================== PAGES ====================
const pages = {
  dashboard: () => `
    <div class="page-header">
      <div>
        <div class="page-title">Dashboard</div>
        <div class="page-subtitle">Visão geral do sistema — Abril 2026</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary" onclick="showToast('Relatório exportado!','PDF gerado com sucesso.','success')">📄 Exportar PDF</button>
        <button class="btn btn-primary" onclick="openAddAluno()">+ Novo Aluno</button>
      </div>
    </div>

    <div class="stat-grid">
      <div class="stat-card blue">
        <div class="stat-icon">👨‍🎓</div>
        <div class="stat-info">
          <div class="stat-value">1.247</div>
          <div class="stat-label">Alunos Matriculados</div>
          <span class="stat-change up">↑ +23 este mês</span>
        </div>
      </div>
      <div class="stat-card green">
        <div class="stat-icon">✅</div>
        <div class="stat-info">
          <div class="stat-value">94.2%</div>
          <div class="stat-label">Frequência Média</div>
          <span class="stat-change up">↑ +1.2%</span>
        </div>
      </div>
      <div class="stat-card red">
        <div class="stat-icon">💸</div>
        <div class="stat-info">
          <div class="stat-value">R$ 42.800</div>
          <div class="stat-label">Mensalidades Pendentes</div>
          <span class="stat-change down">↓ 28 alunos</span>
        </div>
      </div>
      <div class="stat-card purple">
        <div class="stat-icon">👩‍🏫</div>
        <div class="stat-info">
          <div class="stat-value">68</div>
          <div class="stat-label">Professores Ativos</div>
          <span class="stat-change up">↑ +2 novos</span>
        </div>
      </div>
      <div class="stat-card yellow">
        <div class="stat-icon">📚</div>
        <div class="stat-info">
          <div class="stat-value">34</div>
          <div class="stat-label">Turmas em Andamento</div>
          <span class="stat-change up">↑ 100%</span>
        </div>
      </div>
    </div>

    <div class="chart-grid">
      <div class="chart-card">
        <div class="chart-title">Frequência Mensal</div>
        <div class="chart-subtitle">Percentual de presença por mês — 2026</div>
        <div class="chart-wrap"><canvas id="chart-freq"></canvas></div>
      </div>
      <div class="chart-card">
        <div class="chart-title">Médias por Turma</div>
        <div class="chart-subtitle">Notas médias do bimestre</div>
        <div class="chart-wrap"><canvas id="chart-notas"></canvas></div>
      </div>
    </div>

    <div class="grid-3" style="margin-bottom:24px">
      <div class="chart-card" style="grid-column: 1 / -1">
        <div class="chart-title">Financeiro Mensal</div>
        <div class="chart-subtitle">Receita e inadimplência — 2026</div>
        <div style="position:relative;height:180px"><canvas id="chart-fin"></canvas></div>
      </div>
    </div>

    <div class="grid-3">
      <div class="widget-card">
        <div class="widget-title">Últimos Avisos <a href="#" class="widget-more" onclick="navigate('mural',null)">Ver todos</a></div>
        <div class="notice-list">
          <div class="notice-item">
            <div class="notice-icon" style="background:var(--danger-light)">📢</div>
            <div><div class="notice-text">Reunião de pais 20/04</div><div class="notice-date">Hoje, 09:00</div></div>
          </div>
          <div class="notice-item">
            <div class="notice-icon" style="background:var(--brand-blue-light)">🎨</div>
            <div><div class="notice-text">Semana Cultural 28/04</div><div class="notice-date">Ontem</div></div>
          </div>
          <div class="notice-item">
            <div class="notice-icon" style="background:var(--success-light)">💡</div>
            <div><div class="notice-text">Novo sistema de frequência</div><div class="notice-date">2 dias atrás</div></div>
          </div>
        </div>
      </div>
      <div class="widget-card">
        <div class="widget-title">Próximas Reuniões</div>
        <div class="meeting-list">
          <div class="meeting-item">
            <div class="meeting-date"><div class="mday">20</div><div class="mmonth">ABR</div></div>
            <div class="meeting-info"><div class="meeting-title">Reunião de Pais</div><div class="meeting-time">🕖 19:00 • Auditório</div></div>
            <span class="badge badge-danger meeting-badge">Urgente</span>
          </div>
          <div class="meeting-item">
            <div class="meeting-date"><div class="mday">22</div><div class="mmonth">ABR</div></div>
            <div class="meeting-info"><div class="meeting-title">Conselho de Classe</div><div class="meeting-time">🕑 14:00 • Sala 3</div></div>
            <span class="badge badge-blue meeting-badge">Agenda</span>
          </div>
          <div class="meeting-item">
            <div class="meeting-date"><div class="mday">25</div><div class="mmonth">ABR</div></div>
            <div class="meeting-info"><div class="meeting-title">Formação Docente</div><div class="meeting-time">🕗 08:00 • Online</div></div>
            <span class="badge badge-success meeting-badge">Online</span>
          </div>
        </div>
      </div>
      <div class="widget-card">
        <div class="widget-title">Tarefas Pendentes</div>
        <div class="task-list" id="task-list">
          <div class="task-item" onclick="toggleTask(this)">
            <div class="task-check">✓</div>
            <div class="task-text">Fechar boletins do 1º bimestre</div>
            <span class="task-priority badge badge-danger" style="font-size:10px">Alta</span>
          </div>
          <div class="task-item done" onclick="toggleTask(this)">
            <div class="task-check">✓</div>
            <div class="task-text">Atualizar grade curricular</div>
            <span class="task-priority badge badge-success" style="font-size:10px">Ok</span>
          </div>
          <div class="task-item" onclick="toggleTask(this)">
            <div class="task-check"></div>
            <div class="task-text">Enviar relatório à secretaria</div>
            <span class="task-priority badge badge-warning" style="font-size:10px">Média</span>
          </div>
          <div class="task-item" onclick="toggleTask(this)">
            <div class="task-check"></div>
            <div class="task-text">Contratar professor de Física</div>
            <span class="task-priority badge badge-danger" style="font-size:10px">Alta</span>
          </div>
          <div class="task-item" onclick="toggleTask(this)">
            <div class="task-check"></div>
            <div class="task-text">Renovar contrato de limpeza</div>
            <span class="task-priority badge badge-blue" style="font-size:10px">Baixa</span>
          </div>
        </div>
      </div>
    </div>

    <div class="table-card" style="margin-top:24px">
      <div class="table-header">
        <div class="table-title">Alunos Recentes Cadastrados</div>
        <button class="btn btn-secondary btn-sm" onclick="navigate('alunos',null)">Ver todos →</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Aluno</th><th>Turma</th><th>Responsável</th><th>Nota Atual</th><th>Status</th></tr></thead>
          <tbody>
            ${DATA.alunos
              .slice(0, 6)
              .map(
                (a) => `
              <tr>
                <td><div class="cell-avatar"><div class="avatar" style="background:${a.avatar}">${a.nome.charAt(0)}</div><div><div class="cell-name">${a.nome}</div><div class="cell-sub">${a.tel}</div></div></div></td>
                <td><span class="badge badge-blue">${a.turma}</span></td>
                <td>${a.responsavel}</td>
                <td><strong style="color:${a.nota >= 7 ? "var(--success)" : a.nota >= 5 ? "var(--warning)" : "var(--danger)"}">${a.nota.toFixed(1)}</strong></td>
                <td>${badgeStatus(a.status)}</td>
              </tr>`,
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,

  alunos: () => `
    <div class="page-header">
      <div>
        <div class="page-title">Gestão de Alunos</div>
        <div class="page-subtitle">Total de ${DATA.alunos.length} alunos cadastrados</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary" onclick="showToast('Exportando...','Lista de alunos em PDF','info')">📄 Exportar</button>
        <button class="btn btn-primary" onclick="openAddAluno()">+ Novo Aluno</button>
      </div>
    </div>

    <div class="table-card">
      <div class="table-header">
        <div class="table-title">Lista de Alunos</div>
        <div class="table-tools">
          <div class="table-search"><span>🔍</span><input type="text" placeholder="Buscar aluno..." oninput="filterAlunos(this.value)" id="aluno-search" /></div>
          <select class="filter-select" onchange="filterByTurma(this.value)" id="turma-filter">
            <option value="">Todas as turmas</option>
            ${DATA.turmas.map((t) => `<option value="${t}">${t}</option>`).join("")}
          </select>
          <select class="filter-select" onchange="filterByStatus(this.value)" id="status-filter">
            <option value="">Todos os status</option>
            <option value="Ativo">Ativo</option>
            <option value="Inativo">Inativo</option>
            <option value="Transferido">Transferido</option>
          </select>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Aluno</th>
              <th>Turma</th>
              <th>Responsável</th>
              <th>Telefone</th>
              <th>Nota Atual</th>
              <th>Faltas</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody id="alunos-tbody"></tbody>
        </table>
      </div>
      <div class="table-pagination">
        <div class="pagination-info" id="pagination-info"></div>
        <div class="pagination-btns" id="pagination-btns"></div>
      </div>
    </div>
  `,

  notas: () => `
    <div class="page-header">
      <div>
        <div class="page-title">Notas & Frequência</div>
        <div class="page-subtitle">Lançamento e acompanhamento acadêmico</div>
      </div>
      <div class="page-actions">
        <select class="filter-select" style="padding:9px 16px">
          ${DATA.turmas.map((t) => `<option>${t}</option>`).join("")}
        </select>
        <select class="filter-select" style="padding:9px 16px">
          <option>1º Bimestre</option><option>2º Bimestre</option><option>3º Bimestre</option><option>4º Bimestre</option>
        </select>
        <button class="btn btn-primary" onclick="showToast('Notas salvas!','Lançamento realizado com sucesso.','success')">💾 Salvar</button>
      </div>
    </div>

    <div class="grade-grid">
      <div class="student-list-card">
        <div class="student-list-header">Alunos da Turma</div>
        <div class="student-list-body" id="student-list-body"></div>
      </div>
      <div>
        <div class="grade-detail" id="grade-detail">
          <div class="empty-state">
            <div class="empty-icon">👆</div>
            <div class="empty-title">Selecione um aluno</div>
            <div class="empty-sub">Clique em um aluno ao lado para ver e editar suas notas e frequência.</div>
          </div>
        </div>
      </div>
    </div>
  `,

  financeiro: () => `
    <div class="page-header">
      <div>
        <div class="page-title">Financeiro</div>
        <div class="page-subtitle">Controle de mensalidades — Abril 2026</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-secondary" onclick="showToast('Exportando relatório...','Arquivo PDF gerado.','info')">📄 Relatório PDF</button>
        <button class="btn btn-primary">+ Lançar Pagamento</button>
      </div>
    </div>

    <div class="fin-stat-grid">
      <div class="fin-card" style="border-top:3px solid var(--success)">
        <div class="fin-card-label">💚 Total Recebido</div>
        <div class="fin-card-value" style="color:var(--success)">R$ 68.450</div>
        <div class="fin-card-sub">52 pagamentos confirmados</div>
      </div>
      <div class="fin-card" style="border-top:3px solid var(--warning)">
        <div class="fin-card-label">🟡 Pendentes</div>
        <div class="fin-card-value" style="color:var(--warning)">R$ 24.300</div>
        <div class="fin-card-sub">18 mensalidades em aberto</div>
      </div>
      <div class="fin-card" style="border-top:3px solid var(--danger)">
        <div class="fin-card-label">🔴 Atrasados</div>
        <div class="fin-card-value" style="color:var(--danger)">R$ 18.500</div>
        <div class="fin-card-sub">10 alunos inadimplentes</div>
      </div>
      <div class="fin-card" style="border-top:3px solid var(--brand-blue)">
        <div class="fin-card-label">📊 Total Esperado</div>
        <div class="fin-card-value">R$ 111.250</div>
        <div class="fin-card-sub">80 alunos no mês</div>
      </div>
    </div>

    <div class="grid-2">
      <div class="chart-card">
        <div class="chart-title">Receita Mensal 2026</div>
        <div class="chart-subtitle">Valores recebidos por mês</div>
        <div style="position:relative;height:200px"><canvas id="chart-receita"></canvas></div>
      </div>
      <div class="chart-card">
        <div class="chart-title">Distribuição de Status</div>
        <div class="chart-subtitle">Situação das mensalidades deste mês</div>
        <div style="position:relative;height:200px"><canvas id="chart-status-fin"></canvas></div>
      </div>
    </div>

    <div class="table-card">
      <div class="table-header">
        <div class="table-title">Mensalidades</div>
        <div class="table-tools">
          <div class="table-search"><span>🔍</span><input type="text" placeholder="Buscar aluno..." /></div>
          <select class="filter-select">
            <option>Todos</option><option>Pago</option><option>Pendente</option><option>Atrasado</option>
          </select>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Aluno</th><th>Turma</th><th>Valor</th><th>Mês</th><th>Vencimento</th><th>Status</th><th>Ação</th></tr></thead>
          <tbody>
            ${DATA.mensalidades
              .map(
                (m) => `
              <tr>
                <td><strong>${m.aluno}</strong></td>
                <td><span class="badge badge-blue">${m.turma}</span></td>
                <td><strong>R$ ${m.valor.toFixed(2).replace(".", ",")}</strong></td>
                <td>${m.mes}</td>
                <td>${m.venc}</td>
                <td>${badgeStatusFin(m.status)}</td>
                <td>
                  <div class="action-btns">
                    ${m.status !== "Pago" ? `<button class="action-btn" title="Registrar Pagamento" onclick="showToast('Pagamento registrado!','Mensalidade de ${m.aluno} confirmada.','success')">💳</button>` : ""}
                    <button class="action-btn" title="Ver detalhes" onclick="showToast('Detalhes','Abrindo ficha financeira...','info')">👁</button>
                  </div>
                </td>
              </tr>`,
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `,

  mural: () => `
    <div class="page-header">
      <div>
        <div class="page-title">Mural & Avisos</div>
        <div class="page-subtitle">Comunicados e eventos escolares</div>
      </div>
    </div>
    <div class="mural-grid">
      <div>
        <div class="compose-card">
          <div class="flex items-center gap-2" style="margin-bottom:12px">
            <div class="user-avatar" style="width:36px;height:36px;background:linear-gradient(135deg,#2563EB,#7C3AED);border-radius:10px;display:grid;place-items:center;font-size:12px;font-weight:700;color:#fff">AD</div>
            <select class="filter-select" style="flex:1">
              <option>📢 Aviso Geral</option><option>🎉 Evento</option><option>⚠️ Urgente</option><option>💡 Informativo</option>
            </select>
          </div>
          <textarea class="compose-input" placeholder="Escreva um aviso ou comunicado para a comunidade escolar..."></textarea>
          <div class="compose-footer">
            <div style="display:flex;gap:8px">
              <button class="btn btn-secondary btn-sm">📎 Anexar</button>
              <button class="btn btn-secondary btn-sm">📅 Agendar</button>
            </div>
            <button class="btn btn-primary" onclick="showToast('Aviso publicado!','Comunicado enviado para toda a escola.','success')">Publicar →</button>
          </div>
        </div>
        ${DATA.avisos
          .map(
            (a) => `
          <div class="mural-post-card">
            <div class="post-header">
              <div class="user-avatar" style="width:40px;height:40px;background:linear-gradient(135deg,#2563EB,#7C3AED);border-radius:12px;display:grid;place-items:center;font-size:20px">${a.icon}</div>
              <div class="post-meta">
                <div class="post-author">${a.autor}</div>
                <div class="post-time">${a.tempo}</div>
              </div>
              <span class="post-type badge badge-${a.cor}">${a.tipo}</span>
            </div>
            <div class="post-title">${a.titulo}</div>
            <div class="post-body">${a.corpo}</div>
            <div class="post-footer">
              <div class="post-action">👍 Curtir</div>
              <div class="post-action">💬 Comentar</div>
              <div class="post-action">📤 Compartilhar</div>
              <div class="post-action" style="margin-left:auto">✏️ Editar</div>
              <div class="post-action" style="color:var(--danger)">🗑 Excluir</div>
            </div>
          </div>`,
          )
          .join("")}
      </div>
      <div>
        <div class="calendar-card" style="margin-bottom:16px">
          <div class="cal-header">
            <button class="cal-nav">‹</button>
            <div class="cal-month">Abril 2026</div>
            <button class="cal-nav">›</button>
          </div>
          <div class="cal-grid" id="mural-cal"></div>
        </div>
        <div class="widget-card">
          <div class="widget-title">Próximos Eventos</div>
          <div class="notice-list">
            <div class="notice-item"><div class="notice-icon" style="background:var(--brand-blue-light)">🎓</div><div><div class="notice-text">Dia do Professor — 20/04</div><div class="notice-date">Em 7 dias</div></div></div>
            <div class="notice-item"><div class="notice-icon" style="background:var(--success-light)">🌿</div><div><div class="notice-text">Semana Cultural — 28/04</div><div class="notice-date">Em 15 dias</div></div></div>
            <div class="notice-item"><div class="notice-icon" style="background:var(--warning-light)">📚</div><div><div class="notice-text">Simulado Nacional — 05/05</div><div class="notice-date">Em 22 dias</div></div></div>
          </div>
        </div>
      </div>
    </div>
  `,

  calendario: () => `
    <div class="page-header">
      <div>
        <div class="page-title">Calendário Escolar</div>
        <div class="page-subtitle">Eventos e datas importantes — 2026</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary" onclick="showToast('Evento adicionado!','Novo evento no calendário.','success')">+ Novo Evento</button>
      </div>
    </div>
    <div class="chart-card" id="big-calendar"></div>
  `,

  ranking: () => `
    <div class="page-header">
      <div>
        <div class="page-title">Ranking de Alunos</div>
        <div class="page-subtitle">Desempenho acadêmico — 1º Bimestre 2026</div>
      </div>
      <div class="page-actions">
        <select class="filter-select" style="padding:9px 16px"><option>Todas as Turmas</option>${DATA.turmas.map((t) => `<option>${t}</option>`).join("")}</select>
        <button class="btn btn-secondary" onclick="showToast('Exportando ranking...','','info')">📄 Exportar</button>
      </div>
    </div>
    <div class="grid-2">
      <div class="table-card">
        <div class="table-header"><div class="table-title">🏆 Top Alunos por Média</div></div>
        <div id="ranking-list"></div>
      </div>
      <div class="chart-card">
        <div class="chart-title">Distribuição de Notas</div>
        <div class="chart-subtitle">Quantidade de alunos por faixa de nota</div>
        <div style="position:relative;height:300px"><canvas id="chart-ranking"></canvas></div>
      </div>
    </div>
  `,

  perfil: () => `
    <div class="page-header">
      <div>
        <div class="page-title">Perfil & Configurações</div>
        <div class="page-subtitle">Gerencie suas informações e preferências</div>
      </div>
      <div class="page-actions">
        <button class="btn btn-primary" onclick="showToast('Alterações salvas!','Perfil atualizado com sucesso.','success')">💾 Salvar alterações</button>
      </div>
    </div>
    <div class="profile-layout">
      <div>
        <div class="profile-card" style="margin-bottom:16px">
          <div class="profile-avatar-wrap">
            <div class="profile-avatar">AD</div>
            <button class="profile-avatar-edit">📷</button>
          </div>
          <div class="profile-name">Admin Geral</div>
          <div class="profile-role-badge">Administrador</div>
          <div class="profile-stats">
            <div class="profile-stat"><div class="profile-stat-value">1.247</div><div class="profile-stat-label">Alunos</div></div>
            <div class="profile-stat"><div class="profile-stat-value">34</div><div class="profile-stat-label">Turmas</div></div>
            <div class="profile-stat"><div class="profile-stat-value">68</div><div class="profile-stat-label">Professores</div></div>
            <div class="profile-stat"><div class="profile-stat-value">2</div><div class="profile-stat-label">Anos</div></div>
          </div>
        </div>
        <div class="settings-card">
          <div class="settings-section-title">Aparência</div>
          <div class="toggle-switch">
            <div><div class="toggle-label">Modo Escuro</div><div class="toggle-sub">Ativar tema escuro</div></div>
            <label class="toggle"><input type="checkbox" id="dark-toggle" onchange="toggleDarkMode()" /><span class="toggle-slider"></span></label>
          </div>
          <div class="toggle-switch">
            <div><div class="toggle-label">Notificações</div><div class="toggle-sub">Alertas em tempo real</div></div>
            <label class="toggle"><input type="checkbox" checked /><span class="toggle-slider"></span></label>
          </div>
          <div class="toggle-switch">
            <div><div class="toggle-label">Sons do sistema</div><div class="toggle-sub">Feedback sonoro</div></div>
            <label class="toggle"><input type="checkbox" /><span class="toggle-slider"></span></label>
          </div>
        </div>
      </div>
      <div>
        <div class="settings-card">
          <div class="settings-section-title">Dados Pessoais</div>
          <div class="settings-form">
            <div class="form-row-2">
              <div class="form-group"><label>Nome completo</label><input type="text" value="Admin Geral" /></div>
              <div class="form-group"><label>Cargo</label><input type="text" value="Administrador Escolar" /></div>
            </div>
            <div class="form-row-2">
              <div class="form-group"><label>Email</label><input type="email" value="admin@eduprime.com.br" /></div>
              <div class="form-group"><label>Telefone</label><input type="tel" value="(85) 99000-1234" /></div>
            </div>
            <div class="form-group"><label>Escola</label><input type="text" value="Escola Estadual EduPrime" /></div>
          </div>
        </div>
        <div class="settings-card">
          <div class="settings-section-title">Trocar Senha</div>
          <div class="settings-form">
            <div class="form-group"><label>Senha atual</label><input type="password" placeholder="••••••••" /></div>
            <div class="form-row-2">
              <div class="form-group"><label>Nova senha</label><input type="password" placeholder="••••••••" /></div>
              <div class="form-group"><label>Confirmar senha</label><input type="password" placeholder="••••••••" /></div>
            </div>
            <button class="btn btn-primary" onclick="showToast('Senha alterada!','Sua senha foi atualizada.','success')">Atualizar senha</button>
          </div>
        </div>
      </div>
    </div>
  `,
};

// ==================== CHARTS ====================
function initCharts() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const textColor = isDark ? "#94A3B8" : "#64748B";
  const gridColor = isDark ? "#1E293B" : "#F1F5F9";

  Chart.defaults.font.family = "'Plus Jakarta Sans', sans-serif";
  Chart.defaults.color = textColor;

  // Frequency chart
  if (document.getElementById("chart-freq")) {
    charts.freq = new Chart(document.getElementById("chart-freq"), {
      type: "line",
      data: {
        labels: [
          "Jan",
          "Fev",
          "Mar",
          "Abr",
          "Mai",
          "Jun",
          "Jul",
          "Ago",
          "Set",
          "Out",
          "Nov",
          "Dez",
        ],
        datasets: [
          {
            label: "Frequência %",
            data: [92, 88, 94, 91, 95, 96, 0, 0, 0, 0, 0, 0],
            borderColor: "#2563EB",
            backgroundColor: "rgba(37,99,235,0.1)",
            tension: 0.4,
            fill: true,
            pointBackgroundColor: "#2563EB",
            pointRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: {
            min: 70,
            max: 100,
            grid: { color: gridColor },
            ticks: { callback: (v) => v + "%" },
          },
          x: { grid: { display: false } },
        },
      },
    });
  }

  // Grades chart
  if (document.getElementById("chart-notas")) {
    charts.notas = new Chart(document.getElementById("chart-notas"), {
      type: "bar",
      data: {
        labels: DATA.turmas,
        datasets: [
          {
            label: "Média",
            data: [8.2, 7.9, 8.5, 7.4, 8.8, 8.1, 9.0, 8.6],
            backgroundColor: [
              "#2563EB",
              "#7C3AED",
              "#10B981",
              "#F59E0B",
              "#EF4444",
              "#EC4899",
              "#06B6D4",
              "#2563EB",
            ],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { min: 5, max: 10, grid: { color: gridColor } },
          x: { grid: { display: false } },
        },
      },
    });
  }

  // Finance chart
  if (document.getElementById("chart-fin")) {
    charts.fin = new Chart(document.getElementById("chart-fin"), {
      type: "bar",
      data: {
        labels: ["Jan", "Fev", "Mar", "Abr"],
        datasets: [
          {
            label: "Recebido",
            data: [72000, 68000, 70500, 68450],
            backgroundColor: "#10B981",
          },
          {
            label: "Pendente",
            data: [8000, 12000, 9000, 24300],
            backgroundColor: "#EF4444",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: "bottom" } },
        scales: {
          y: {
            grid: { color: gridColor },
            ticks: { callback: (v) => "R$" + v / 1000 + "k" },
          },
          x: { grid: { display: false } },
          stacked: false,
        },
      },
    });
  }

  // Financeiro page charts
  setTimeout(() => {
    if (document.getElementById("chart-receita")) {
      new Chart(document.getElementById("chart-receita"), {
        type: "line",
        data: {
          labels: ["Jan", "Fev", "Mar", "Abr"],
          datasets: [
            {
              label: "Receita",
              data: [72000, 68000, 70500, 68450],
              borderColor: "#10B981",
              backgroundColor: "rgba(16,185,129,0.1)",
              tension: 0.4,
              fill: true,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { grid: { color: gridColor } },
            x: { grid: { display: false } },
          },
        },
      });
    }
    if (document.getElementById("chart-status-fin")) {
      new Chart(document.getElementById("chart-status-fin"), {
        type: "doughnut",
        data: {
          labels: ["Pago", "Pendente", "Atrasado"],
          datasets: [
            {
              data: [52, 18, 10],
              backgroundColor: ["#10B981", "#F59E0B", "#EF4444"],
              borderWidth: 0,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: "bottom" } },
        },
      });
    }
  }, 100);
}

// Ranking chart
function renderRanking() {
  const list = document.getElementById("ranking-list");
  if (!list) return;
  const medals = ["gold", "silver", "bronze"];
  list.innerHTML = DATA.ranking
    .map(
      (a, i) => `
    <div class="rank-item">
      <div class="rank-num ${medals[i] || "default"}">${i + 1}</div>
      <div class="user-avatar" style="width:34px;height:34px;background:hsl(${i * 36},70%,50%);border-radius:9px;display:grid;place-items:center;font-size:13px;font-weight:700;color:#fff">${a.nome.charAt(0)}</div>
      <div class="rank-info">
        <div class="rank-name">${a.nome}</div>
        <div class="rank-turma">${a.turma} • ${a.faltas} faltas</div>
      </div>
      <div>
        <div class="rank-bar-wrap" style="width:160px">
          <div class="progress-bar" style="flex:1"><div class="progress-fill" style="width:${a.media * 10}%;background:${a.media >= 8 ? "var(--success)" : a.media >= 6 ? "var(--warning)" : "var(--danger)"}"></div></div>
          <span style="font-size:13px;font-weight:700;color:var(--text-primary)">${a.media}</span>
        </div>
      </div>
    </div>
  `,
    )
    .join("");

  setTimeout(() => {
    if (document.getElementById("chart-ranking")) {
      new Chart(document.getElementById("chart-ranking"), {
        type: "bar",
        data: {
          labels: ["Abaixo de 5", "5 a 6.9", "7 a 8.9", "9 a 10"],
          datasets: [
            {
              label: "Alunos",
              data: [8, 22, 85, 12],
              backgroundColor: ["#EF4444", "#F59E0B", "#2563EB", "#10B981"],
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { grid: { color: "#F1F5F9" } },
            x: { grid: { display: false } },
          },
        },
      });
    }
  }, 100);
}

// ==================== ALUNOS TABLE ====================
function renderAlunosTable() {
  const tbody = document.getElementById("alunos-tbody");
  if (!tbody) return;
  const start = (currentAlunoPage - 1) * ALUNOS_PER_PAGE;
  const paginated = alunosFiltrados.slice(start, start + ALUNOS_PER_PAGE);

  tbody.innerHTML = paginated.length
    ? paginated
        .map(
          (a) => `
    <tr>
      <td>
        <div class="cell-avatar">
          <div class="avatar" style="background:${a.avatar}">${a.nome.charAt(0)}</div>
          <div>
            <div class="cell-name">${a.nome}</div>
            <div class="cell-sub">${a.tel}</div>
          </div>
        </div>
      </td>
      <td><span class="badge badge-blue">${a.turma}</span></td>
      <td>${a.responsavel}</td>
      <td>${a.tel}</td>
      <td><strong style="color:${a.nota >= 7 ? "var(--success)" : a.nota >= 5 ? "var(--warning)" : "var(--danger)"}">${a.nota.toFixed(1)}</strong></td>
      <td><span class="${a.faltas > 10 ? "color-red" : a.faltas > 5 ? "" : "color-green"}">${a.faltas}</span></td>
      <td>${badgeStatus(a.status)}</td>
      <td>
        <div class="action-btns">
          <button class="action-btn" title="Editar" onclick="openEditAluno(${a.id})">✏️</button>
          <button class="action-btn" title="Ver notas" onclick="navigate('notas',null)">📝</button>
          <button class="action-btn" title="Excluir" onclick="showToast('Aluno removido','${a.nome} foi excluído.','error')">🗑</button>
        </div>
      </td>
    </tr>
  `,
        )
        .join("")
    : `<tr><td colspan="8"><div class="empty-state"><div class="empty-icon">🔍</div><div class="empty-title">Nenhum aluno encontrado</div><div class="empty-sub">Tente outros filtros.</div></div></td></tr>`;

  const total = alunosFiltrados.length;
  const pages = Math.ceil(total / ALUNOS_PER_PAGE);
  document.getElementById("pagination-info").textContent =
    `Exibindo ${Math.min(start + 1, total)}-${Math.min(start + ALUNOS_PER_PAGE, total)} de ${total} alunos`;
  const btns = document.getElementById("pagination-btns");
  btns.innerHTML = Array.from(
    { length: pages },
    (_, i) =>
      `<button class="${i + 1 === currentAlunoPage ? "active" : ""}" onclick="goPage(${i + 1})">${i + 1}</button>`,
  ).join("");
}

function goPage(p) {
  currentAlunoPage = p;
  renderAlunosTable();
}
function filterAlunos(q) {
  alunosFiltrados = DATA.alunos.filter(
    (a) =>
      a.nome.toLowerCase().includes(q.toLowerCase()) ||
      a.responsavel.toLowerCase().includes(q.toLowerCase()),
  );
  currentAlunoPage = 1;
  renderAlunosTable();
}
function filterByTurma(t) {
  const q = document.getElementById("aluno-search")?.value || "";
  alunosFiltrados = DATA.alunos.filter(
    (a) =>
      (!t || a.turma === t) &&
      (!q || a.nome.toLowerCase().includes(q.toLowerCase())),
  );
  currentAlunoPage = 1;
  renderAlunosTable();
}
function filterByStatus(s) {
  alunosFiltrados = s
    ? DATA.alunos.filter((a) => a.status === s)
    : [...DATA.alunos];
  currentAlunoPage = 1;
  renderAlunosTable();
}

// ==================== NOTAS ====================
function renderNotas() {
  const listEl = document.getElementById("student-list-body");
  if (!listEl) return;
  listEl.innerHTML = DATA.alunos
    .slice(0, 8)
    .map(
      (a, i) => `
    <div class="student-list-item ${i === 0 ? "active" : ""}" onclick="selectStudent(this, ${a.id})">
      <div class="avatar" style="width:32px;height:32px;background:${a.avatar};border-radius:8px;display:grid;place-items:center;font-size:12px;font-weight:700;color:#fff">${a.nome.charAt(0)}</div>
      <div>
        <div class="student-list-name">${a.nome}</div>
        <div class="student-list-turma">${a.turma}</div>
      </div>
    </div>
  `,
    )
    .join("");
  selectStudent(listEl.querySelector(".student-list-item"), DATA.alunos[0].id);
}

function selectStudent(el, id) {
  document
    .querySelectorAll(".student-list-item")
    .forEach((i) => i.classList.remove("active"));
  el.classList.add("active");
  const aluno = DATA.alunos.find((a) => a.id === id);
  const detail = document.getElementById("grade-detail");
  if (!aluno || !detail) return;
  const grades = DATA.disciplinas.map((d) => ({
    d,
    n1: (Math.random() * 3 + 6).toFixed(1),
    n2: (Math.random() * 3 + 6).toFixed(1),
  }));
  detail.innerHTML = `
    <div style="margin-bottom:20px;padding-bottom:20px;border-bottom:1px solid var(--border)">
      <div class="flex items-center gap-2" style="margin-bottom:16px">
        <div class="avatar" style="width:48px;height:48px;background:${aluno.avatar};border-radius:12px;display:grid;place-items:center;font-size:18px;font-weight:700;color:#fff">${aluno.nome.charAt(0)}</div>
        <div>
          <div style="font-size:16px;font-weight:700;color:var(--text-primary)">${aluno.nome}</div>
          <div style="font-size:13px;color:var(--text-muted)">${aluno.turma} • ${aluno.responsavel}</div>
        </div>
        <div style="margin-left:auto;display:flex;gap:8px">
          <div style="text-align:center;background:var(--bg-tertiary);border-radius:10px;padding:10px 16px">
            <div style="font-size:20px;font-weight:800;color:${aluno.nota >= 7 ? "var(--success)" : "var(--danger)"}">${aluno.nota}</div>
            <div style="font-size:11px;color:var(--text-muted)">Média</div>
          </div>
          <div style="text-align:center;background:var(--bg-tertiary);border-radius:10px;padding:10px 16px">
            <div style="font-size:20px;font-weight:800;color:${aluno.faltas > 10 ? "var(--danger)" : "var(--success)"}">${aluno.faltas}</div>
            <div style="font-size:11px;color:var(--text-muted)">Faltas</div>
          </div>
          <div style="text-align:center;background:${aluno.nota >= 7 ? "var(--success-light)" : "var(--danger-light)"};border-radius:10px;padding:10px 16px">
            <div style="font-size:13px;font-weight:800;color:${aluno.nota >= 7 ? "var(--success)" : "var(--danger)"}">${aluno.nota >= 7 ? "Aprovado" : "Recuperação"}</div>
            <div style="font-size:11px;color:var(--text-muted)">Status</div>
          </div>
        </div>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 90px 90px 90px 120px;gap:8px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--text-muted);padding:0 0 8px;border-bottom:1px solid var(--border)">
      <span>Disciplina</span><span style="text-align:center">Nota 1</span><span style="text-align:center">Nota 2</span><span style="text-align:center">Média</span><span style="text-align:center">Status</span>
    </div>
    ${grades
      .map((g) => {
        const avg = ((+g.n1 + +g.n2) / 2).toFixed(1);
        const cls = +avg >= 7 ? "pass" : +avg >= 5 ? "rec" : "fail";
        return `
        <div class="grade-subject" style="display:grid;grid-template-columns:1fr 90px 90px 90px 120px;gap:8px;align-items:center">
          <span class="grade-subject-name">${g.d}</span>
          <input type="number" class="grade-input" value="${g.n1}" min="0" max="10" step="0.1" oninput="recalcAvg(this)" />
          <input type="number" class="grade-input" value="${g.n2}" min="0" max="10" step="0.1" oninput="recalcAvg(this)" />
          <div class="grade-avg ${cls}" id="avg-${g.d}">${avg}</div>
          <span class="badge ${cls === "pass" ? "badge-success" : cls === "rec" ? "badge-warning" : "badge-danger"}" style="justify-content:center">${cls === "pass" ? "✓ Aprovado" : cls === "rec" ? "⚠ Recuperação" : "✗ Reprovado"}</span>
        </div>`;
      })
      .join("")}
    <div style="margin-top:20px;display:flex;gap:10px;justify-content:flex-end">
      <button class="btn btn-secondary">Cancelar</button>
      <button class="btn btn-primary" onclick="showToast('Notas salvas!','Lançamento de ${aluno.nome} confirmado.','success')">💾 Salvar Notas</button>
    </div>
  `;
}

function recalcAvg(input) {
  const row = input.closest(".grade-subject");
  const inputs = row.querySelectorAll(".grade-input");
  const avg = ((+inputs[0].value + +inputs[1].value) / 2).toFixed(1);
  const avgEl = row.querySelector(".grade-avg");
  if (avgEl) {
    avgEl.textContent = avg;
    avgEl.className = `grade-avg ${+avg >= 7 ? "pass" : +avg >= 5 ? "rec" : "fail"}`;
  }
}

// ==================== CALENDAR ====================
function renderCalendar() {
  const el = document.getElementById("big-calendar");
  if (!el) return;
  el.innerHTML = buildCalendarHTML(4, 2026);
}

function renderCalendarWidget() {}

function buildCalendarHTML(month, year) {
  const months = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ];
  const days = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  const firstDay = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const events = [5, 10, 13, 20, 22, 25, 28];
  let html = `
    <div style="padding:24px">
      <div class="flex items-center justify-between" style="margin-bottom:24px">
        <div class="chart-title">${months[month - 1]} ${year}</div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-secondary btn-sm">‹ Anterior</button>
          <button class="btn btn-secondary btn-sm">Próximo ›</button>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-bottom:8px">
        ${days.map((d) => `<div style="text-align:center;font-size:12px;font-weight:700;color:var(--text-muted);padding:8px;text-transform:uppercase">${d}</div>`).join("")}
      </div>
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px">
        ${Array(firstDay).fill("<div></div>").join("")}
        ${Array.from({ length: daysInMonth }, (_, i) => {
          const d = i + 1,
            today = d === 13,
            ev = events.includes(d);
          return `<div style="min-height:80px;border:1px solid var(--border);border-radius:10px;padding:8px;cursor:pointer;transition:background .15s;background:${today ? "var(--brand-blue)" : "var(--bg-card)"}" onmouseenter="this.style.background='var(--bg-tertiary)'" onmouseleave="this.style.background='${today ? "var(--brand-blue)" : "var(--bg-card)"}'">
            <div style="font-size:14px;font-weight:${today || ev ? "800" : "500"};color:${today ? "#fff" : "var(--text-primary)"};">${d}</div>
            ${ev && !today ? `<div style="margin-top:4px;background:var(--brand-blue-light);color:var(--brand-blue);font-size:10px;font-weight:600;padding:2px 6px;border-radius:4px">Evento</div>` : ""}
          </div>`;
        }).join("")}
      </div>
    </div>
  `;
  return html;
}

// ==================== MODAL ====================
function openModal(content) {
  document.getElementById("modal-content").innerHTML = content;
  document.getElementById("modal-overlay").classList.add("open");
}
function closeModal() {
  document.getElementById("modal-overlay").classList.remove("open");
}

function openAddAluno() {
  openModal(`
    <div class="modal-header"><div class="modal-title">Novo Aluno</div><div class="modal-subtitle">Preencha os dados do novo aluno</div></div>
    <div class="modal-body">
      <div class="settings-form">
        <div class="form-row-2">
          <div class="form-group"><label>Nome completo *</label><input type="text" placeholder="Nome do aluno" /></div>
          <div class="form-group"><label>Data de Nascimento *</label><input type="date" /></div>
        </div>
        <div class="form-row-2">
          <div class="form-group"><label>Turma *</label><select>${DATA.turmas.map((t) => `<option>${t}</option>`).join("")}</select></div>
          <div class="form-group"><label>Status</label><select><option>Ativo</option><option>Inativo</option></select></div>
        </div>
        <div class="form-row-2">
          <div class="form-group"><label>Responsável *</label><input type="text" placeholder="Nome do responsável" /></div>
          <div class="form-group"><label>Telefone</label><input type="tel" placeholder="(00) 00000-0000" /></div>
        </div>
        <div class="form-group"><label>Endereço</label><input type="text" placeholder="Rua, Número, Bairro" /></div>
        <div class="form-group"><label>Observações</label><textarea rows="3" placeholder="Informações adicionais..." style="resize:vertical;width:100%;padding:10px;border:1.5px solid var(--border);border-radius:10px;background:var(--bg-primary);color:var(--text-primary);font-family:inherit"></textarea></div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" onclick="addAluno()">✓ Cadastrar Aluno</button>
    </div>
  `);
}

function openEditAluno(id) {
  const a = DATA.alunos.find((x) => x.id === id);
  if (!a) return;
  openModal(`
    <div class="modal-header"><div class="modal-title">Editar Aluno</div><div class="modal-subtitle">${a.nome}</div></div>
    <div class="modal-body">
      <div class="settings-form">
        <div class="form-row-2">
          <div class="form-group"><label>Nome completo</label><input type="text" value="${a.nome}" /></div>
          <div class="form-group"><label>Turma</label><select>${DATA.turmas.map((t) => `<option ${t === a.turma ? "selected" : ""}>${t}</option>`).join("")}</select></div>
        </div>
        <div class="form-row-2">
          <div class="form-group"><label>Responsável</label><input type="text" value="${a.responsavel}" /></div>
          <div class="form-group"><label>Telefone</label><input type="tel" value="${a.tel}" /></div>
        </div>
        <div class="form-group"><label>Status</label><select><option ${a.status === "Ativo" ? "selected" : ""}>Ativo</option><option ${a.status === "Inativo" ? "selected" : ""}>Inativo</option><option ${a.status === "Transferido" ? "selected" : ""}>Transferido</option></select></div>
      </div>
    </div>
    <div class="modal-footer">
      <button class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
      <button class="btn btn-primary" onclick="closeModal();showToast('Aluno atualizado!','Dados salvos com sucesso.','success')">💾 Salvar</button>
    </div>
  `);
}

function addAluno() {
  closeModal();
  showToast(
    "Aluno cadastrado!",
    "Novo aluno adicionado ao sistema.",
    "success",
  );
}

// ==================== TOAST ====================
function showToast(title, msg, type = "info") {
  const icons = { success: "✅", error: "❌", info: "ℹ️", warning: "⚠️" };
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<div class="toast-icon">${icons[type] || "ℹ️"}</div><div class="toast-text"><div class="toast-title">${title}</div>${msg ? `<div class="toast-msg">${msg}</div>` : ""}</div><button class="toast-close" onclick="dismissToast(this.parentElement)">✕</button>`;
  container.appendChild(toast);
  setTimeout(() => dismissToast(toast), 4000);
}

function dismissToast(el) {
  el.classList.add("closing");
  setTimeout(() => el.remove(), 250);
}

// ==================== SIDEBAR ====================
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const isMobile = window.innerWidth <= 900;
  if (isMobile) {
    sidebar.classList.toggle("mobile-open");
    let overlay = document.querySelector(".sidebar-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "sidebar-overlay";
      overlay.onclick = toggleSidebar;
      document.body.appendChild(overlay);
    }
    overlay.classList.toggle(
      "active",
      sidebar.classList.contains("mobile-open"),
    );
  } else {
    sidebar.classList.toggle("collapsed");
  }
}

// ==================== DROPDOWNS ====================
function toggleNotif() {
  document.getElementById("notif-dropdown").classList.toggle("open");
  document.getElementById("user-dropdown").classList.remove("open");
}
function toggleUserMenu() {
  document.getElementById("user-dropdown").classList.toggle("open");
  document.getElementById("notif-dropdown").classList.remove("open");
}
function closeDropdowns() {
  document.getElementById("notif-dropdown")?.classList.remove("open");
  document.getElementById("user-dropdown")?.classList.remove("open");
}
function markAllRead() {
  document
    .querySelectorAll(".notif-item.unread")
    .forEach((i) => i.classList.remove("unread"));
  document.querySelector(".notif-dot").style.display = "none";
  showToast("Notificações lidas", "Todas marcadas como lidas.", "info");
}
document.addEventListener("click", (e) => {
  if (!e.target.closest(".notif-wrap"))
    document.getElementById("notif-dropdown")?.classList.remove("open");
  if (!e.target.closest(".user-menu-wrap"))
    document.getElementById("user-dropdown")?.classList.remove("open");
});

// ==================== DARK MODE ====================
function toggleDarkMode() {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") === "dark";
  html.setAttribute("data-theme", isDark ? "light" : "dark");
  const toggle = document.getElementById("dark-toggle");
  if (toggle) toggle.checked = !isDark;
  // Update charts colors
  if (charts.freq) {
    Object.values(charts).forEach((c) => {
      if (c) {
        c.options.scales?.y?.grid &&
          (c.options.scales.y.grid.color = isDark ? "#F1F5F9" : "#1E293B");
        c.update();
      }
    });
  }
}

// ==================== CHATBOT ====================
let chatOpen = false;
function toggleChat() {
  chatOpen = !chatOpen;
  document.getElementById("chatbot-window").style.display = chatOpen
    ? "block"
    : "none";
  document.querySelector(".fab-badge").style.display = chatOpen
    ? "none"
    : "grid";
}

const chatResponses = {
  frequencia:
    "A frequência média atual é de **94.2%**. O mês com melhor desempenho foi Junho (96%). 📊",
  mensalidade:
    "Há **5 mensalidades em atraso** e 18 pendentes neste mês, totalizando R$ 42.800. 💰",
  aluno:
    "Temos **1.247 alunos matriculados** em 34 turmas. O último cadastrado foi Ana Beatriz Rodrigues. 👨‍🎓",
  professor:
    "Há **68 professores ativos** no sistema. Nenhum afastamento registrado no momento. 👩‍🏫",
  turma:
    "São **34 turmas** ativas, do 6º ao 9º ano. A maior turma é o 9ºA com 38 alunos. 📚",
  nota: "A média geral das notas é **8.3**. O 9ºA tem a maior média (9.0). 📝",
  default:
    "Entendi! Posso te ajudar com: frequência, mensalidades, alunos, notas e muito mais. Tente perguntar sobre algum desses tópicos! 🤖",
};

function sendChat() {
  const inp = document.getElementById("chat-input");
  const msg = inp.value.trim();
  if (!msg) return;
  const msgs = document.getElementById("chatbot-messages");
  msgs.innerHTML += `<div class="chat-msg user"><div class="chat-bubble">${msg}</div></div>`;
  inp.value = "";
  msgs.scrollTop = msgs.scrollHeight;
  setTimeout(() => {
    const lower = msg.toLowerCase();
    let resp = chatResponses.default;
    for (const [key, val] of Object.entries(chatResponses)) {
      if (key !== "default" && lower.includes(key)) {
        resp = val;
        break;
      }
    }
    msgs.innerHTML += `<div class="chat-msg bot"><div class="chat-bubble">${resp}</div></div>`;
    msgs.scrollTop = msgs.scrollHeight;
  }, 700);
}

// ==================== MISC ====================
function badgeStatus(s) {
  const map = {
    Ativo: "badge-success",
    Inativo: "badge-danger",
    Transferido: "badge-warning",
  };
  return `<span class="badge ${map[s] || "badge-blue"}">${s}</span>`;
}
function badgeStatusFin(s) {
  const map = {
    Pago: "badge-success",
    Pendente: "badge-warning",
    Atrasado: "badge-danger",
  };
  return `<span class="badge ${map[s] || "badge-blue"}">${s}</span>`;
}

function toggleTask(el) {
  el.classList.toggle("done");
  const check = el.querySelector(".task-check");
  check.textContent = el.classList.contains("done") ? "✓" : "";
  const badge = el.querySelector(".task-priority");
  if (el.classList.contains("done") && badge) {
    badge.className = "task-priority badge badge-success";
    badge.textContent = "Ok";
  }
}

function handleSearch(val) {
  if (val.length > 2) showToast("Buscando...", `"${val}"`, "info");
}

// ==================== GLOBAL SEARCH SHORTCUT ====================
document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === "k") {
    e.preventDefault();
    document.getElementById("global-search")?.focus();
  }
  if (e.key === "Escape") {
    closeModal();
    closeDropdowns();
  }
});
