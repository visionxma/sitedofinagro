// Modo ORIGEM do molde xe-conversor: os textos e a mídia da página renderizada de
// https://www.xe.com/currencyconverter/ (capturada em 02/11/2026), postos na MESMA marcação do molde.
// Só a prova (provar.mjs) usa isto: é o que se fotografa contra captura/ref-<L>.png. Nada daqui vai ao ar.
// Os desenhos grandes (ilustrações das ferramentas, gráficos de 24 h, código) saem das fatias cruas da
// captura (captura/fatias/NN-*.html), tal como a xe os deixou no DOM.
import fs from 'node:fs';
import path from 'node:path';
import { estrelas } from './molde.mjs';

const AQUI = path.dirname(new URL(import.meta.url).pathname);
const fatia = (n) => fs.readFileSync(fs.readdirSync(path.join(AQUI, 'captura', 'fatias')).filter((a) => a.startsWith(String(n).padStart(2, '0') + '-')).map((a) => path.join(AQUI, 'captura', 'fatias', a))[0], 'utf8');

// Os <svg> de primeiro nível de um trecho, na ordem (contando aberturas e fechamentos).
function svgs(html) {
  const lista = []; let i = 0;
  while ((i = html.indexOf('<svg', i)) !== -1) {
    let prof = 0; let j = i;
    const re = /<svg\b|<\/svg>/g; re.lastIndex = i;
    let m;
    while ((m = re.exec(html))) { prof += m[0] === '<svg' ? 1 : -1; if (!prof) { j = re.lastIndex; break; } }
    lista.push(html.slice(i, j)); i = j;
  }
  return lista;
}

const XE = 'https://www.xe.com';
const bandeira = (c, classe = 'object-cover', estilo = 'position:absolute;height:100%;width:100%;inset:0;color:transparent') => `<img alt="${c}" decoding="async" class="${classe}" style="${estilo}" src="${XE}/svgs/flags/${c}.static.svg">`;
const estrela14 = (n) => estrelas(Array(n).fill(100)).replaceAll('width: 16px; height: 16px;', 'width: 14px; height: 14px;').replaceAll('width="16" height="16"', 'width="14" height="14"');

const f02 = fatia(2);
const graficos = svgs(f02).filter((s) => s.includes('recharts-surface'));
const f04 = fatia(4);
const ilos = svgs(f04).filter((s) => /class="illo/.test(s));
const f05 = fatia(5);
const codigo = f05.slice(f05.indexOf('<code class="font-mono">') + '<code class="font-mono">'.length, f05.indexOf('</code>'));
const ctf = (p, w) => `https://images.ctfassets.net/izij9rskv5y1/${p}?w=${w}&amp;q=75&amp;fm=avif`;

const LINHAS = [
  ['eur', 'Euro', 'EUR', '0.89397', '-0.21%', false],
  ['gbp', 'British Pound', 'GBP', '0.74602', '-0.098%', false],
  ['jpy', 'Japanese Yen', 'JPY', '157.95', '+0.21%', true],
  ['cad', 'Canadian Dollar', 'CAD', '1.3988', '+0.13%', true],
];

const INVERSO = '<label for="inverse" class="absolute bottom-full left-0 text-sm whitespace-nowrap md:static md:text-base">Inverse</label><span role="switch" aria-checked="false" data-state="unchecked" class="peer inline-flex h-6 w-12 shrink-0 items-center rounded-full border border-transparent shadow-2xs outline-hidden transition-all data-[state=unchecked]:bg-xe-neutral-600" id="inverse"><span data-state="unchecked" class="pointer-events-none block size-4 rounded-full bg-white ring-0 transition-transform data-[state=unchecked]:translate-x-0.5"></span></span>';
const EDITAR = '<span class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-medium border border-transparent bg-xe-neutral-400 text-xe-neutral-1000 text-sm flex-row-reverse px-4 py-2"><span><span class="flex items-center gap-1.5"><svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" class="size-4" aria-hidden="true"><path d="M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z"></path></svg><span class="hidden truncate md:inline">Edit</span></span></span></span>';

const RESENHAS = [
  ['“Employees at Xe have been very supportive on our transaction, Dollars to Euro, making it a seamless process. Thank you!”', 'Anne Reutimann', 'transform: translateY(48px) scale(0.9); transform-origin: center top; opacity: 0.4; z-index: 1;', true],
  ['“Quick service, very simple to do and your money as been transfered within 2/3 days.\nVery helpful and knowledgeable staff if you get stuck ”', 'Kim', 'transform: translateY(0px) scale(1); transform-origin: center top; opacity: 1; z-index: 3;', false],
  ['“It is so easy to make a transfer from country to country and the exchange rates are very good. Transactions are processed in a timely manner. Thank you.”', 'Judith', 'transform: translateY(24px) scale(0.95); transform-origin: center top; opacity: 0.7; z-index: 2;', true],
];
const PONTOS = '<div class="mt-8 flex justify-center">' + [false, true, false].map((a, n) => `<span aria-label="Show review ${n + 1} of 3" class="group flex size-6 cursor-pointer items-center justify-center"><span class="h-2 rounded-full transition-all duration-300 motion-reduce:transition-none ${a ? 'w-5 bg-surface-action' : 'w-2 bg-stroke-base'}"></span></span>`).join('') + '</div>';

const DESTINOS = [['al', 'Albania'], ['dz', 'Algeria'], ['ag', 'Antigua and Barbuda'], ['ar', 'Argentina'], ['au', 'Australia'], ['at', 'Austria'], ['bh', 'Bahrain'], ['bd', 'Bangladesh'], ['bb', 'Barbados'], ['be', 'Belgium'], ['bj', 'Benin'], ['bt', 'Bhutan']];

export const origem = {
  s0: {
    h1: 'Exchange Rate and Currency Converter Tool',
    sub: 'Check live foreign currency exchange rates',
    cartao: {
      de: { legenda: 'From', sr: 'From', valor: '$<input class="m-0 me-2.5 field-sizing-content min-w-[1ch] self-stretch border-none bg-transparent p-0 focus:shadow-none focus:outline-hidden" type="text" inputmode="decimal" autocomplete="off" aria-label="Receiving amount" value="1.00">', marca: `<img alt="USD" width="24" height="24" class="rounded-full object-cover mr-2 size-6 min-w-6" src="${XE}/svgs/flags/usd.static.svg">`, sigla: 'USD', nome: ' - US Dollar' },
      para: { legenda: 'To', sr: 'To', valor: '€<input class="m-0 me-2.5 field-sizing-content min-w-[1ch] self-stretch border-none bg-transparent p-0 focus:shadow-none focus:outline-hidden" type="text" inputmode="decimal" autocomplete="off" aria-label="Receiving amount" value="0.89">', marca: `<img alt="EUR" width="24" height="24" class="rounded-full object-cover mr-2 size-6 min-w-6" src="${XE}/svgs/flags/eur.static.svg">`, sigla: 'EUR', nome: ' - Euro' },
      taxa: '<span>1.00 USD = 0.89<span class="text-xe-neutral-700">396692</span> EUR</span>',
      quando: 'Mid-market rate at 23:11 UTC',
      botoes: [{ href: '#', texto: 'Send money' }, { href: '#', texto: 'Track exchange rates' }],
    },
    aviso: 'We use the mid-market rate for our Converter. This is for informational purposes only. You won’t receive this rate when sending money. <a class="ml-1 underline" href="#">Login to view send rates</a>',
  },
  s1: { titulo: '<div><h2 class="mb-6">Did you know you can send money abroad with Xe?</h2></div>', botoes: [{ href: '#', texto: 'Sign up today' }] },
  s2: {
    titulo: '<div><h2 class="mb-6">Live exchange rates</h2></div>',
    sub: 'Compare 100+ currencies in real time &amp; find the right moment to transfer funds',
    tabelas: [{
      cab: [INVERSO, 'Amount', 'Change (24h)', '(24h)'], cabOculta: true, cabAcao: EDITAR,
      base: { marca: bandeira('usd'), nome: 'US Dollar', sigla: 'USD', valores: ['1'] },
      linhas: LINHAS.map(([c, nome, sig, valor, var24, sobe], n) => ({
        marca: bandeira(c), nome, sigla: sig,
        celulas: [{ texto: valor }, { tipo: 'chip', oculta: true, texto: var24, classe: sobe ? 'bg-[var(--atlas-surface-success-muted)] text-green-500' : 'bg-[var(--atlas-surface-danger-muted)] text-red-500' }, { tipo: 'grafico', html: `<span class="recharts-wrapper" style="position:relative;display:block;width:120px;height:40px">${graficos[n] || ''}</span>` }],
        acao: { href: '#', rotulo: 'Send', texto: 'Send' },
      })),
    }],
    botao: { href: '#', texto: 'Add currency' },
    relogio: '<span class="group nude-button" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="none" stroke="#c5c9d6" stroke-width="2"></circle><path d="M10 2a8 8 0 0 1 7.6 5.5" fill="none" stroke="#0a146e" stroke-width="2"></path></svg></span>',
    nota: 'Last updated Nov 2, 2026, 23:11 UTC',
  },
  s3: {
    titulo: '<div><h2 class="mb-6">Manage your currencies <em>on the go</em> with the Xe app</h2></div>',
    texto: '<p class="mb-6 text-base">It has everything you need for international money transfers — easy, secure, and low fees starting at $0.</p>',
    lojas: `<a href="#"><img height="54" alt="App Store" class="h-13.5" src="${XE}/badges/app_store_en.static.svg"></a><a href="#"><img height="54" alt="Google Play" class="h-13.5" src="${XE}/badges/google_play_en.static.svg"></a>`,
    qr: `<img alt="Download App QR Code" width="272" height="273" style="color:transparent" src="${ctf('1Ib5dMI9g8fuveujpaFGUF/1ac5a3df56620968d1b41b2bc79ea03a/download-app-qr-code.png', 384)}">`,
    midia: `<img alt="Xe app" width="1200" height="1200" class="aspect-square h-auto w-full object-cover" src="${ctf('3WCvIKsTDsvi0YQSciszJT/e5bf88c413ff7a1f07df7c652ceda7d2/Devices_in_Hands_Interior_Mockup_-9.webp', 1200)}">`,
  },
  s4: {
    titulo: '<div><h2 class="mb-6">Xe currency tools</h2></div>',
    sub: 'FX insights, advanced indicators, live news feeds &amp; customizable dashboards',
    cartoes: [
      ['International transfers', 'Send money to 190 countries across 130 currencies. Enjoy flexible ways to send and receive money.'],
      ['Rate alerts', 'Set free rate alerts for any currency pair. We’ll notify you at your desired rate.'],
      ['Historical currency rates', 'Analyze rate trends for any currency over a few days, weeks, months, or years. Get an automated currency feed through the Xe Currency Data API.'],
      ['IBAN calculator', 'Search and validate your IBAN (International Bank Account Number) to make sure your transfer is sent to the right destination.'],
      ['Currency email updates', 'Get a daily analysis of markets, exchange rates, and news straight in your inbox.'],
    ].map(([titulo, texto], n) => ({ ilustracao: ilos[n] || '', titulo, texto, link: { href: '#', texto: 'Learn more' } })),
  },
  s5: {
    titulo: '<h2 class="mb-6">The world\'s most <em>trusted</em> source for currency data</h2>',
    texto: '<p class="mb-6 text-base">Our exchange rate API offers real-time, accurate, and reliable data for hundreds of currencies. Xe\'s proprietary rates are sourced directly from financial data providers and reputable banks.</p>',
    botao: { href: '#', texto: 'Learn more' },
    janela: { endereco: 'xecdapi.xe.com', abas: ['convert_from', 'historic_rate', 'central_bank_rate'], codigo, pe: ['GET · convert_from', '200 OK · 38ms'] },
    selos: {
      titulo: 'Trusted by',
      itens: [
        ['3CZaypQLDvGeIZqwQeq5SF/b999b8b18fe37372b5c8b984f94782b7/shopify-logo__1_.svg', 113, 32],
        ['4L57vxBlsRujh8VShp3bPz/5c755005b895b174255d0a9266ab436e/clearbooks-logo.svg', 147, 30],
        ['01JuidJcEJW4gdlPkvh88G/916ab7b71bc0dc46526113eda77d3dce/vistaprint-optimized.svg', 165, 32],
        ['1DX25K7IDAIBZLcHHPMJgP/33bef7694c010a15bad08bfe81c8cd07/logo-xero__1_.svg', 40, 40],
      ].map(([p, w, h]) => `<img alt="" width="${w}" height="${h}" class="h-10 w-auto max-w-28" src="https://images.ctfassets.net/izij9rskv5y1/${p}">`),
    },
  },
  s6: {
    kicker: 'What people say',
    titulo: '<div><h2 class="mb-6">Xe is trusted by millions around the globe</h2></div>',
    notas: [['apple-store-rounded', 'App Store', 4.8], ['google-store-rounded', 'Google Play', 4.8], [null, 'Trustpilot', 4.4]].map(([ic, nome, nota]) => ({
      href: '#', nome, cor: nome === 'Trustpilot' ? 'text-[#00b67a]' : 'text-[#f59e0b]',
      marca: ic ? `<img alt="" width="24" height="24" class="size-6" src="${XE}/${ic}.svg">` : '<svg width="24" height="24" viewBox="0 0 24 24" class="size-6" aria-hidden="true"><path fill="#00b67a" d="M12 1.5l3.09 6.97 7.41.69-5.6 4.94 1.66 7.4L12 17.77 5.44 21.5l1.66-7.4-5.6-4.94 7.41-.69z"></path></svg>',
      valor: `<span class="sr-only">${nota} out of 5 stars</span>` + estrelas([100, 100, 100, 100, Math.round((nota - 4) * 100)]),
    })),
    cartoes: RESENHAS.map(([q, quem, estilo, atras]) => ({ atras, estilo, miolo: `<blockquote class="mb-8 text-[clamp(22px,3vw,30px)]/[1.35] font-normal tracking-[-0.01em] text-content-base md:line-clamp-3">${q}</blockquote><figcaption class="mt-auto"><p class="font-number text-lg font-medium text-content-base">${quem}</p><span class="flex items-center gap-0.5 mt-1 text-[#00b67a]"><span class="sr-only">5 out of 5 stars</span>${estrela14(5)}</span></figcaption>` })),
    depois: PONTOS,
  },
  s7: {
    kicker: 'Xe for business',
    titulo: '<h2 class="mb-6">Global business payments simplified.</h2>',
    texto: '<p class="mb-6 text-base">Whether you need to make cross-border payments or FX risk management solutions, we’ve got you covered. Schedule international transfers across 130 currencies in 190+ countries.</p>',
    botao: { href: '#', texto: 'Business payments ' },
    foto: `<img alt="" width="624" height="452" class="absolute inset-0 h-full w-full object-cover" src="${ctf('2dji7dEcKD4HO5bfbekYNA/8f6fad561b4d3e759a3aef22423f5485/xe-global-business-payments-women__1_.jpg', 1200)}">`,
    ficha: { rotulo: 'USD', marca: `<img alt="" width="28" height="28" class="size-7 shrink-0 rounded-full" src="${XE}/svgs/flags/us.static.svg">`, valor: '$20,584', pe: 'Invoice paid' },
  },
  s9: {
    kicker: 'Connecting the world',
    titulo: '<h2 class="mb-6">Send money <em>destinations</em></h2>',
    itens: DESTINOS.map(([c, nome]) => ({ href: '#', rotulo: `Send money to ${nome}`, marca: bandeira(c, 'object-cover', 'position:absolute;height:100%;width:100%;left:0;top:0;right:0;bottom:0;color:transparent'), texto: nome })),
    mais: { href: '#', texto: 'Show more' },
  },
  s10: {
    titulo: '<div><h2 class="mb-6">Simplifying money transfers</h2></div>',
    texto: '<p>Xe helps you make money transfers abroad online, quickly and with low fees</p>',
    botoes: [{ href: '#', texto: 'Get started' }, { href: '#', texto: 'Download the app' }],
  },
};
