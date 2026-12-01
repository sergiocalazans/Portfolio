const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

// DOM mínimo para verificar contratos de renderização sem dependências de produção.
class Element {
  constructor(tag = 'div') { this.tagName = tag; this.children = []; this.attributes = {}; this.listeners = {}; this.hidden = false; this.className = ''; this.textContent = ''; this.value = ''; this.classList = { contains: x => this.className.split(' ').includes(x), toggle: x => { this.className = this.classList.contains(x) ? this.className.replace(x, '').trim() : `${this.className} ${x}`.trim(); }, remove: x => { this.className = this.className.replace(x, '').trim(); } }; }
  appendChild(el) { el.parent = this; this.children.push(el); return el; }
  append(...els) { els.forEach(el => this.appendChild(el)); }
  replaceChildren(...els) { this.children = []; this.append(...els); }
  setAttribute(k, v) { this.attributes[k] = String(v); }
  getAttribute(k) { return this.attributes[k] ?? null; }
  addEventListener(k, fn, options) { this.listeners[k] = { fn, options }; }
  dispatch(k, event = {}) { const l = this.listeners[k]; if (l) { l.fn(event); if (l.options?.once) delete this.listeners[k]; } }
  remove() { this.parent.children = this.parent.children.filter(el => el !== this); }
  querySelector(selector) { return this.children.find(el => selector.startsWith('.') && el.className.split(' ').includes(selector.slice(1))) || this.children.map(el => el.querySelector(selector)).find(Boolean) || null; }
  closest(selector) { return selector === '.projetos-card' && this.className === 'projetos-card' ? this : this.parent?.closest(selector); }
}
function setup(fetch = async () => ({ ok: true, json: async () => [] })) {
  const ids = {}; const links = []; const opened = [];
  const configs = { 'data-ai': 'dados-ia', 'software-development': 'desenvolvimento-software', automation: 'automacao-processos', iot: 'internet-das-coisas' };
  for (const [cat, suffix] of Object.entries(configs)) {
    const section = ids[`projetos-${suffix}`] = new Element('section');
    const list = new Element(); list.className = 'projetos-caixa'; list.id = `lista-${cat}`; section.appendChild(list);
    const card = new Element(); card.className = 'projetos-card'; const link = new Element('a'); link.href = `#projetos-${suffix}`; card.appendChild(link); links.push(link);
  }
  for (const id of ['btn-mobile', 'navegacao', 'status-projetos', 'nome', 'mensagem']) ids[id] = new Element();
  const logo = new Element('a'); const menu = new Element('a');
  const document = { createElement: tag => new Element(tag), getElementById: id => ids[id], addEventListener() {}, querySelector: selector => selector === '.nav-logo' ? logo : null, querySelectorAll: selector => selector === '.menu-link' ? [menu] : links.filter(link => selector === `[href="${link.href}"]`) };
  const ctx = vm.createContext({ document, window: { open: (...args) => opened.push(args) }, fetch, URL, AbortController, setTimeout, clearTimeout, console: { warn() {} } });
  vm.runInContext(fs.readFileSync('script.js', 'utf8'), ctx);
  return { ctx, ids, links, opened, menu, run: code => vm.runInContext(code, ctx) };
}
const repo = (extra = {}) => ({ id: 1, name: 'Projeto', full_name: 'sergiocalazans/projeto', html_url: 'https://github.com/sergiocalazans/projeto', topics: ['portfolio', 'data-ai', 'python', 'pandas', 'academic'], ...extra });
const plain = value => JSON.parse(JSON.stringify(value));

function habilitarCache(ctx) {
  const entries = new Map();
  ctx.localStorage = { getItem: key => entries.get(key) ?? null, setItem: (key,value) => entries.set(key,value) };
  return entries;
}

test('cache evita novas consultas à API durante quinze minutos', async () => {
  let calls = 0;
  const {ctx} = setup(async () => { calls++; return {ok:true,json:async()=>[repo()]}; });
  habilitarCache(ctx);
  await ctx.buscarRepositoriosGitHub();
  await ctx.buscarRepositoriosGitHub();
  assert.equal(calls,1);
});

test('falha 403 reutiliza cache de até um dia e rejeita cache mais antigo', async () => {
  const {ctx} = setup(async()=>({ok:false,status:403}));
  const entries = habilitarCache(ctx);
  entries.set('portfolio:repositorios:v1',JSON.stringify({salvoEm:Date.now()-3600000,dados:[repo()]}));
  assert.equal((await ctx.buscarRepositoriosGitHub()).length,1);
  entries.set('portfolio:repositorios:v1',JSON.stringify({salvoEm:Date.now()-90000000,dados:[repo()]}));
  await assert.rejects(ctx.buscarRepositoriosGitHub(),/HTTP 403/);
});

test('README usa arquivo público, sem API REST, e reutiliza título em cache', async () => {
  const urls=[];
  const {ctx}=setup(async url=>{urls.push(url);return {ok:true,text:async()=> '# Título real'};});
  habilitarCache(ctx);
  const projetos=[{repositorio:'dono/repo',titulo:'Nome anterior'}];
  await ctx.atualizarTitulosReadme(projetos);
  await ctx.atualizarTitulosReadme(projetos);
  assert.deepEqual(urls,['https://raw.githubusercontent.com/dono/repo/HEAD/README.md']);
  assert.equal(projetos[0].titulo,'Título real');
});

test('títulos vêm do H1 do README, sem formatação ou HTML executável', () => {
  const { ctx } = setup();
  assert.equal(ctx.extrairTituloReadme('# Brasileirão Analytics\n\n## Sobre'), 'Brasileirão Analytics');
  assert.equal(ctx.extrairTituloReadme('# 🎤 **Karaoke Letter**'), '🎤 Karaoke Letter');
  assert.equal(ctx.extrairTituloReadme('<h1 align="center">Dados &amp; IA</h1>'), 'Dados & IA');
  assert.equal(ctx.extrairTituloReadme('Meu projeto\n=========='), 'Meu projeto');
  assert.equal(ctx.extrairTituloReadme('```md\n# Exemplo\n```\n# Título real'), 'Título real');
  assert.equal(ctx.extrairTituloReadme('## Sem título principal'), '');
});
test('README atualiza títulos automáticos e manuais, mantendo fallback em falhas', async () => {
  const { ctx } = setup(async url => {
    if (url.includes('/falha/')) throw new Error('Rede indisponível');
    return {ok:true, text:async()=> '# Nome no README'};
  });
  const projetos = [{repositorio:'dono/automatico',titulo:'slug',origem:'github'}, {repositorio:'dono/manual',titulo:'Cadastro',origem:'json'}, {repositorio:'falha/repo',titulo:'Fallback'}, {repositorio:'',titulo:'Externo'}];
  await ctx.atualizarTitulosReadme(projetos);
  assert.deepEqual(projetos.map(p=>p.titulo), ['Nome no README','Nome no README','Fallback','Externo']);
});
test('somente quatro categorias, na ordem solicitada', () => {
  assert.deepEqual(plain(setup().run('Object.keys(categoriasProjetos)')), ['data-ai', 'software-development', 'automation', 'iot']);
});
test('elegibilidade: portfolio, uma categoria, público, ativo e sem fork', () => {
  const { ctx } = setup();
  assert.equal(ctx.converterRepositorioGitHub(repo()).categoria, 'data-ai');
  for (const extra of [{ topics: ['data-ai'] }, { topics: ['portfolio'] }, { topics: ['portfolio', 'academic'] }, { topics: ['portfolio', 'data-ai', 'iot'] }, { private: true }, { fork: true }, { archived: true }, { disabled: true }]) assert.equal(ctx.converterRepositorioGitHub(repo(extra)), null);
});
test('migração explícita e aliases sem categorias arbitrárias', () => {
  const { ctx } = setup();
  assert.equal(ctx.identificarCategoriaRepositorio(repo({ full_name: 'sergiocalazans/curriculum-advisor', topics: ['portfolio', 'academic'] })), 'data-ai');
  assert.equal(ctx.identificarCategoriaRepositorio(repo({ topics: ['portfolio', 'web-development'] })), 'software-development');
  assert.equal(ctx.identificarCategoriaRepositorio(repo({ topics: ['portfolio', 'database'] })), null);
  assert.equal(ctx.identificarCategoriaRepositorio(repo({ topics: ['portfolio', 'data-ai', 'data-analysis'] })), 'data-ai');
});
test('normalização de caixa, sinônimos e remoção de controles/origens', () => {
  const { ctx } = setup();
  assert.deepEqual(plain(ctx.normalizarTecnologias(['Python','PYTHON','p5.js','p5js','HTML5','html','POO','Programação Orientada a Objetos','portfolio','DESTAQUE','academic','personal','professional','freelance','research','data-ai','iot','software-development','automation'])), ['python','p5js','html','oop']);
});
test('seis tags e prioridade técnica, sem inferir linguagem pela API', () => {
  const { ctx } = setup();
  const tags = ctx.selecionarTecnologias(['academic','css','docker','flask','html','javascript','mysql','pandas','python','sqlalchemy']);
  assert.deepEqual(plain(tags), ['python','javascript','flask','mysql','sqlalchemy','docker']);
  assert.deepEqual(plain(ctx.obterTecnologiasRepositorio(repo({ language: 'Ruby', topics: ['portfolio','data-ai','python'] }))), ['python']);
});
test('JSON externo preserva dados e rejeita valores inválidos', () => {
  const { ctx } = setup();
  const input = JSON.parse(fs.readFileSync('projetos.json','utf8'));
  for (const p of input) { const out = ctx.converterProjetoJson(p); assert.equal(out.titulo,p.titulo); assert.equal(out.id,p.id); assert.equal(out.arquivo,p.arquivo); assert.equal(out.descricao,p.descricao); assert.equal(out.origem,'json'); }
  for (const p of [null, {}, {titulo:'X',categoria:'academic'}, {titulo:'X',categoria:'__proto__'}]) assert.equal(ctx.converterProjetoJson(p), null);
});
test('duplicação por URL/repositório normalizada dá prioridade ao JSON', () => {
  const { ctx } = setup();
  const auto = ctx.converterRepositorioGitHub(repo());
  const manual = ctx.converterProjetoJson({ titulo:'Personalizado',categoria:'data-ai',linkRepositorio:'https://github.com/SergioCalazans/Projeto.git/' });
  for (const list of [[auto,manual],[manual,auto]]) { const unique = ctx.removerProjetosDuplicados(list); assert.equal(unique.length,1); assert.equal(unique[0].titulo,'Personalizado'); }
});
test('destaques precedem data; ordenação estável sem mutar a lista', () => {
  const { ctx } = setup();
  const input = [{titulo:'Z',destaque:false,atualizadoEm:'2026-12-01'}, {titulo:'B',destaque:true,atualizadoEm:'2020-01-01'}, {titulo:'A',destaque:true,atualizadoEm:'inválida'}];
  assert.deepEqual(plain(ctx.ordenarProjetos(input)).map(x=>x.titulo), ['B','A','Z']); assert.equal(input[0].titulo,'Z');
});
test('banner personalizado, fallback único e links opcionais seguros', () => {
  const { ctx } = setup();
  const p = ctx.converterProjetoJson({ titulo:'<img onerror=alert(1)>',categoria:'iot',arquivo:'./img/banners/esp32-wokwi.png',linkRepositorio:'javascript:alert(1)',tecnologias:['ESP32','mqtt','portfolio'] });
  const card = ctx.criarCardProjeto(p); const image = card.children[0];
  assert.equal(image.src,'./img/banners/esp32-wokwi.png'); image.dispatch('error'); assert.equal(image.src,'./img/banners/internet-das-coisas.jpeg'); assert.equal(image.listeners.error,undefined);
  assert.equal(card.children[1].children[0].textContent,p.titulo); assert.equal(card.children[1].children.filter(x=>x.tagName==='a').length,0);
  assert.equal(card.querySelector('.projeto-tecnologias').children.length,2);
  for (const prop of ['linkRepositorio','linkAplicacao']) { const out=ctx.criarCardProjeto({...p,[prop]:'https://example.com/'}); const link=out.children[1].children.find(x=>x.tagName==='a'); assert.equal(link.rel,'noopener noreferrer'); }
});
for (const count of [0,3,6,8]) test(`categoria com ${count} projetos: limite, âncoras e expansão`, () => {
  const { ctx, ids, links } = setup();
  const projects = Array.from({length:count},(_,i)=>ctx.converterRepositorioGitHub(repo({id:i,name:`Projeto ${i}`})));
  ctx.renderizarProjetos(projects); const section=ids['projetos-dados-ia']; const list=section.children[0];
  assert.equal(section.hidden,count===0); assert.equal(links[0].parent.hidden,count===0); assert.equal(ids['projetos-internet-das-coisas'].hidden,true);
  assert.equal(list.children.filter(x=>!x.hidden).length,Math.min(count,6));
  const button=section.querySelector('.ver-todos-projetos'); assert.equal(Boolean(button),count>6);
  if(button) { button.dispatch('click'); assert.equal(button.getAttribute('aria-expanded'),'true'); assert.equal(list.children.filter(x=>!x.hidden).length,count); button.dispatch('click'); assert.equal(list.children.filter(x=>!x.hidden).length,6); }
  ctx.renderizarProjetos(projects); assert.equal(section.children.length,count>6?2:1);
});
test('paginação da API até página incompleta', async () => {
  const urls=[]; const {ctx}=setup(async url=>{ urls.push(url); return {ok:true,json:async()=>urls.length===1?Array.from({length:100},()=>repo()):[repo()]}; });
  assert.equal((await ctx.buscarRepositoriosGitHub()).length,101); assert.equal(urls.length,2); assert.match(urls[1],/page=2$/);
});
for (const failed of ['nenhuma','github','json','ambas']) test(`carregamento integrado: falha ${failed}`, async()=>{
  const manual=JSON.parse(fs.readFileSync('projetos.json','utf8'));
  const {ctx,ids}=setup(async url=>{ const isJson=url==='./projetos.json'; if(failed==='ambas'||failed===(isJson?'json':'github')) throw new Error('simulada'); return {ok:true,json:async()=>isJson?manual:[repo()]}; });
  await ctx.carregarProjetos();
  assert.equal(ids['projetos-dados-ia'].children[0].children.length, ['github','ambas'].includes(failed)?0:1);
  assert.equal(ids['projetos-desenvolvimento-software'].children[0].children.length, ['json','ambas'].includes(failed)?0:2);
  assert.equal(ids['status-projetos'].hidden,failed==='nenhuma');
});
test('erros HTTP e resposta JSON inválida são rejeitados',async()=>{
  await assert.rejects(setup(async()=>({ok:false,status:403})).ctx.buscarRepositoriosGitHub(),/HTTP 403/);
  await assert.rejects(setup(async()=>({ok:true,json:async()=>({})})).ctx.buscarProjetosJson(),/lista/);
});
test('menu mobile abre, atualiza ARIA e fecha ao navegar',()=>{
  const {ctx,ids,menu}=setup(); ctx.toggleMenu({type:'click'}); assert.equal(ids['btn-mobile'].getAttribute('aria-expanded'),'true'); menu.dispatch('click'); assert.equal(ids['btn-mobile'].getAttribute('aria-expanded'),'false');
});
test('contato gera WhatsApp com texto codificado sem enviar mensagem',()=>{
  const {ctx,ids,opened}=setup(); ids.nome.value='Teste & João'; ids.mensagem.value='Olá? #teste'; let prevented=false; ctx.enviarMsg({preventDefault(){prevented=true;}}); assert.equal(prevented,true); const url=new URL(opened[0][0]); assert.equal(url.hostname,'wa.me'); assert.match(url.searchParams.get('text'),/Teste & João/); assert.match(url.searchParams.get('text'),/Olá\? #teste/);
});
test('HTML: IDs, âncoras e imagens locais existentes',()=>{
  const html=fs.readFileSync('index.html','utf8'); const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]); assert.equal(ids.length,new Set(ids).size);
  const withoutComments=html.replace(/<!--[\s\S]*?-->/g,'');
  for(const [,target] of withoutComments.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(target),target);
  for(const [,path] of html.matchAll(/src="(\.\/img\/[^"]+)"/g)) assert.ok(fs.existsSync(path),path);
  const env=setup(); for(const path of env.run('Object.values(imagensCategorias)')) assert.ok(fs.existsSync(path),path);
  assert.equal((html.match(/class="projetos categoria-projetos"/g)||[]).length,4);
});
test('inventário: Topics válidos, única categoria e sem pendências remotas',()=>{
  const audit=JSON.parse(fs.readFileSync('docs/auditoria-projetos.json','utf8'));
  for(const r of audit){ assert.ok(r.topics.length<=20); for(const t of r.topics) assert.match(t,/^[a-z0-9][a-z0-9-]{0,49}$/); if(r.selecionado) {assert.ok(r.topics.includes('portfolio')); assert.equal(r.topics.filter(t=>['data-ai','software-development','automation','iot'].includes(t)).length,1);} assert.ok(!r.statusRemoto.startsWith('pendente'),r.repositorio); }
});
