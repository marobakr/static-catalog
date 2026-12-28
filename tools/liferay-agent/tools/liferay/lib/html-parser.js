'use strict';

// Minimal HTML parser producing a lightweight DOM tree. Deliberately dependency-free
// to match the repo convention of using only Node built-ins.
// Good enough for the well-formed markup that figma-implement emits; it is not a
// spec-compliant parser and does not attempt error recovery for malformed input.

const VOID_ELEMENTS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
  'link', 'meta', 'param', 'source', 'track', 'wbr',
]);

// Content of these is data, not markup, so it is consumed verbatim.
const RAW_TEXT_ELEMENTS = new Set(['script', 'style']);

function decodeEntities(s) {
  return String(s)
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}

function parseAttributes(raw) {
  const attrs = {};
  const re = /([\w:.-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  let m;
  while ((m = re.exec(raw))) {
    const name = m[1].toLowerCase();
    const value = m[2] !== undefined ? m[2] : m[3] !== undefined ? m[3] : m[4] !== undefined ? m[4] : '';
    attrs[name] = decodeEntities(value);
  }
  return attrs;
}

function createNode(tag, attrs) {
  return {
    tag,
    attrs: attrs || {},
    children: [],
    parent: null,
    get classList() {
      return (this.attrs.class || '').split(/\s+/).filter(Boolean);
    },
  };
}

function parse(html) {
  const root = createNode('#root', {});
  const stack = [root];
  let i = 0;

  const push = (node) => {
    const parent = stack[stack.length - 1];
    node.parent = parent;
    parent.children.push(node);
    return node;
  };

  while (i < html.length) {
    const lt = html.indexOf('<', i);

    if (lt === -1) {
      const text = html.slice(i).trim();
      if (text) push({ tag: '#text', text: decodeEntities(text), children: [], attrs: {} });
      break;
    }

    if (lt > i) {
      const text = html.slice(i, lt).trim();
      if (text) push({ tag: '#text', text: decodeEntities(text), children: [], attrs: {} });
    }

    if (html.startsWith('<!--', lt)) {
      const end = html.indexOf('-->', lt);
      i = end === -1 ? html.length : end + 3;
      continue;
    }

    if (html.startsWith('<!', lt)) {
      const end = html.indexOf('>', lt);
      i = end === -1 ? html.length : end + 1;
      continue;
    }

    const gt = html.indexOf('>', lt);
    if (gt === -1) break;

    const inner = html.slice(lt + 1, gt);

    if (inner.startsWith('/')) {
      const name = inner.slice(1).trim().toLowerCase();
      for (let s = stack.length - 1; s > 0; s--) {
        if (stack[s].tag === name) {
          stack.length = s;
          break;
        }
      }
      i = gt + 1;
      continue;
    }

    const selfClosing = inner.endsWith('/');
    const body = selfClosing ? inner.slice(0, -1) : inner;
    const spaceIdx = body.search(/\s/);
    const tag = (spaceIdx === -1 ? body : body.slice(0, spaceIdx)).toLowerCase();
    const attrs = spaceIdx === -1 ? {} : parseAttributes(body.slice(spaceIdx));

    const node = push(createNode(tag, attrs));

    if (RAW_TEXT_ELEMENTS.has(tag)) {
      const close = html.toLowerCase().indexOf(`</${tag}`, gt);
      const end = close === -1 ? html.length : close;
      // Raw text is kept verbatim (no entity decoding) for inline <style> and kept <script>.
      if (end > gt + 1) node.children.push({ tag: '#text', text: html.slice(gt + 1, end), children: [], attrs: {} });
      i = close === -1 ? html.length : html.indexOf('>', close) + 1;
      continue;
    }

    if (!selfClosing && !VOID_ELEMENTS.has(tag)) stack.push(node);
    i = gt + 1;
  }

  return root;
}

/** Concatenated text of a node and its descendants. */
function textOf(node) {
  if (node.tag === '#text') return node.text || '';
  return (node.children || []).map(textOf).join(' ').replace(/\s+/g, ' ').trim();
}

/** Direct text of a node, ignoring text inside child elements. */
function ownText(node) {
  return (node.children || [])
    .filter((c) => c.tag === '#text')
    .map((c) => c.text)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function elementChildren(node) {
  return (node.children || []).filter((c) => c.tag !== '#text');
}

function find(node, predicate, out = []) {
  if (predicate(node)) out.push(node);
  (node.children || []).forEach((c) => find(c, predicate, out));
  return out;
}

module.exports = { parse, textOf, ownText, elementChildren, find, VOID_ELEMENTS };
