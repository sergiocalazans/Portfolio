// Função chamada pelo evento 'onsubmit' do formulário de contato.
function enviarMsg(event) {
  // Previne o comportamento padrão do formulário, que é recarregar a página.
  event.preventDefault();

  // Obtém o valor (texto) digitado no campo com o id 'nome'.
  const nome = document.getElementById("nome").value;
  // Obtém o valor (texto) digitado no campo com o id 'mensagem'.
  const mensagem = document.getElementById("mensagem").value;
  // Define o número de telefone de destino do WhatsApp. Formato: [código do país][DDD][número].
  const contato = "5541996678019";

  // Cria a mensagem final usando um template string para combinar os textos.
  const texto = `Olá! Meu nome é ${nome}, ${mensagem}`;
  // Codifica a mensagem para que possa ser usada com segurança em uma URL (converte espaços, acentos, etc.).
  const msgFormatada = encodeURIComponent(texto);

  // Monta a URL final do WhatsApp com o número de contato e a mensagem formatada.
  const url = `https://wa.me/${contato}?text=${msgFormatada}`;

  // Abre a URL do WhatsApp em uma nova aba do navegador.
  window.open(url, "_blank");
}

// =======================================================
// PROJETOS DO GITHUB E DO ARQUIVO projetos.json
// =======================================================

const USUARIO_GITHUB = "sergiocalazans";
const URL_REPOSITORIOS_GITHUB = `https://api.github.com/users/${USUARIO_GITHUB}/repos?type=owner&sort=updated&per_page=100`;
const URL_PROJETOS_JSON = "./projetos.json";
const TOPICO_PORTFOLIO = "portfolio";
const LIMITE_PROJETOS = 6;
const LIMITE_TECNOLOGIAS = 6;

const categoriasProjetos = {
  "data-ai": {
    nome: "Dados e Inteligência Artificial",
    secaoId: "projetos-dados-ia",
  },
  "software-development": {
    nome: "Desenvolvimento de Software",
    secaoId: "projetos-desenvolvimento-software",
  },
  automation: {
    nome: "Automação de Processos",
    secaoId: "projetos-automacao-processos",
  },
  iot: { nome: "Internet das Coisas", secaoId: "projetos-internet-das-coisas" },
};
const imagensCategorias = {
  "data-ai": "./img/banners/ciencia-de-dados.jpg",
  "software-development": "./img/banners/pessoais.jpg",
  automation: "./img/banners/automacao.png",
  iot: "./img/banners/internet-das-coisas.jpeg",
};
const tiposProjeto = {
  academic: "Acadêmico",
  personal: "Pessoal",
  professional: "Profissional",
  freelance: "Freelancer",
  research: "Pesquisa",
};
// Compatibilidade da migração: origem acadêmica/profissional nunca define categoria.
const categoriasLegadas = {
  "data-science": "data-ai",
  "data-analysis": "data-ai",
  dados: "data-ai",
  "web-development": "software-development",
  "internet-of-things": "iot",
};
const classificacoesLegadas = {
  "sergiocalazans/brasileirao-analytics": "data-ai",
  "sergiocalazans/curriculum-advisor": "data-ai",
  "sergiocalazans/sistema-x": "software-development",
  "sergiocalazans/data-food-management-system": "software-development",
  "sergiocalazans/db-academic-system": "software-development",
  "glaucia05/jogodamaspoo": "software-development",
  "willian14551/karaoke-letter": "software-development",
  "portfolio-estagio-tjpr": "automation",
};
const nomesTecnologias = {
  "file-handling": "Manipulação de Arquivos",
  "structured-data": "Dados Estruturados",
  python: "Python",
  javascript: "JavaScript",
  typescript: "TypeScript",
  java: "Java",
  c: "C",
  "c-plus-plus": "C++",
  haskell: "Haskell",
  prolog: "Prolog",
  php: "PHP",
  html: "HTML",
  css: "CSS",
  sql: "SQL",
  react: "React",
  vite: "Vite.js",
  nodejs: "Node.js",
  flask: "Flask",
  pandas: "Pandas",
  numpy: "NumPy",
  pyspark: "PySpark",
  "apache-spark": "Apache Spark",
  "spark-sql": "Spark SQL",
  hadoop: "Hadoop",
  mapreduce: "MapReduce",
  hdfs: "HDFS",
  "scikit-learn": "Scikit-learn",
  mysql: "MySQL",
  sqlalchemy: "SQLAlchemy",
  postgresql: "PostgreSQL",
  docker: "Docker",
  streamlit: "Streamlit",
  plotly: "Plotly",
  matplotlib: "Matplotlib",
  openpyxl: "OpenPyXL",
  reportlab: "ReportLab",
  gunicorn: "Gunicorn",
  pymysql: "PyMySQL",
  esp32: "ESP32",
  arduino: "Arduino",
  micropython: "MicroPython",
  mqtt: "MQTT",
  tcp: "TCP",
  udp: "UDP",
  "paho-mqtt": "Paho MQTT",
  sensors: "Sensores",
  "socket-programming": "Sockets",
  "client-server": "Cliente-servidor",
  "embedded-systems": "Sistemas Embarcados",
  "smart-city": "Smart City",
  "power-automate": "Power Automate",
  "office-scripts": "Office Scripts",
  excel: "Excel",
  sharepoint: "SharePoint",
  rpa: "RPA",
  pyautogui: "PyAutoGUI",
  keyboard: "Keyboard",
  selenium: "Selenium",
  "process-automation": "Automação de Processos",
  "document-processing": "Processamento de Documentos",
  "data-extraction": "Extração de Dados",
  p5js: "p5.js",
  "p5-sound": "p5.sound",
  "swi-prolog": "SWI-Prolog",
  swing: "Swing",
  maven: "Maven",
  junit: "JUnit",
  oop: "POO",
  "symbolic-ai": "IA Simbólica",
  "functional-programming": "Programação Funcional",
  "logic-programming": "Programação Lógica",
  "design-patterns": "Padrões de Projeto",
  "software-architecture": "Arquitetura de Software",
  "expert-system": "Sistema Especialista",
  "knowledge-base": "Base de Conhecimento",
  "data-analysis": "Análise de Dados",
  "machine-learning": "Machine Learning",
  "artificial-intelligence": "Inteligência Artificial",
  "big-data": "Big Data",
  "data-processing": "Processamento de Dados",
  "data-visualization": "Visualização de Dados",
  "distributed-computing": "Computação Distribuída",
  "sports-analytics": "Análise Esportiva",
  etl: "ETL",
  "game-development": "Desenvolvimento de Jogos",
  "creative-coding": "Programação Criativa",
  "object-persistence": "Persistência de Objetos",
  "data-structures": "Estruturas de Dados",
  "binary-search-tree": "Árvore de Busca Binária",
  "linked-list": "Lista Encadeada",
  "stored-procedures": "Procedimentos Armazenados",
  "database-design": "Modelagem de Dados",
  json: "JSON",
  "rest-api": "API REST",
  "css-grid": "CSS Grid",
  "jupyter-notebook": "Jupyter Notebook",
};
const sinonimosTecnicos = {
  html5: "html",
  css3: "css",
  js: "javascript",
  ts: "typescript",
  "node.js": "nodejs",
  "node-js": "nodejs",
  reactjs: "react",
  "react.js": "react",
  "pandas-python": "pandas",
  "apache-hadoop": "hadoop",
  "p5.js": "p5js",
  "p5.sound": "p5-sound",
  "c++": "c-plus-plus",
  cpp: "c-plus-plus",
  "language-c": "c",
  poo: "oop",
  "programacao-orientada-a-objetos": "oop",
  "analise-de-dados": "data-analysis",
  "pyautogui-automation": "pyautogui",
};
const topicosInternos = new Set([
  TOPICO_PORTFOLIO,
  "destaque",
  ...Object.keys(categoriasProjetos),
  ...Object.keys(tiposProjeto),
  "academic-project",
  "university-project",
  "profissional",
  "dados",
  "database",
  "web-development",
  "internet-of-things",
  "data-science",
]);
const linguagens = [
  "python",
  "javascript",
  "typescript",
  "java",
  "c",
  "c-plus-plus",
  "haskell",
  "prolog",
  "php",
  "sql",
  "micropython",
  "html",
  "css",
];
const tecnologiasPrioritarias = [
  "flask",
  "mysql",
  "sqlalchemy",
  "docker",
  "swi-prolog",
  "symbolic-ai",
  "functional-programming",
  "apache-spark",
  "pyspark",
  "spark-sql",
  "hadoop",
  "mapreduce",
  "streamlit",
  "pandas",
  "scikit-learn",
  "plotly",
  "numpy",
  "esp32",
  "mqtt",
  "tcp",
  "udp",
  "power-automate",
  "office-scripts",
  "excel",
  "pyautogui",
  "swing",
  "p5js",
  "p5-sound",
];

function normalizarTexto(texto = "") {
  return String(texto ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function removerItensDuplicados(itens = []) {
  const vistos = new Set();
  return itens.filter((item) => {
    const chave = normalizarTexto(item);
    if (!chave || vistos.has(chave)) return false;
    vistos.add(chave);
    return true;
  });
}

function normalizarTecnologia(valor) {
  const chave = normalizarTexto(valor).replace(/\s+/g, "-");
  return sinonimosTecnicos[chave] || chave;
}

function normalizarTecnologias(itens = []) {
  return removerItensDuplicados(itens.map(normalizarTecnologia)).filter(
    (tag) => !topicosInternos.has(tag),
  );
}

function selecionarTecnologias(itens) {
  const principais = linguagens.filter((tag) => !["html", "css"].includes(tag));
  const prioridade = (tag) =>
    principais.includes(tag)
      ? principais.indexOf(tag)
      : tecnologiasPrioritarias.includes(tag)
        ? 20 + tecnologiasPrioritarias.indexOf(tag)
        : 100;
  return normalizarTecnologias(itens)
    .sort((a, b) => prioridade(a) - prioridade(b))
    .slice(0, LIMITE_TECNOLOGIAS);
}

async function buscarJson(url, opcoes = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const resposta = await fetch(url, { ...opcoes, signal: controller.signal });
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
    const dados = await resposta.json();
    if (!Array.isArray(dados))
      throw new Error("A fonte deve retornar uma lista.");
    return dados;
  } finally {
    clearTimeout(timeout);
  }
}

const CACHE_REPOSITORIOS = "portfolio:repositorios:v1";
const QUINZE_MINUTOS = 15 * 60 * 1000;
const UM_DIA = 24 * 60 * 60 * 1000;

function lerCache(chave, validade) {
  try {
    const cache = JSON.parse(localStorage.getItem(chave));
    if (cache && Date.now() - cache.salvoEm < validade) return cache.dados;
  } catch {
    // Armazenamento bloqueado ou inválido não impede o carregamento.
  }
  return null;
}

function salvarCache(chave, dados) {
  try {
    localStorage.setItem(chave, JSON.stringify({ salvoEm: Date.now(), dados }));
  } catch {
    // O cache é opcional, inclusive em navegação privada.
  }
}

async function buscarRepositoriosGitHub() {
  const cache = lerCache(CACHE_REPOSITORIOS, QUINZE_MINUTOS);
  if (Array.isArray(cache)) return cache;

  const repositorios = [];
  try {
    for (let pagina = 1; ; pagina++) {
      const lote = await buscarJson(
        `${URL_REPOSITORIOS_GITHUB}&page=${pagina}`,
        {
          headers: { Accept: "application/vnd.github+json" },
        },
      );
      repositorios.push(...lote);
      if (lote.length < 100) {
        salvarCache(CACHE_REPOSITORIOS, repositorios);
        return repositorios;
      }
    }
  } catch (erro) {
    const anteriores = lerCache(CACHE_REPOSITORIOS, UM_DIA);
    if (Array.isArray(anteriores)) return anteriores;
    throw erro;
  }
}

async function buscarProjetosJson() {
  return buscarJson(URL_PROJETOS_JSON, { cache: "no-cache" });
}

function obterTopicosRepositorio(repo) {
  return removerItensDuplicados(
    (Array.isArray(repo.topics) ? repo.topics : []).map(normalizarTexto),
  );
}

function identificarCategoriaRepositorio(repo) {
  if (!repo || repo.private || repo.fork || repo.archived || repo.disabled)
    return null;
  const topicos = obterTopicosRepositorio(repo);
  if (!topicos.includes(TOPICO_PORTFOLIO)) return null;
  const atuais = topicos.filter((tag) =>
    Object.hasOwn(categoriasProjetos, tag),
  );
  if (atuais.length) return atuais.length === 1 ? atuais[0] : null;
  const explicita = classificacoesLegadas[normalizarTexto(repo.full_name)];
  if (explicita) return explicita;
  const antigas = removerItensDuplicados(
    topicos.map((tag) => categoriasLegadas[tag]).filter(Boolean),
  );
  return antigas.length === 1 ? antigas[0] : null;
}

function obterTecnologiasRepositorio(repo) {
  // A linguagem inferida pelo GitHub não comprova uso: os Topics são auditados.
  return normalizarTecnologias(obterTopicosRepositorio(repo));
}

function urlSegura(valor, permitirLocal = false) {
  if (typeof valor !== "string" || !valor.trim()) return "";
  try {
    const url = new URL(valor, "https://portfolio.invalid/");
    if (
      !["https:", "http:"].includes(url.protocol) ||
      url.username ||
      url.password
    )
      return "";
    if (url.hostname === "portfolio.invalid")
      return permitirLocal && /^\.?(?:\/)?img\//.test(valor) ? valor : "";
    return url.href;
  } catch {
    return "";
  }
}

function obterBannerRepositorio(repo) {
  const partes = String(repo.full_name || "").split("/");
  if (partes.length !== 2) return "";
  return `https://raw.githubusercontent.com/${partes.map(encodeURIComponent).join("/")}/${encodeURIComponent(repo.default_branch || "main")}/img/banner.png`;
}

function converterRepositorioGitHub(repo) {
  const categoria = identificarCategoriaRepositorio(repo);
  if (!categoria) return null;
  const origens = obterTopicosRepositorio(repo).filter((tag) =>
    Object.hasOwn(tiposProjeto, tag),
  );
  return {
    id: `github-${repo.id}`,
    categoria,
    titulo: String(repo.name || "").replace(/[-_]+/g, " "),
    descricao: repo.description || "Projeto disponível no GitHub.",
    linkRepositorio: urlSegura(repo.html_url),
    linkAplicacao: urlSegura(repo.homepage),
    arquivo: obterBannerRepositorio(repo),
    tecnologias: obterTecnologiasRepositorio(repo),
    repositorio: normalizarTexto(repo.full_name),
    origem: "github",
    tipoProjeto: origens.length === 1 ? origens[0] : "",
    destaque: obterTopicosRepositorio(repo).includes("destaque"),
    atualizadoEm: repo.updated_at,
  };
}

function converterProjetoJson(projeto) {
  if (!projeto || typeof projeto !== "object") return null;
  const anterior = normalizarTexto(projeto.categoria);
  const categoria = Object.hasOwn(categoriasProjetos, anterior)
    ? anterior
    : classificacoesLegadas[
        normalizarTexto(projeto.repositorio || projeto.id)
      ] || categoriasLegadas[anterior];
  if (
    !Object.hasOwn(categoriasProjetos, categoria) ||
    typeof projeto.titulo !== "string" ||
    !projeto.titulo.trim()
  )
    return null;
  return {
    id: projeto.id || `json-${normalizarTexto(projeto.titulo)}`,
    categoria,
    titulo: projeto.titulo,
    descricao: projeto.descricao || "Projeto apresentado no portfólio.",
    linkRepositorio: urlSegura(projeto.linkRepositorio || projeto.link),
    linkAplicacao: urlSegura(projeto.linkAplicacao),
    arquivo: urlSegura(projeto.arquivo, true) || imagensCategorias[categoria],
    tecnologias: normalizarTecnologias(
      Array.isArray(projeto.tecnologias) ? projeto.tecnologias : [],
    ),
    repositorio: normalizarTexto(projeto.repositorio),
    origem: "json",
    tipoProjeto: Object.hasOwn(tiposProjeto, projeto.tipoProjeto)
      ? projeto.tipoProjeto
      : "",
    destaque: projeto.destaque === true,
    atualizadoEm: projeto.atualizadoEm || null,
  };
}

function criarChaveProjeto(projeto) {
  const link = urlSegura(projeto.linkRepositorio);
  let repositorio = normalizarTexto(projeto.repositorio)
    .replace(/\.git\/?$/, "")
    .replace(/\/$/, "");
  if (link) {
    const url = new URL(link);
    if (url.hostname === "github.com")
      repositorio = normalizarTexto(url.pathname)
        .replace(/^\//, "")
        .replace(/\.git\/?$/, "")
        .replace(/\/$/, "");
  }
  if (repositorio) return `repo:${repositorio}`;
  if (link) return `link:${link.replace(/\/$/, "")}`;
  return `titulo:${normalizarTexto(projeto.titulo)}`;
}

function removerProjetosDuplicados(projetos) {
  const unicos = new Map();
  for (const projeto of projetos) {
    const chave = criarChaveProjeto(projeto);
    if (
      !unicos.has(chave) ||
      (projeto.origem === "json" && unicos.get(chave).origem === "github")
    )
      unicos.set(chave, projeto);
  }
  return [...unicos.values()];
}

function ordenarProjetos(projetos) {
  return [...projetos].sort(
    (a, b) =>
      Number(b.destaque) - Number(a.destaque) ||
      (Date.parse(b.atualizadoEm) || 0) - (Date.parse(a.atualizadoEm) || 0) ||
      a.titulo.localeCompare(b.titulo, "pt-BR"),
  );
}

function criarCardProjeto(projeto) {
  const card = document.createElement("article");
  card.className = "projetos-card";
  const imagem = document.createElement("img");
  imagem.className = "projetos-imagem";
  imagem.alt = `Banner do projeto ${projeto.titulo}`;
  imagem.loading = "lazy";
  imagem.addEventListener(
    "error",
    () => {
      imagem.src = imagensCategorias[projeto.categoria];
    },
    { once: true },
  );
  imagem.src =
    urlSegura(projeto.arquivo, true) || imagensCategorias[projeto.categoria];
  const textos = document.createElement("div");
  textos.className = "caixa-textos-projetos";
  textos.tabIndex = 0;
  textos.setAttribute("aria-label", `Detalhes do projeto ${projeto.titulo}`);
  const titulo = document.createElement("h3");
  titulo.className = "info-projetos";
  titulo.textContent = projeto.titulo;
  textos.appendChild(titulo);
  if (projeto.tipoProjeto || projeto.destaque) {
    const origem = document.createElement("p");
    origem.className = "projeto-origem";
    origem.textContent = [
      tiposProjeto[projeto.tipoProjeto],
      projeto.destaque ? "Destaque" : "",
    ]
      .filter(Boolean)
      .join(" · ");
    textos.appendChild(origem);
  }
  const descricao = document.createElement("p");
  descricao.className = "p-projetos";
  descricao.textContent = projeto.descricao;
  textos.appendChild(descricao);
  const tecnologias = selecionarTecnologias(projeto.tecnologias);
  if (tecnologias.length) {
    const lista = document.createElement("ul");
    lista.className = "projeto-tecnologias";
    lista.setAttribute("aria-label", "Tecnologias e conceitos");
    for (const tecnologia of tecnologias) {
      const tag = document.createElement("li");
      tag.textContent =
        nomesTecnologias[tecnologia] || tecnologia.replace(/-/g, " ");
      lista.appendChild(tag);
    }
    textos.appendChild(lista);
  }
  for (const [url, rotulo] of [
    [projeto.linkRepositorio, "Ver repositório"],
    [
      projeto.linkAplicacao,
      projeto.linkRepositorio ? "Ver aplicação" : "Ver projeto",
    ],
  ]) {
    if (!urlSegura(url)) continue;
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "link-projeto";
    link.textContent = rotulo;
    link.setAttribute("aria-label", `${rotulo}: ${projeto.titulo}`);
    textos.appendChild(link);
  }
  card.append(imagem, textos);
  return card;
}

function obterContainerCategoria(categoria) {
  return (
    document
      .getElementById(categoriasProjetos[categoria]?.secaoId)
      ?.querySelector(".projetos-caixa") || null
  );
}

function ocultarCategoriasVazias() {
  for (const [categoria, config] of Object.entries(categoriasProjetos)) {
    const vazio = !obterContainerCategoria(categoria)?.children.length;
    const secao = document.getElementById(config.secaoId);
    if (secao) secao.hidden = vazio;
    document.querySelectorAll(`[href="#${config.secaoId}"]`).forEach((link) => {
      (link.closest(".projetos-card") || link).hidden = vazio;
    });
  }
}

function renderizarProjetos(projetos) {
  for (const [categoria, config] of Object.entries(categoriasProjetos)) {
    const container = obterContainerCategoria(categoria);
    if (!container) continue;
    container.replaceChildren();
    const secao = document.getElementById(config.secaoId);
    secao.querySelector(".ver-todos-projetos")?.remove();
    const lista = projetos.filter((projeto) => projeto.categoria === categoria);
    lista.forEach((projeto, indice) => {
      const card = criarCardProjeto(projeto);
      card.hidden = indice >= LIMITE_PROJETOS;
      container.appendChild(card);
    });
    if (lista.length > LIMITE_PROJETOS) {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "ver-todos-projetos";
      botao.textContent = `Ver todos os projetos (${lista.length})`;
      botao.setAttribute("aria-expanded", "false");
      botao.setAttribute("aria-controls", container.id);
      botao.addEventListener("click", () => {
        const expandir = botao.getAttribute("aria-expanded") !== "true";
        [...container.children].forEach((card, indice) => {
          card.hidden = !expandir && indice >= LIMITE_PROJETOS;
        });
        botao.setAttribute("aria-expanded", String(expandir));
        botao.textContent = expandir
          ? "Recolher projetos"
          : `Ver todos os projetos (${lista.length})`;
      });
      secao.appendChild(botao);
    }
  }
  ocultarCategoriasVazias();
}

function extrairTituloReadme(conteudo) {
  const texto = String(conteudo).replace(
    /^\s*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\s*\1\s*$/gm,
    "",
  );
  const titulo =
    texto.match(/^ {0,3}#\s+(.+?)(?:\s+#+)?\s*$/m) ||
    texto.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i) ||
    texto.match(/^([^\n]+)\n {0,3}={3,}\s*$/m);
  if (!titulo) return "";
  return titulo[1]
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]*>/g, "")
    .replace(/[*_`]/g, "")
    .replace(
      /&(?:amp|lt|gt|quot|apos|nbsp);/g,
      (entidade) =>
        ({
          "&amp;": "&",
          "&lt;": "<",
          "&gt;": ">",
          "&quot;": '"',
          "&apos;": "'",
          "&nbsp;": " ",
        })[entidade],
    )
    .replace(/\s+/g, " ")
    .trim();
}

async function atualizarTitulosReadme(projetos) {
  await Promise.all(
    projetos.map(async (projeto) => {
      if (!/^[a-z0-9_.-]+\/[a-z0-9_.-]+$/i.test(projeto.repositorio)) return;
      const chaveCache = `portfolio:readme:v1:${projeto.repositorio}`;
      const tituloSalvo = lerCache(chaveCache, UM_DIA);
      if (typeof tituloSalvo === "string" && tituloSalvo) {
        projeto.titulo = tituloSalvo;
        return;
      }
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      try {
        const resposta = await fetch(
          `https://raw.githubusercontent.com/${projeto.repositorio}/HEAD/README.md`,
          {
            signal: controller.signal,
          },
        );
        if (!resposta.ok) return;
        const titulo = extrairTituloReadme(await resposta.text());
        if (titulo) {
          projeto.titulo = titulo;
          salvarCache(chaveCache, titulo);
        }
      } catch {
        // README ausente, limite da API ou rede indisponível: manter o título disponível.
      } finally {
        clearTimeout(timeout);
      }
    }),
  );
}

async function carregarProjetos() {
  const status = document.getElementById("status-projetos");
  const resultados = await Promise.allSettled([
    buscarRepositoriosGitHub(),
    buscarProjetosJson(),
  ]);
  const [github, manual] = resultados;
  const projetos = ordenarProjetos(
    removerProjetosDuplicados([
      ...(manual.status === "fulfilled"
        ? manual.value.map(converterProjetoJson).filter(Boolean)
        : []),
      ...(github.status === "fulfilled"
        ? github.value.map(converterRepositorioGitHub).filter(Boolean)
        : []),
    ]),
  );
  await atualizarTitulosReadme(projetos);
  renderizarProjetos(ordenarProjetos(projetos));
  const falhas = resultados.filter(
    (resultado) => resultado.status === "rejected",
  );
  if (status) {
    status.hidden = projetos.length > 0 && falhas.length === 0;
    status.textContent = !projetos.length
      ? "Nenhum projeto disponível no momento. Tente novamente mais tarde."
      : falhas.length
        ? "Parte dos projetos está indisponível no momento. Os projetos disponíveis são apresentados abaixo."
        : "";
  }
  falhas.forEach((resultado) =>
    console.warn("Fonte de projetos indisponível:", resultado.reason.message),
  );
}
document.addEventListener("DOMContentLoaded", carregarProjetos);

// =======================================================
// LÓGICA DO MENU HAMBÚRGUER (MOBILE)
// =======================================================

// Seleciona os elementos HTML necessários e os armazena em constantes.
const btnMobile = document.getElementById("btn-mobile"); // O botão hambúrguer.
const nav = document.getElementById("navegacao"); // O elemento <nav>.
const menuLinks = document.querySelectorAll(".menu-link"); // Todos os links do menu.
const navLogo = document.querySelector(".nav-logo"); // O logo "Portfólio".

// Função que abre ou fecha o menu.
function toggleMenu(event) {
  // Em dispositivos de toque, previne o "clique fantasma" que pode ocorrer após o evento de toque.
  if (event.type === "touchstart") event.preventDefault();

  // Adiciona/remove a classe 'active' do elemento <nav>. O CSS usa essa classe para mostrar/esconder o menu.
  nav.classList.toggle("active");
  // Verifica se o menu está ativo agora.
  const active = nav.classList.contains("active");
  // Atualiza o atributo 'aria-expanded' para acessibilidade (leitores de tela).
  btnMobile.setAttribute("aria-expanded", active);
  // Atualiza o 'aria-label' para leitores de tela, indicando a ação do botão.
  if (active) {
    btnMobile.setAttribute("aria-label", "Fechar Menu");
  } else {
    btnMobile.setAttribute("aria-label", "Abrir Menu");
  }
}

// Função específica para fechar o menu.
function closeMenu() {
  // Verifica se o menu está aberto (se tem a classe 'active').
  if (nav.classList.contains("active")) {
    // Remove a classe 'active' para fechar o menu.
    nav.classList.remove("active");
    // Redefine os atributos de acessibilidade para o estado fechado.
    btnMobile.setAttribute("aria-expanded", "false");
    btnMobile.setAttribute("aria-label", "Abrir Menu");
  }
}

// Adiciona o evento de 'clique' ao botão para chamar a função toggleMenu.
btnMobile.addEventListener("click", toggleMenu);
// Adiciona o evento de 'toque' para compatibilidade com celulares e tablets.
btnMobile.addEventListener("touchstart", toggleMenu);

// Itera sobre cada link do menu.
menuLinks.forEach((link) => {
  // Adiciona um evento de clique a cada link.
  link.addEventListener("click", closeMenu); // Quando um link for clicado, o menu se fechará.
});
// Adiciona um evento de clique ao logo.
navLogo.addEventListener("click", closeMenu); // Quando o logo for clicado, o menu também se fechará.
