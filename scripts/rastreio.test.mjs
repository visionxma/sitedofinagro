// Teste do rastreio de origem (scripts/rastreio.mjs). Sem rede: lê os HTML já gerados e a função de leitura do app
// PUBLICADO (FINAGRO origin/no-ar:src/core/origemCadastro.js, tirada do git da pasta vizinha).
//   node scripts/rastreio.test.mjs        (rode depois de node scripts/gerar.mjs)
// Falha se sobrar link puro para o app, se um src se repetir na página ou se o app ler o endereço diferente do plano.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { paginaDe, entradaDe, MAX, canalNoNavegador, SCRIPT_CANAL, marcarLinks } from './rastreio.mjs';

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const APP_REPO = process.env.FINAGRO_REPO || path.resolve(RAIZ, '../../FINAGRO');
let ok = 0, falhas = 0;
const conferir = (cond, nome) => { if (cond) ok++; else { falhas++; console.log('FAIL', nome); } };

// ---------- 1) gerador: todas as páginas marcadas, src único por página e lugar ----------
function htmls(dir, fora = new Set(['node_modules', '.git', '.cache-fontes'])) {
  const lista = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (fora.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) lista.push(...htmls(p, fora));
    else if (e.name.endsWith('.html')) lista.push(p);
  }
  return lista;
}
const caminhoDoArquivo = (rel) => (rel === 'index.html' ? '/' : '/' + rel.replace(/\.html$/, ''));
const RE_APP = /<a\b[^>]*?\shref="(https:\/\/app\.finagro\.app[^"]*)"/g;
const RE_PLAY = /<a\b[^>]*?\shref="(https:\/\/play\.google\.com\/store\/apps\/details\?id=com\.raykkony\.fblogin[^"]*)"/g;
const todos = [];
let paginasComLink = 0, puros = 0;
for (const arq of htmls(RAIZ)) {
  const rel = path.relative(RAIZ, arq);
  if (rel.startsWith('moldes/')) continue; // molde guardado, não é página do site
  const html = fs.readFileSync(arq, 'utf8');
  const caminho = caminhoDoArquivo(rel);
  const srcs = new Set();
  let achou = false;
  for (const m of html.matchAll(RE_APP)) {
    achou = true;
    const u = new URL(m[1].replace(/&amp;/g, '&'));
    const utm = u.searchParams.get('utm_source');
    // Link com utm_source própria (página do Instagram, municípios): o app decide `if (src) canal = 'site-finagro'`, então
    // ele NÃO leva src (o painel de Aquisição continuaria contando instagram/seo); página e lugar vão no utm_term.
    if (utm) conferir(!u.searchParams.has('src'), `${rel}: link com utm própria não leva src (${m[1]})`);
    const src = utm ? u.searchParams.get('utm_term') : u.searchParams.get('src'), entrada = u.searchParams.get('entrada');
    if (!src || !entrada) { puros++; console.log('FAIL link puro:', rel, m[1]); continue; }
    conferir(src.startsWith(paginaDe(caminho).slice(0, 20)) && src.split(':').length === 2, `${rel}: src da própria página (${src})`);
    conferir(src.length <= MAX.src && entrada.length <= MAX.entrada, `${rel}: cortes (${src})`);
    conferir(entrada === entradaDe(caminho), `${rel}: entrada = caminho (${entrada})`);
    conferir(!srcs.has(src), `${rel}: src repetido na página (${src})`);
    srcs.add(src);
    todos.push({ rel, caminho, href: u.toString(), src, entrada, utm });
  }
  for (const m of html.matchAll(RE_PLAY)) {
    achou = true;
    const r = new URLSearchParams(new URL(m[1].replace(/&amp;/g, '&')).searchParams.get('referrer') || '');
    conferir(r.get('utm_source') && r.get('utm_campaign') === paginaDe(caminho) && r.get('utm_content'), `${rel}: Google Play com recado de instalação (${m[1]})`);
  }
  if (achou) {
    paginasComLink++;
    conferir(html.includes('finagro_site_origem'), `${rel}: script do canal no <head>`);
  }
}
conferir(puros === 0, `nenhum link puro para o app (sobraram ${puros})`);
conferir(paginasComLink > 300 && todos.length > 1100, `cobertura: ${paginasComLink} páginas, ${todos.length} links`);
// gerar de novo em cima do marcado dá o mesmo HTML (o gerador roda a cada mudança de texto)
{
  const amostra = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8');
  conferir(marcarLinks(amostra, '/').html === amostra, 'marcar de novo não muda o HTML (idempotente)');
}

// ---------- 2) a função de leitura do app publicado lê os endereços como o plano espera ----------
let app = null;
try {
  const fonte = execFileSync('git', ['-C', APP_REPO, 'show', 'origin/no-ar:src/core/origemCadastro.js'], { encoding: 'utf8' });
  const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'rastreio-')), 'origemCadastro.mjs');
  fs.writeFileSync(tmp, fonte);
  app = await import(tmp);
  fs.rmSync(path.dirname(tmp), { recursive: true, force: true });
} catch (e) {
  console.log('PULADO: sem o repositório do app em', APP_REPO, '(defina FINAGRO_REPO)');
}
if (app) {
  const agora = new Date('2026-12-19T12:00:00Z');
  for (const l of todos) {
    const o = app.origemDaVisita(new URL(l.href).search, 'https://finagro.app/', '/', agora);
    if (l.utm) {
      conferir(o.canal === app.canalDoHost(l.utm) && !o.src && o.utm_term === l.src && o.entrada === l.entrada && o.landing === '/', `app lê ${l.href} -> ${JSON.stringify(o)}`);
      conferir(o.utm_source === l.utm, `app mantém a utm do link ${l.href}`);
    } else {
      conferir(o.canal === 'site-finagro' && o.src === l.src && o.entrada === l.entrada && o.landing === '/', `app lê ${l.href} -> ${JSON.stringify(o)}`);
    }
  }

  // O painel de Aquisição de hoje (FINAGRO origin/no-ar web-deploy/api/_lib/admin/rotas/aquisicao.js) agrupa por
  // `o.canal` e monta a campanha com `canal · utm_campaign (utm_content)`. Página por página, o que cada link grava
  // nesses três campos tem que ser IGUAL ao da main publicada (mesmo referrer de quem clica dentro de finagro.app).
  const leituraDoPainel = (href) => {
    const o = app.origemDaVisita(new URL(href).search, 'https://finagro.app/', '/', agora);
    return `${o.canal} | ${o.utm_campaign || ''} | ${o.utm_content || ''}`;
  };
  const porPagina = new Map();
  for (const l of todos) { if (!porPagina.has(l.rel)) porPagina.set(l.rel, []); porPagina.get(l.rel).push(l.href); }
  let comparadas = 0;
  const totalMain = new Map(), totalRamo = new Map();
  const somar = (m, k) => m.set(k, (m.get(k) || 0) + 1);
  for (const [rel, hrefs] of porPagina) {
    let velho;
    try { velho = execFileSync('git', ['-C', RAIZ, 'show', `origin/main:${rel}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { continue; } // página nova
    const naMain = [...velho.matchAll(RE_APP)].map((m) => leituraDoPainel(m[1].replace(/&amp;/g, '&'))).sort();
    const noRamo = hrefs.map(leituraDoPainel).sort();
    naMain.forEach((k) => somar(totalMain, k)); noRamo.forEach((k) => somar(totalRamo, k));
    comparadas++;
    conferir(JSON.stringify(naMain) === JSON.stringify(noRamo), `${rel}: painel lê os links como na main (main ${JSON.stringify(naMain)} × ramo ${JSON.stringify(noRamo)})`);
  }
  conferir(comparadas > 300, `páginas comparadas com a main: ${comparadas}`);
  const canaisDe = (m) => JSON.stringify([...m].filter(([k]) => !k.startsWith('site-finagro')).sort());
  console.log('leitura do painel fora de site-finagro, main:', canaisDe(totalMain));
  console.log('leitura do painel fora de site-finagro, ramo:', canaisDe(totalRamo));
  // cada tipo de link, nomeado: botão comum, página do Instagram, página de município
  const tipo = (rel, re) => todos.find((l) => l.rel === rel && re.test(l.src));
  for (const [rel, re, canal] of [['calculadora-gmd.html', /:cta-fim$/, 'site-finagro'], ['instagram.html', /:ig$/, 'instagram'], ['instagram.html', /:chamada$/, 'instagram'], ['gado/ma/grajau.html', /:cta-fim$/, 'seo'], ['gado/ma/grajau.html', /:convite-lateral$/, 'seo']]) {
    const l = tipo(rel, re);
    conferir(l && leituraDoPainel(l.href).startsWith(`${canal} |`), `${rel} ${re}: canal ${canal} como na main (${l && l.href})`);
  }
  // O endereço completo no clique (canal de quem trouxe ao site) vira canal_site no app.
  const g = todos.find((l) => l.rel === 'calculadora-gmd.html' && /:cta-fim$/.test(l.src));
  const comCanal = new URL(g.href); comCanal.searchParams.set('canal', 'google');
  const o2 = app.origemDaVisita(comCanal.search, 'https://finagro.app/', '/', agora);
  conferir(o2.canal === 'site-finagro' && o2.canal_site === 'google' && o2.src === 'calculadora-gmd:cta-fim' && o2.entrada === '/calculadora-gmd', `app lê o clique completo: ${JSON.stringify(o2)}`);

  // Quem já tem conta: parâmetro a mais não muda nada para ele.
  // (a) a origem guardada no aparelho (primeiro toque útil) não é trocada pela visita nova;
  const guardada = { canal: 'google', primeiro_acesso: new Date(agora - 10 * 864e5).toISOString() };
  conferir(app.deveSubstituir(guardada, o2, agora) === false, 'origem já guardada continua (primeiro toque vence)');
  conferir(app.deveSubstituir({ canal: 'direto', primeiro_acesso: guardada.primeiro_acesso }, o2, agora) === true, '"direto" cede lugar ao botão do site (como o plano manda)');
  // (b) nenhum dos nossos parâmetros é lido por outra parte do app (modo, tour, demo, aviso, cobrança…).
  let lidos = [];
  try {
    const busca = execFileSync('git', ['-C', APP_REPO, 'grep', '-hoE', "[?&][a-z_]+=|(searchParams|q|params)\\.(get|has)\\('[a-z_]+'\\)", 'origin/no-ar', '--', 'src', 'App.js'], { encoding: 'utf8' });
    lidos = [...new Set([...busca.matchAll(/[?&]([a-z_]+)=|\('([a-z_]+)'\)/g)].map((m) => m[1] || m[2]))];
  } catch (e) {}
  const nossos = ['src', 'entrada', 'canal'];
  const fora = lidos.filter((n) => nossos.includes(n));
  conferir(lidos.length > 5, `parâmetros que o app lê achados no código (${lidos.length})`);
  // origemCadastro.js é quem DEVE ler os três; fora dele, ninguém (procura quem LÊ: get('src') ou a regex [?&]src=,
  // não texto solto como o link da Hotmart com &src= na descrição de um vídeo).
  let foraDaOrigem = '';
  try { foraDaOrigem = execFileSync('git', ['-C', APP_REPO, 'grep', '-lE', "\\[\\?&\\](src|entrada|canal)=|(get|has)\\('(src|entrada|canal)'\\)", 'origin/no-ar', '--', 'src', 'App.js'], { encoding: 'utf8' }); } catch (e) { foraDaOrigem = ''; }
  const arquivos = foraDaOrigem.split('\n').filter(Boolean).filter((f) => !/origemCadastro(\.test)?\.js$/.test(f) && !/\.test\.js$/.test(f));
  conferir(arquivos.length === 0, `só origemCadastro.js lê src/entrada/canal (achados: ${arquivos.join(', ') || 'nenhum'}; nomes na busca: ${fora.join(',')})`);

  // ---------- 3) o script do canal: mesma régua do app e primeiro toque ----------
  const loja = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), m }; };
  const janela = ({ busca = '', ref = '', caminho = '/calculadora-gmd', ls = loja() } = {}) => ({
    document: { referrer: ref, addEventListener() {} }, location: { search: busca, pathname: caminho }, localStorage: ls, URL, URLSearchParams,
  });
  const hosts = ['www.google.com.br', 'google.com', 'bing.com', 'duckduckgo.com', 'chatgpt.com', 'perplexity.ai', 'gemini.google.com', 'l.instagram.com', 'm.facebook.com', 'web.whatsapp.com', 'youtube.com', 't.co', 'visionxma.com', 'exemplo.com.br', ''];
  for (const h of hosts) {
    const r = canalNoNavegador(janela({ ref: h ? `https://${h}/algo` : '' }));
    conferir(r.vale && r.vale.canal === app.canalDoHost(h).slice(0, 40), `régua igual à do app para "${h}": ${r.vale && r.vale.canal}`);
  }
  for (const s of ['instagram', 'google', 'whatsapp', 'ig']) {
    const r = canalNoNavegador(janela({ busca: `?utm_source=${s}&utm_campaign=perfil`, ref: 'https://l.instagram.com/' }));
    conferir(r.vale.canal === app.canalDoHost(s), `utm_source=${s} manda no canal (${r.vale.canal})`);
  }
  // navegação interna sem nada guardado: não inventa canal
  conferir(canalNoNavegador(janela({ ref: 'https://finagro.app/guias' })).vale === null, 'vindo de outra página do site, sem guardado: sem canal');
  // primeiro toque: chegou pelo Google na calculadora, foi a /guias e clicou lá
  const ls = loja();
  canalNoNavegador(janela({ ref: 'https://www.google.com/', caminho: '/calculadora-gmd', ls }));
  const depois = canalNoNavegador(janela({ ref: 'https://finagro.app/calculadora-gmd', caminho: '/guias', ls }));
  conferir(depois.vale.canal === 'google' && depois.vale.entrada === '/calculadora-gmd', `primeiro toque guardado vale nas páginas seguintes: ${JSON.stringify(depois.vale)}`);
  const a = { href: todos.find((l) => l.rel === 'guias.html' && /:cta-fim$/.test(l.src)).href };
  depois.completar(a);
  const o3 = app.origemDaVisita(new URL(a.href).search, 'https://finagro.app/', '/', agora);
  conferir(o3.src === 'guias:cta-fim' && o3.canal_site === 'google' && o3.entrada === '/calculadora-gmd', `clique completado lido pelo app: ${a.href} -> ${JSON.stringify(o3)}`);
  // "direto" cede ao 1º toque útil; útil não cede
  const ls2 = loja();
  canalNoNavegador(janela({ caminho: '/', ls: ls2 }));
  conferir(canalNoNavegador(janela({ ref: 'https://bing.com/', caminho: '/itr', ls: ls2 })).vale.canal === 'bing', '"direto" guardado cede ao Bing');
  conferir(canalNoNavegador(janela({ ref: 'https://chatgpt.com/', caminho: '/gta', ls: ls2 })).vale.canal === 'bing', 'Bing guardado não cede ao ChatGPT');
  // UTM da chegada passa (só source, medium e campaign) quando o link não tem utm própria; link com utm própria fica com a dele
  const ls3 = loja();
  const r4 = canalNoNavegador(janela({ busca: '?utm_source=instagram&utm_medium=bio&utm_campaign=perfil&utm_content=story&utm_term=boi', caminho: '/', ls: ls3 }));
  const b = { href: todos.find((l) => l.rel === 'index.html' && /:heroi$/.test(l.src)).href };
  r4.completar(b);
  const ub = new URL(b.href);
  conferir(ub.searchParams.get('utm_source') === 'instagram' && ub.searchParams.get('utm_campaign') === 'perfil' && ub.searchParams.get('canal') === 'instagram', `utm da chegada passa: ${b.href}`);
  conferir(!ub.searchParams.has('utm_content') && !ub.searchParams.has('utm_term') && !/utm_(content|term)/.test(ls3.m.get('finagro_site_origem')), `utm_content e utm_term da chegada não passam nem ficam guardados: ${b.href}`);
  const c = { href: todos.find((l) => l.rel === 'gado/ma/grajau.html' && /:cta-fim$/.test(l.src)).href };
  r4.completar(c);
  const uc = new URL(c.href);
  conferir(uc.searchParams.get('utm_source') === 'seo' && uc.searchParams.get('utm_content') === 'ma-grajau' && uc.searchParams.get('canal') === 'instagram', `utm própria do link fica: ${c.href}`);
  conferir(app.origemDaVisita(uc.search, 'https://finagro.app/', '/', agora).canal === 'seo', `clique completado no link de município continua canal seo: ${c.href}`);
  // valor com @ (e-mail posto numa UTM por ferramenta de disparo) não passa, nem vira canal
  const ls3b = loja();
  const r4b = canalNoNavegador(janela({ busca: '?utm_source=fulano%40x.com&utm_medium=email&utm_campaign=ze%40roca.com', ref: 'https://www.google.com/', caminho: '/', ls: ls3b }));
  const b2 = { href: todos.find((l) => l.rel === 'index.html' && /:heroi$/.test(l.src)).href };
  r4b.completar(b2);
  conferir(!/%40|@/.test(b2.href) && !/@/.test(ls3b.m.get('finagro_site_origem') || '') && r4b.vale.canal === 'google', `valor com @ descartado (canal pelo referrer): ${b2.href}`);

  // recusa da medição: nada enviado e nada guardado (e a chave velha some)
  const ls4 = loja(); ls4.setItem('finagro-medicao', 'recusado'); ls4.setItem('finagro_site_origem', JSON.stringify({ canal: 'bing', entrada: '/itr', t: Date.now() }));
  const r5 = canalNoNavegador(janela({ ref: 'https://www.google.com/', ls: ls4 }));
  const d5 = { href: todos.find((l) => l.rel === 'calculadora-gmd.html' && /:cta-fim$/.test(l.src)).href };
  const antes5 = d5.href; r5.completar(d5);
  conferir(r5.vale === null && !ls4.m.has('finagro_site_origem') && d5.href === antes5, `quem recusou a medição: sem canal no link e sem nada guardado (${d5.href})`);

  // ---------- 4) o TEXTO que vai na página, tirado de um HTML gerado, roda sozinho (sem módulo) ----------
  conferir(SCRIPT_CANAL.length < 6000 && /^<script>try\{\(function canalNoNavegador/.test(SCRIPT_CANAL), `script embutido (${SCRIPT_CANAL.length} caracteres)`);
  const pagina = fs.readFileSync(path.join(RAIZ, 'calculadora-gmd.html'), 'utf8');
  const texto = [...pagina.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).find((t) => t.includes('finagro_site_origem'));
  conferir(texto && `<script>${texto}</script>` === SCRIPT_CANAL, 'o texto da página é o mesmo SCRIPT_CANAL do gerador');
  const rodarTexto = ({ ls, ref = 'https://www.google.com/', busca = '' }) => {
    const ouvintes = [];
    const w = { document: { referrer: ref, addEventListener: (ev, fn) => ouvintes.push([ev, fn]) }, location: { search: busca, pathname: '/calculadora-gmd' }, localStorage: ls, URL, URLSearchParams };
    new Function('window', texto)(w);
    // clique num botão da página: o ouvinte do script completa o href do <a> antes de o navegador seguir
    const clicar = (href) => {
      const a = { href, closest: () => a };
      for (const [ev, fn] of ouvintes) if (ev === 'click') fn({ target: a });
      return a.href;
    };
    return { ouvintes, clicar };
  };
  const botao = todos.find((l) => l.rel === 'calculadora-gmd.html' && /:cta-fim$/.test(l.src)).href;
  {
    // aceitou (ou nunca escolheu): canal no link e primeiro toque guardado
    const lsA = loja();
    const p = rodarTexto({ ls: lsA });
    const h = p.clicar(botao);
    conferir(p.ouvintes.length === 3 && new URL(h).searchParams.get('canal') === 'google' && JSON.parse(lsA.m.get('finagro_site_origem')).canal === 'google', `texto da página, aceitou: ${h}`);
    const lsA2 = loja(); lsA2.setItem('finagro-medicao', 'aceito');
    const h2 = rodarTexto({ ls: lsA2 }).clicar(botao);
    conferir(new URL(h2).searchParams.get('canal') === 'google' && lsA2.m.has('finagro_site_origem'), `texto da página, aceitou explícito: ${h2}`);
  }
  {
    // recusou antes: nada enviado, nada guardado, chave velha apagada
    const lsR = loja(); lsR.setItem('finagro-medicao', 'recusado'); lsR.setItem('finagro_site_origem', JSON.stringify({ canal: 'bing', entrada: '/itr', t: Date.now() }));
    const h = rodarTexto({ ls: lsR }).clicar(botao);
    conferir(h === botao && !lsR.m.has('finagro_site_origem'), `texto da página, recusou antes: ${h}`);
  }
  {
    // recusou no meio da visita (link "Recusar a medição" do rodapé, depois de o script rodar): o clique seguinte já não leva canal
    const lsM = loja();
    const p = rodarTexto({ ls: lsM });
    conferir(lsM.m.has('finagro_site_origem'), 'texto da página, recusou no meio: guardado antes da recusa');
    lsM.setItem('finagro-medicao', 'recusado');
    const h = p.clicar(botao);
    conferir(h === botao && !lsM.m.has('finagro_site_origem'), `texto da página, recusou no meio: ${h}`);
    const play = todos.length && 'https://play.google.com/store/apps/details?id=com.raykkony.fblogin&referrer=utm_source%3Dsite-finagro%26utm_campaign%3Dcalculadora-gmd%26utm_content%3Dcta-fim';
    conferir(p.clicar(play) === play, 'texto da página, recusou no meio: recado da Google Play sem o canal de quem trouxe');
  }
}

console.log(`Total: ${ok} OK, ${falhas} FAIL`);
process.exit(falhas ? 1 : 0);
