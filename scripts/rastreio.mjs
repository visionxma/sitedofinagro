// Rastreio de origem dos botões do site para o app (19/12/2026).
//
// Por quê: todo botão do site levava a https://app.finagro.app/ puro, então o cadastro feito pelo site gravava sempre a
// página inicial do APP como entrada e ninguém sabia de que página do site veio quem paga o anual. O app publicado já lê
// três campos do endereço (FINAGRO src/core/origemCadastro.js, `origemDaVisita`):
//   src      botão do site onde a pessoa clicou, "pagina:lugar" (até 60 caracteres)
//   entrada  a primeira página do site que ela viu (até 120)
//   canal    quem trouxe a pessoa AO SITE (até 40; o app grava como canal_site)
// Plano: ~/.jarvis/finagro/estrategia-anuais/plano-do-rastreio.md, passo 1 da "Ordem segura".
//
// Duas camadas:
//   1) `marcarLinks` (aqui, no gerador): todo <a href="https://app.finagro.app/..."> da página ganha src e entrada fixos
//      no HTML; funciona sem JavaScript. O link que já tem utm_source própria (Instagram, município) leva "pagina:lugar"
//      no utm_term em vez do src, para o painel de Aquisição continuar contando o canal de hoje (ver enderecoDoApp).
//      Os links da Google Play ganham o recado de instalação (referrer=utm_...).
//      Roda em cima do que já foi marcado (tira src/entrada/canal velhos e refaz), então gerar duas vezes dá o mesmo HTML.
//   2) `SCRIPT_CANAL` (no <head> de toda página): na hora do clique completa o link com o canal (lido do utm_source ou do
//      document.referrer, pela mesma régua de canalDoHost do app) e com a entrada do PRIMEIRO toque útil, guardado 90 dias
//      no localStorage deste site. Sem cookie, sem dado pessoal: da UTM da chegada passam só utm_source, utm_medium e
//      utm_campaign, e valor com "@" (e-mail posto numa UTM) é jogado fora. Quem recusou a medição (finagro-medicao =
//      recusado, antes da visita ou no meio dela) não tem canal enviado nem guardado, e a chave guardada é apagada; o
//      src e a entrada fixos do HTML continuam (dizem só em que botão do site a pessoa tocou).
// App Store: o link de campanha precisa do número do provedor (pt=), que não está escrito no plano nem no repositório;
// sem ele os links da App Store ficam como estão.

export const APP_HOST = 'app.finagro.app';
export const MAX = { src: 60, entrada: 120, canal: 40 };
const PLAY = 'https://play.google.com/store/apps/details?id=com.raykkony.fblogin';

/** Nome curto da página para o src: "/" vira "inicio", "/gado/ma/grajau" vira "gado/ma/grajau". */
export function paginaDe(caminho) {
  const c = String(caminho || '/').replace(/\.html$/, '').replace(/\/+$/, '');
  return c.replace(/^\//, '') || 'inicio';
}

/** Caminho da página como o visitante vê no endereço ("/" ou "/calculadora-gmd"). */
export function entradaDe(caminho) {
  const c = String(caminho || '/').replace(/\.html$/, '').replace(/\/+$/, '');
  return (c || '/').slice(0, MAX.entrada);
}

/** "pagina:lugar" cortado em 60: corta a página, nunca o lugar (o lugar é o que diferencia os botões da mesma página). */
export function srcDe(pagina, lugar) {
  const l = String(lugar).slice(0, 30);
  const p = String(pagina).slice(0, MAX.src - l.length - 1);
  return `${p}:${l}`;
}

// Bloco gerado -> nome do lugar. Os blocos vêm do gerar.mjs (<!--gerado:X--> … <!--/gerado:X-->).
const NOME_DO_BLOCO = { faq: 'perguntas', 'cap-planos': 'planos', 'pergunte-ia': 'ia' };
// Ids e caixas que já têm nome melhor para quem lê o painel.
const APELIDO = { 'topo-painel': 'menu', 'duvidas-lista': 'perguntas' };
const CAIXAS = [['cta-artigo', 'cta-fim'], ['artigo__convite', 'convite-lateral'], ['artigo__acoes', 'acoes-topo']];
const limparLugar = (s) => {
  const l = String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/-titulo$/, '');
  return APELIDO[l] || l.slice(0, 26).replace(/-+$/, '') || 'corpo';
};

/** Lugar de um link: o bloco gerado onde ele está (e o id mais perto dentro do bloco), ou o id mais perto antes dele. */
function lugarNaPagina(html, i, tag) {
  const dado = /\bdata-lugar="([^"]+)"/.exec(tag);
  if (dado) return limparLugar(dado[1]);
  // Caixa de chamada dos guias (cta do fim, convite da lateral, ações do topo): o nome vem da caixa, não da seção.
  const perto = html.slice(Math.max(0, i - 900), i);
  for (const [classe, nome] of CAIXAS) {
    const k = perto.lastIndexOf(`class="${classe}`);
    if (k >= 0 && !/<\/(div|aside|section)>/.test(perto.slice(k))) return nome;
  }
  let bloco = null, inicioBloco = 0;
  for (const m of html.slice(0, i).matchAll(/<!--gerado:([\w-]+)-->/g)) {
    const fecha = html.indexOf(`<!--/gerado:${m[1]}-->`, m.index);
    if (fecha > i) { bloco = m[1]; inicioBloco = m.index; }
  }
  const ids = [...html.slice(inicioBloco, i).matchAll(/\sid="([\w-]+)"/g)].map((m) => m[1]).filter((x) => !/^i-/.test(x));
  if (bloco && ids.length) return limparLugar(ids[ids.length - 1]);
  if (bloco) return limparLugar(NOME_DO_BLOCO[bloco] || bloco);
  return limparLugar(ids.length ? ids[ids.length - 1] : 'corpo');
}

// Só ':' e '/' ficam crus (são válidos na busca do endereço e deixam o src legível no painel).
const cod = (s) => encodeURIComponent(s).replace(/%3A/gi, ':').replace(/%2F/gi, '/');

/**
 * Endereço do app com src e entrada, mantendo o que o link já tinha.
 * Link que já tem utm_source própria (página do Instagram, páginas de município) NÃO leva src: o app publicado decide
 * `if (src) canal = 'site-finagro'` antes de olhar a UTM (origemCadastro.js), e o painel de Aquisição agrupa por canal;
 * com src, a linha "Instagram" e a de busca orgânica ("seo") do painel passariam a contar "Site FINAGRO". Esses links
 * levam a página e o lugar no utm_term ("pagina:lugar"), que o app guarda e que nem o painel nem o aviso do grupo leem,
 * e a entrada, que o painel só lê quando o canal é site-finagro. Assim o canal, a campanha (utm_campaign + utm_content)
 * e a página de entrada que o painel mostra ficam iguais aos de hoje.
 */
export function enderecoDoApp(href, src, entrada) {
  const [semHash, hash = ''] = href.split('#');
  const [base, busca = ''] = semHash.split('?');
  const utmPropria = busca.split('&').some((p) => /^utm_source=./.test(p));
  const resto = busca.split('&').filter((p) => p && !/^(src|entrada|canal)=/.test(p) && !(utmPropria && /^utm_term=/.test(p)));
  resto.push(utmPropria ? `utm_term=${cod(src)}` : `src=${cod(src)}`, `entrada=${cod(entrada)}`);
  return `${base}?${resto.join('&')}${hash ? `#${hash}` : ''}`;
}

/**
 * Link da Google Play com o recado de instalação (Install Referrer). Hoje só o Play Console aproveita esse recado, em
 * números somados por campanha; o app publicado ainda não lê o Install Referrer (não há leitura dele em origin/no-ar).
 */
export function enderecoDaPlay(pagina, lugar, canal = 'site-finagro') {
  const recado = `utm_source=${canal}&utm_campaign=${pagina}&utm_content=${lugar}`;
  return `${PLAY}&referrer=${encodeURIComponent(recado)}`;
}

/**
 * Marca todos os links da página para o app (e para a Google Play). Devolve { html, links }, com links =
 * [{ lugar, src, href }] na ordem da página; o mesmo lugar repetido ganha -2, -3… para o src ser único na página.
 */
export function marcarLinks(html, caminho) {
  const pagina = paginaDe(caminho), entrada = entradaDe(caminho);
  const vistos = new Map(), links = [];
  const unico = (lugar) => { const n = (vistos.get(lugar) || 0) + 1; vistos.set(lugar, n); return n === 1 ? lugar : `${lugar}-${n}`; };
  const RE = /<a\b[^>]*?\shref="(https:\/\/(?:app\.finagro\.app|play\.google\.com\/store\/apps\/details\?id=com\.raykkony\.fblogin)[^"]*)"[^>]*>/g;
  const saida = html.replace(RE, (tag, href, i) => {
    const lugar = unico(lugarNaPagina(html, i, tag));
    const play = href.startsWith('https://play.google.com/');
    const src = srcDe(pagina, lugar);
    const novo = play ? enderecoDaPlay(pagina, lugar) : enderecoDoApp(href, src, entrada);
    links.push({ lugar, src, href: novo, loja: play ? 'play' : 'app' });
    return tag.replace(`href="${href}"`, `href="${novo}"`);
  });
  return { html: saida, links };
}

// ---------- o script do canal (vai inteiro no <head> de toda página) ----------
// Mesma régua de canalDoHost do app (FINAGRO src/core/origemCadastro.js, 17/10/2026); o teste confere as duas lado a lado.
// Escrito em ES5 e numa função só, para o teste rodar exatamente este texto com um window de mentira.
export function canalNoNavegador(w) {
  var K = 'finagro_site_origem', DIAS = 90, d = w.document, ls = null;
  try { ls = w.localStorage; } catch (e) {}
  function canalDoHost(host) {
    var h = String(host || '').toLowerCase().replace(/^\s+|\s+$/g, '').replace(/^www\./, '');
    if (!h) return 'direto';
    if (h === 'finagro.app') return 'site-finagro';
    if (/\.finagro\.app$/.test(h) || /finagro-swart\.vercel\.app$/.test(h) || h === 'localhost') return 'interno';
    if (/gemini\.google\.com$/.test(h)) return 'gemini';
    if (/(^|\.)google\./.test(h) || h === 'google') return 'google';
    if (/(^|\.)bing\.com$/.test(h) || h === 'bing') return 'bing';
    if (/duckduckgo\.com$/.test(h)) return 'duckduckgo';
    if (/(^|\.)yahoo\./.test(h)) return 'yahoo';
    if (/chatgpt\.com$|openai\.com$/.test(h) || h === 'chatgpt') return 'chatgpt';
    if (/perplexity\.ai$/.test(h)) return 'perplexity';
    if (/copilot\.microsoft\.com$/.test(h)) return 'copilot';
    if (/claude\.ai$/.test(h)) return 'claude';
    if (/instagram\.com$/.test(h) || h === 'instagram' || h === 'ig') return 'instagram';
    if (/facebook\.com$|fb\.me$/.test(h) || h === 'facebook') return 'facebook';
    if (/whatsapp\.com$|wa\.me$/.test(h) || h === 'whatsapp') return 'whatsapp';
    if (/youtube\.com$|youtu\.be$/.test(h) || h === 'youtube') return 'youtube';
    if (/tiktok\.com$/.test(h) || h === 'tiktok') return 'tiktok';
    if (/linkedin\.com$|lnkd\.in$/.test(h)) return 'linkedin';
    if (/(^|\.)t\.me$|telegram\.org$/.test(h)) return 'telegram';
    if (/(^|\.)x\.com$|twitter\.com$|(^|\.)t\.co$/.test(h)) return 'x';
    if (/visionxma\.com$/.test(h)) return 'visionx';
    return h.slice(0, 60);
  }
  // Recusa da medição (assets/medir.js grava 'recusado'): lida de novo a cada clique, porque pode vir no meio da visita.
  function recusou() {
    var r = false;
    try { r = !!ls && ls.getItem('finagro-medicao') === 'recusado'; } catch (e) {}
    if (r) { try { ls.removeItem(K); } catch (e) {} }
    return r;
  }
  if (recusou()) return { vale: null, completar: function () {} };
  var q = new w.URLSearchParams(w.location.search || ''), utm = null;
  function daUtm(k) {
    var v = q.get(k);
    return v && v.indexOf('@') < 0 ? String(v).replace(/[\u0000-\u001f<>"'`]/g, '').slice(0, 80) : '';
  }
  ['utm_source', 'utm_medium', 'utm_campaign'].forEach(function (k) {
    var v = daUtm(k);
    if (v) { utm = utm || {}; utm[k] = v; }
  });
  var refHost = '';
  try { refHost = d.referrer ? new w.URL(d.referrer).hostname : ''; } catch (e) {}
  var canal = daUtm('utm_source') ? canalDoHost(daUtm('utm_source')) : canalDoHost(refHost);
  // Vindo de outra página do próprio site (ou do app), a visita não diz quem trouxe: vale o primeiro toque guardado.
  if (canal === 'site-finagro' || canal === 'interno') canal = null;
  var visita = canal ? { canal: canal.slice(0, 40), entrada: String(w.location.pathname || '/').slice(0, 120), utm: utm, t: Date.now() } : null;
  var guardada = null;
  try {
    var g = JSON.parse(ls.getItem(K) || 'null');
    if (g && g.canal && Date.now() - g.t >= 0 && Date.now() - g.t < DIAS * 864e5) guardada = g;
  } catch (e) {}
  var vale = guardada;
  // Primeiro toque ÚTIL vence (mesma regra de deveSubstituir do app): "direto" cede lugar; o contrário nunca.
  if (visita && (!guardada || (guardada.canal === 'direto' && visita.canal !== 'direto'))) {
    vale = visita;
    try { ls.setItem(K, JSON.stringify(visita)); } catch (e) {}
  }
  function completar(a) {
    if (!vale || recusou()) return;
    var u;
    try { u = new w.URL(a.href); } catch (e) { return; }
    if (u.hostname === 'app.finagro.app') {
      u.searchParams.set('canal', vale.canal);
      if (vale.entrada) u.searchParams.set('entrada', vale.entrada);
      // UTM que veio no endereço passa (source, medium e campaign, sem "@") só quando o link não tem UTM própria
      // (município, Instagram). O filtro vale também para o que um script mais velho tenha guardado.
      if (vale.utm && !u.searchParams.has('utm_source')) for (var k in vale.utm) if (/^utm_(source|medium|campaign)$/.test(k) && String(vale.utm[k]).indexOf('@') < 0) u.searchParams.set(k, vale.utm[k]);
    } else if (u.hostname === 'play.google.com' && u.searchParams.get('referrer')) {
      var r = new w.URLSearchParams(u.searchParams.get('referrer'));
      r.set('utm_source', vale.canal);
      u.searchParams.set('referrer', r.toString());
    } else return;
    a.href = u.toString();
  }
  function noClique(e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href*="app.finagro.app"],a[href*="play.google.com"]') : null;
    if (a) completar(a);
  }
  ['click', 'auxclick', 'contextmenu'].forEach(function (ev) { d.addEventListener(ev, noClique, true); });
  return { vale: vale, completar: completar };
}

// Vai na página sem os comentários e sem o recuo (cada linha inteira continua numa linha: nada de juntar código).
const enxuto = canalNoNavegador.toString().split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('//')).join('\n');
export const SCRIPT_CANAL = `<script>try{(${enxuto})(window)}catch(e){}</script>`;
