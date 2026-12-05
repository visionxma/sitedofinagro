#!/usr/bin/env node
// Prova do molde xe-conversor (02/11/2026), no método do wise-conversor.
//
// 1. Monta o molde no modo ORIGEM (textos e mídia da xe, origem.mjs; CSS base + ponte + fontes da xe) e
//    fotografa em 1440 e 390; recorta da captura renderizada (captura/ref-<L>.png) as mesmas seções — da 0 à 7 e
//    da 9 à 10, emendadas: a 8 é o espaço de anúncio do Google (vazio na captura) e o cabeçalho e o rodapé da xe
//    não entram, os do site são do chassi — e compara com `comparar-com-referencia.mjs --json`, inteiro e por seção.
//    A geometria das seções na referência (GEO_REF) foi medida nas faixas de cor de ref-<L>.png: a página da xe
//    só monta o <main> com o JavaScript dela, e o secoes-<L>.json da captura tem o <main> como um bloco só.
// 2. Com --url <base>, fotografa a rota VESTIDA (clone-<L>.png) no servidor dado.
// 3. Grava prova.json {referencia, molde, quando, larguras, secoes, omitidas, passou} e ref-<L>.png na pasta.
//
// uso: node moldes/xe-conversor/provar.mjs [--url http://127.0.0.1:4795] [--limiar 0.12] [--larguras 1440,390]
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opc = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const URL_BASE = opc('--url', null)?.replace(/\/$/, '');
const LIMIAR = opc('--limiar', '0.12');
const LARGURAS = opc('--larguras', '1440,390').split(',').map(Number);
const ROTA = '/alqueire-em-hectare';
const FFMPEG = path.join(os.homedir(), '.local/bin/ffmpeg');
const COMPARAR = path.join(os.homedir(), '.jarvis/design-engine/ferramentas/comparar-com-referencia.mjs');
const CAP = path.join(AQUI, 'captura');
const GEO_REF = {
  1440: [[0, 227, 502], [1, 729, 399], [2, 1128, 807], [3, 1935, 784], [4, 2719, 2123], [5, 4842, 814], [6, 5656, 783], [7, 6439, 784], [9, 7313, 644], [10, 7957, 444]],
  // 390, seção 9: a geometria dava 8296, mas na foto o anúncio vazio (fatia 8) fechou em 60 px, não 90: o preto da
  // seção 7 acaba em 8206 e o rótulo "Connecting the world" está em 8305 — a seção começa em 8266 (medido no pixel).
  390: [[0, 170, 665], [1, 835, 281], [2, 1116, 822], [3, 1938, 785], [4, 2723, 2523], [5, 5246, 1196], [6, 6442, 897], [7, 7339, 867], [9, 8266, 1160], [10, 9426, 409]],
};
const PROVA = path.join(AQUI, 'prova');
fs.mkdirSync(path.join(PROVA, 'secoes'), { recursive: true });

const { desenho, meta } = await import(pathToFileURL(path.join(AQUI, 'molde.mjs')).href);
const { origem } = await import(pathToFileURL(path.join(AQUI, 'origem.mjs')).href);
const arqOrigem = path.join(PROVA, 'origem.html');
fs.writeFileSync(arqOrigem, `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="../base.css"><link rel="stylesheet" href="../ponte.css"><link rel="stylesheet" href="../origem.css">
<style>html,body{margin:0;background:#fff}.mx-xe-conversor .mx-banda{background-image:url(https://www.xe.com/cta-banner-background.webp)}</style></head><body><main class="mx-xe-conversor" data-molde="xe-conversor">${desenho(origem)}</main></body></html>`);

const recortar = (src, y, h, w, saida, x = 0) => {
  const r = spawnSync(FFMPEG, ['-y', '-loglevel', 'error', '-i', src, '-vf', `crop=${w}:${h}:${x}:${y}`, '-frames:v', '1', saida]);
  if (r.status !== 0) throw new Error(`ffmpeg: ${String(r.stderr).slice(0, 200)}`);
};
const lado = (a, ha, b, hb, saida) => { const H = Math.max(ha, hb); spawnSync(FFMPEG, ['-y', '-loglevel', 'error', '-i', a, '-i', b, '-filter_complex',
  `[0]pad=iw:${H}:0:0:color=white[a];[1]pad=iw:${H}:0:0:color=white[b];[a][b]hstack=inputs=2`, '-frames:v', '1', saida]); };
const comparar = (ref, clo, mapa) => {
  const r = spawnSync(process.execPath, [COMPARAR, ref, clo, '--json', '--limiar', LIMIAR, ...(mapa ? ['--mapa', mapa] : [])], { maxBuffer: 64 << 20 });
  try { return JSON.parse(String(r.stdout)); } catch { return { passou: false, motivos: ['comparar não respondeu: ' + String(r.stderr).slice(0, 200)] }; }
};

const relatorio = { referencia: meta.referencia, molde: meta.id, quando: new Date().toISOString(), larguras: {}, secoes: {}, omitidas: [{ secao: 8, motivo: 'espaço do anúncio do Google (vazio na captura)' }, { secao: 11, motivo: 'rodapé da xe: o rodapé é o do site (chassi)' }], passou: false };
const falhas = [];
const { comNavegador, novoContexto, prepararPagina, fotoInteira } = await import(path.join(os.homedir(), '.jarvis/marcio-safirion/clone/bin/pagina.mjs'));

await comNavegador('provar xe-conversor', async (nav) => {
  for (const L of LARGURAS) {
    const geo = GEO_REF[L].map(([idx, y, altura]) => ({ idx, y, altura }));
    const ctx = await novoContexto(nav, L);
    const p = await ctx.newPage();
    await p.route(/\.(woff2?|ttf|otf)(\?|#|$)/i, async (route) => {
      try { const resp = await route.fetch(); await route.fulfill({ response: resp, headers: { ...resp.headers(), 'access-control-allow-origin': '*' } }); }
      catch { await route.continue().catch(() => {}); }
    });
    try {
      await prepararPagina(p, pathToFileURL(arqOrigem).href);
      const med = await p.evaluate(() => ({
        secoes: [...document.querySelectorAll('[data-mx-secao]')].map((e) => { const r = e.getBoundingClientRect(); return { idx: +e.dataset.mxSecao, y: Math.round(r.top + scrollY), altura: Math.round(r.height) }; }),
        lateral: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      }));
      const fotoOrigem = path.join(PROVA, `origem-${L}.png`);
      const fo = await fotoInteira(p, fotoOrigem);
      // ref inteira (as seções do molde, contíguas) × molde em modo origem inteiro
      // ref inteira = as seções do molde emendadas (os blocos contíguos 0–7 e 9–10, sem a faixa do anúncio)
      const blocos = [];
      for (const s of geo) { const b = blocos.at(-1); if (b && b.y + b.h === s.y) b.h += s.altura; else blocos.push({ y: s.y, h: s.altura }); }
      const refRec = path.join(PROVA, `ref-recorte-${L}.png`);
      const partes = blocos.map((b, n) => { const a = path.join(PROVA, `ref-bloco-${L}-${n}.png`); recortar(path.join(CAP, `ref-${L}.png`), b.y, b.h, L, a); return a; });
      if (partes.length === 1) fs.copyFileSync(partes[0], refRec);
      else spawnSync(FFMPEG, ['-y', '-loglevel', 'error', ...partes.flatMap((a) => ['-i', a]), '-filter_complex', `vstack=inputs=${partes.length}`, '-frames:v', '1', refRec]);
      const y0 = 0; const y1 = blocos.reduce((s, b) => s + b.h, 0);
      const fim = Math.min(fo.altura, Math.max(...med.secoes.map((s) => s.y + s.altura)));
      const oriRec = path.join(PROVA, `origem-recorte-${L}.png`);
      recortar(fotoOrigem, 0, fim, L, oriRec);
      const inteiro = comparar(refRec, oriRec, path.join(PROVA, `mapa-${L}.png`));
      relatorio.larguras[L] = inteiro;
      lado(refRec, y1 - y0, oriRec, fim, path.join(PROVA, `lado-${L}.png`));
      if (!inteiro.passou) falhas.push(`${L}px página: ${(inteiro.motivos || []).join('; ')}`);
      if (med.lateral > 0) falhas.push(`${L}px: ${med.lateral}px de rolagem lateral`);
      // seção por seção (diagnóstico; o veredito é o inteiro)
      relatorio.secoes[L] = [];
      for (const rs of geo) {
        const nc = med.secoes.find((s) => s.idx === rs.idx);
        if (!nc) { falhas.push(`${L}px seção ${rs.idx} sem clone`); continue; }
        const base = path.join(PROVA, 'secoes', `${L}-${rs.idx}`);
        recortar(path.join(CAP, `ref-${L}.png`), rs.y, rs.altura, L, base + '-ref.png');
        const hc = Math.min(nc.altura, fo.altura - nc.y);
        recortar(fotoOrigem, nc.y, hc, L, base + '-clone.png');
        const c = comparar(base + '-ref.png', base + '-clone.png');
        lado(base + '-ref.png', rs.altura, base + '-clone.png', hc, base + '-lado.png');
        relatorio.secoes[L].push({ idx: rs.idx, ref: rs.altura, clone: nc.altura, total: c.total, passou: !!c.passou, motivos: c.motivos || [] });
      }
      console.log(`${L}px: página ${inteiro.passou ? 'PASSOU' : 'REPROVOU'} total=${inteiro.total} · ${relatorio.secoes[L].map((s) => `${s.idx}:${s.total == null ? '-' : (s.total * 100).toFixed(1)}%${s.passou ? '' : '✗'}(${s.ref}/${s.clone})`).join(' ')}`);
      if (!inteiro.passou) console.log('   motivos: ' + (inteiro.motivos || []).join('; '));
    } finally { await ctx.close().catch(() => {}); }
    // A referência na pasta do molde, na largura exata: da faixa de cima até o pé da seção 10 (antes do rodapé da xe).
    recortar(path.join(CAP, `ref-${L}.png`), 0, GEO_REF[L].at(-1)[1] + GEO_REF[L].at(-1)[2], L, path.join(AQUI, `ref-${L}.png`));
    if (URL_BASE) {
      const c2 = await novoContexto(nav, L);
      const p2 = await c2.newPage();
      try {
        await prepararPagina(p2, URL_BASE + ROTA);
        const f = await fotoInteira(p2, path.join(AQUI, `clone-${L}.png`));
        console.log(`${L}px: vestido ${f.altura}px → clone-${L}.png`);
      } finally { await c2.close().catch(() => {}); }
    }
  }
});
relatorio.passou = falhas.length === 0;
relatorio.falhas = falhas;
fs.writeFileSync(path.join(AQUI, 'prova.json'), JSON.stringify(relatorio, null, 2));
console.log(relatorio.passou ? 'PASSOU' : `REPROVOU: ${falhas.join(' | ')}`);
process.exit(relatorio.passou ? 0 : 1);
