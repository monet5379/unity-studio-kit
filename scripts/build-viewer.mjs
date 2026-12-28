// 킷 문서를 읽어 kit-viewer.html 하나로 묶는다. 사용법: node scripts/build-viewer.mjs
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from './vendor/marked.esm.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'kit-viewer.html');
const PROFILES = ['personal', 'game', 'prototype'];

const git = (...args) => execFileSync('git', ['-c', 'core.quotepath=off', ...args], { cwd: ROOT, encoding: 'utf8' }).trim();
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const exists = p => fs.existsSync(path.join(ROOT, p));

const files = git('ls-files', '-co', '--exclude-standard').split('\n').filter(exists);
const isMarkdown = p => /\.(md|mdc)$/.test(p);
const isPlain = p => /^(LICENSE|NOTICE)$/.test(p) || (/\.(ps1|sh)$/.test(p) && !p.includes('/vendor/'));
const pagePaths = files.filter(p => !p.includes('/vendor/') && (isMarkdown(p) || isPlain(p)));
const pageSet = new Set(pagePaths);

function splitFrontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { meta: {}, body: src };
  const meta = {};
  let key = null;
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([\w-]+):\s*(.*)$/);
    if (kv) {
      key = kv[1];
      meta[key] = /^[>|][-+]?$/.test(kv[2]) ? '' : kv[2].replace(/^(["'])(.*)\1$/, '$2');
    } else if (key && /^\s+\S/.test(line)) {
      meta[key] = `${meta[key]} ${line.trim()}`.trim();
    }
  }
  return { meta, body: src.slice(m[0].length) };
}

function classify(p) {
  const profile = PROFILES.find(x => p.startsWith(`docs/${x}/`) || p.startsWith(`.cursor/rules/${x}/`) || p === `templates/AGENTS.${x}.md`);
  if (p.startsWith('docs/')) return { kind: 'doc', profile: profile ?? 'common' };
  if (p.startsWith('.cursor/rules/')) return { kind: 'rule', profile: profile ?? 'common' };
  if (/^(\.cursor\/)?skills\/[^/]+\//.test(p)) return { kind: p.endsWith('/SKILL.md') ? 'skill' : 'skill-file', profile: null };
  if (p.startsWith('templates/')) return { kind: 'template', profile: profile ?? (p.startsWith('templates/docs/') ? 'game' : null) };
  return { kind: 'other', profile: null };
}

const plainText = tokens => tokens.map(t => (t.tokens ? plainText(t.tokens) : t.text ?? '')).join('');

function slugger() {
  const seen = new Map();
  return text => {
    const base = text.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    return n ? `${base}-${n}` : base;
  };
}

const anchorLinks = [];
const problems = [];

function renderMarkdown(p, body, stripTitle) {
  const slug = slugger();
  const anchors = [];
  const links = [];
  let titleSeen = false;

  const md = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const text = plainText(tokens);
        const id = slug(text);
        anchors.push(id);
        if (stripTitle && depth === 1 && !titleSeen) {
          titleSeen = true;
          return '';
        }
        return `<h${depth} data-anchor="${esc(id)}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
      },
      link({ href, tokens }) {
        const inner = this.parser.parseInline(tokens);
        if (/^https?:|^mailto:/.test(href)) return `<a href="${esc(href)}" target="_blank" rel="noopener">${inner}</a>`;
        const [rawPath, rawAnchor = ''] = href.split('#');
        const anchor = decodeURIComponent(rawAnchor);
        let target = rawPath ? path.posix.normalize(path.posix.join(path.posix.dirname(p), decodeURIComponent(rawPath))).replace(/\/$/, '') : p;
        if (!pageSet.has(target) && pageSet.has(`${target}/README.md`)) target += '/README.md';
        if (pageSet.has(target)) {
          links.push(target);
          if (anchor) anchorLinks.push({ from: p, target, anchor, href });
          return `<a href="#/${esc(encodeURI(target))}${anchor ? `::${esc(encodeURIComponent(anchor))}` : ''}">${inner}</a>`;
        }
        if (!target.startsWith('..') && exists(target)) return `<span class="nolink" title="뷰어에 없는 경로: ${esc(target)}">${inner}</span>`;
        problems.push({ from: p, href, reason: '대상 파일이 없음' });
        return `<span class="broken" title="대상 파일이 없음: ${esc(href)}">${inner}</span>`;
      },
      image: ({ text }) => `<em>[그림: ${esc(text)}]</em>`,
      html: ({ text }) => (/^\s*<!--[\s\S]*-->\s*$/.test(text) ? '' : esc(text)),
    },
  });
  const html = md.parse(body).replace(/<table>/g, '<div class="table"><table>').replace(/<\/table>/g, '</table></div>');
  return { html, anchors, links };
}

const pages = {};
for (const p of pagePaths) {
  const raw = fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const base = { path: p, ...classify(p) };
  if (!isMarkdown(p)) {
    pages[p] = { ...base, title: path.posix.basename(p), html: `<pre><code>${esc(raw)}</code></pre>`, anchors: [], links: [] };
    continue;
  }
  const { meta, body } = splitFrontmatter(raw);
  const tokens = new Marked().lexer(body);
  const h1 = tokens.find(t => t.type === 'heading' && t.depth === 1);
  const lead = tokens.find(t => t.type === 'paragraph');
  const useName = base.kind === 'skill';
  pages[p] = {
    ...base,
    title: useName ? meta.name : h1 ? plainText(h1.tokens) : path.posix.basename(p),
    desc: meta.description ?? (lead ? plainText(lead.tokens).replace(/\s+/g, ' ') : ''),
    ...renderMarkdown(p, body, !useName && Boolean(h1)),
  };
  if (base.kind === 'rule') Object.assign(pages[p], { always: meta.alwaysApply === 'true', globs: meta.globs ?? '' });
  if (base.kind === 'skill') pages[p].manual = meta['disable-model-invocation'] === 'true';
  if (base.kind === 'template') pages[p].raw = raw;
}

for (const { from, target, anchor, href } of anchorLinks) {
  if (isMarkdown(target) && !pages[target].anchors.includes(anchor)) problems.push({ from, href, reason: '문서 안에 해당 제목이 없음' });
}

// 규칙의 짝은 그 규칙을 링크한 같은 프로필 문서다. 규칙도 링크한 문서를 먼저 고르고, 없으면 규칙이 처음 링크한 문서로 한다.
for (const rule of Object.values(pages).filter(x => x.kind === 'rule')) {
  const isDoc = l => l.startsWith(`docs/${rule.profile}/`) && !l.endsWith('/README.md');
  const linked = rule.links.filter(isDoc);
  const back = Object.keys(pages).filter(p => isDoc(p) && pages[p].links.includes(rule.path));
  const doc = linked.find(l => back.includes(l)) ?? back[0] ?? linked[0];
  if (doc) {
    rule.doc = doc;
    (pages[doc].rules ??= []).push(rule.path);
  }
}

function section(p, heading) {
  const src = splitFrontmatter(fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n')).body;
  const tokens = new Marked().lexer(src);
  const start = tokens.findIndex(t => t.type === 'heading' && plainText(t.tokens) === heading);
  if (start < 0) throw new Error(`${p}에 "${heading}" 제목이 없다. build-viewer.mjs의 제목을 맞춘다.`);
  const len = tokens.slice(start + 1).findIndex(t => t.type === 'heading' && t.depth <= tokens[start].depth);
  return tokens.slice(start + 1, len < 0 ? undefined : start + 1 + len);
}
const tableRows = tokens => tokens.find(t => t.type === 'table').rows;

const profiles = tableRows(section('README.md', '프로필 고르기')).map(([name, when, weight]) => ({
  name: plainText(name.tokens), when: plainText(when.tokens), weight: plainText(weight.tokens),
}));
const startHtml = renderMarkdown('README.md', section('README.md', '시작하기').map(t => t.raw).join(''), false).html;

const skills = Object.values(pages).filter(x => x.kind === 'skill');
for (const s of skills) {
  const dir = path.posix.dirname(s.path);
  s.files = pagePaths.filter(p => p.startsWith(`${dir}/`) && p !== s.path);
}
const shared = skills.filter(s => s.path.startsWith('skills/'));
const stages = tableRows(section('skills/README.md', '단계별 기본 스킬')).map(([stage, names]) => {
  const listed = [...names.text.matchAll(/`([^`]+)`/g)].map(m => m[1]);
  return { name: plainText(stage.tokens), skills: listed.map(n => `skills/${n}/SKILL.md`).filter(p => pages[p]) };
});
const staged = new Set(stages.flatMap(s => s.skills));
const unstaged = shared.map(s => s.path).filter(p => !staged.has(p));
if (unstaged.length) stages.push({ name: '미분류', skills: unstaged });
stages.push({ name: 'Unity 전용 (.cursor/skills)', skills: skills.filter(s => s.path.startsWith('.cursor/')).map(s => s.path) });

for (const page of Object.values(pages)) {
  delete page.anchors;
  delete page.links;
}

const data = {
  commit: git('rev-parse', '--short', 'HEAD'),
  dirty: git('status', '--porcelain') !== '',
  builtAt: new Date().toLocaleString('ko-KR', { dateStyle: 'medium', timeStyle: 'short' }),
  profiles, startHtml, stages, problems, pages,
};
const json = JSON.stringify(data).replace(/</g, '\\u003c');
const template = fs.readFileSync(path.join(ROOT, 'scripts/viewer-template.html'), 'utf8');
fs.writeFileSync(OUT, template.replace('__KIT_DATA__', () => json));

const count = kind => Object.values(pages).filter(x => x.kind === kind).length;
console.log(`kit-viewer.html ${Math.round(fs.statSync(OUT).size / 1024)}KB: 문서 ${count('doc')}, 규칙 ${count('rule')}, 스킬 ${count('skill')}, 템플릿 ${count('template')}, 확인할 링크 ${problems.length}`);
