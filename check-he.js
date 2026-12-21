// node check-he.js  ->  lists text that has no Hebrew yet, and Hebrew whose English has changed or gone.
const fs = require('fs'), assert = require('assert');
const read = f => fs.readFileSync(`${__dirname}/${f}`, 'utf8').replace(/\r\n/g, '\n');
const en = new Set(), add = s => en.add(s.trim());

// the data files
const D = new Function('location', 'document', read('tree-data.js') + read('physics-data.js') + '; return { NODES, LINKS, BASICS, PHYSICS }')({ search: '' });
for (const x of [...D.NODES, ...D.LINKS, ...D.BASICS, ...D.PHYSICS.nodes, ...D.PHYSICS.links]) {
  [x.name, x.what, x.catch, x.why, ...(x.clips || []).map(c => c[3])].forEach(s => s && add(s));
  for (const m of (x.formula || '').matchAll(/\\text\{([^}]*)\}/g)) if (/[a-z]{3}/.test(m[1]) && !/^(blind|miss|beat|sat|out)$/.test(m[1])) add(m[1]);
}

// _`...` in a page: the words, with {} for each ${...}
function template(s, i) {
  let key = '';
  for (; s[i] !== '`'; i++) {
    if (s.startsWith('${', i)) { i = skip(s, i + 2); key += '{}'; } else key += s[i];
  }
  return [key, i];
}
function skip(s, i) {              // from inside ${ to its }
  for (let depth = 1; ; i++) {
    if (s[i] === '`') i = template(s, i + 1)[1];
    else if (s[i] === '{') depth++;
    else if (s[i] === '}' && !--depth) return i;
  }
}
for (const f of ['tree.html', 'playground.html', 'operator.html', 'bias-deck.html']) {
  const s = read(f);
  for (const m of s.matchAll(/(?<![\w$])_`/g)) add(template(s, m.index + 2)[0]);
  // the words on the page itself
  const body = s.slice(s.indexOf('<body>')).replace(/<(script|style)[\s\S]*?<\/\1>|<!--[\s\S]*?-->/g, '');
  for (const m of body.matchAll(/>([^<]+)</g)) add(m[1].replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&'));
  for (const m of body.matchAll(/ title="([^"]*)"/g)) add(m[1]);
  add(s.match(/<title>(.*?)</)[1]);
}
// the playground's lists, and the new texts of tree.html?physics
const pg = read('playground.html'), quoted = /'((?:[^'\\]|\\.)*)'/g, str = q => q.replace(/\\(.)/g, '$1');
const lists = pg.slice(pg.indexOf('const GROUPS'), pg.indexOf('// slider position')) + pg.slice(pg.indexOf('const TOPICS'), pg.indexOf('let S, base'));
for (const m of lists.matchAll(/(?:name|tab|q): '((?:[^'\\]|\\.)*)'|(?:options|tries): \[([\s\S]*?)\](?=,| *\})/g))
  m[1] ? add(str(m[1])) : [...m[2].matchAll(quoted)].forEach(q => add(str(q[1])));
for (const m of lists.matchAll(/\['([^']*)', 'var\(/g)) add(m[1]);
add('Target speed');
const ph = read('physics-data.js').split("=== '?physics'")[1];
for (const m of ph.matchAll(/textContent = '([^']*)'|>([^<>]+)<\/h2>/g)) add(m[1] || m[2]);

// he.js itself, without a browser
const { HE, iso } = new Function('localStorage', 'document', read('he.js').split('// the button')[0] + '; return { HE, iso }')({});
const show = s => s.replace(/\u2066/g, '[').replace(/\u2069/g, ']').replace(/\u00a0/g, ' ');
assert.equal(show(iso('רדאר ב־77 GHz, או −13 dB.')), 'רדאר ב־[77 GHz], או [−13 dB].');
assert.equal(show(iso('<b class="x">±5 m/s</b> $x=1$ (FMCW)')), '<b class="x">[±5 m/s]</b> $x=1$ ([FMCW])');

const wordy = s => /[a-z]{3}/i.test(s.replace(/\$[^$]+\$|\{\}|<[^>]*>|FMCW|FFT|Hann|Hamming|Tukey/g, ''));
const missing = [...en].filter(s => !HE[s] && wordy(s)), stale = Object.keys(HE).filter(s => !en.has(s));
const holes = Object.keys(HE).filter(s => s.split('{}').length !== HE[s].split('{}').length);
missing.forEach(s => console.log('no Hebrew yet:  ', s));
stale.forEach(s => console.log('English is gone: ', s));
holes.forEach(s => console.log('{} do not match: ', s));
console.log(missing.length + stale.length + holes.length ? '' : `All ${en.size} texts have Hebrew.`);
process.exitCode = missing.length || holes.length ? 1 : 0;
