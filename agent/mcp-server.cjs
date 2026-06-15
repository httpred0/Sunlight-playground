#!/usr/bin/env node
/* Sunlight ADS — MCP server (zero-dependency, stdio JSON-RPC 2.0).
   Exposes the Sunlight tokens, component catalog, and brand rules as query tools
   so an agent can build Sunlight UI from the source of truth. No npm install needed. */
'use strict';
const fs = require('fs');
const path = require('path');
const DIR = __dirname;

function read(rel) { return JSON.parse(fs.readFileSync(path.join(DIR, rel), 'utf8')); }
function load() {
  return {
    tokens: read('tokens.json'),
    components: read('components.json'),
    brand: read(path.join('..', 'brand', 'client-theme.json'))
  };
}

const TOOLS = [
  { name: 'list_components', description: 'List every Sunlight product component (id, name, role, pages).', inputSchema: { type: 'object', properties: {} } },
  { name: 'get_component', description: 'Full spec for one component by id (anatomy, variants, states, interactions, tokens).', inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] } },
  { name: 'get_tokens', description: 'Sunlight design tokens. Optional `group` filters to a top-level group (fonts, brandPrimitives, consoleTier, status, viz, radius, spacing, motion, elevation...).', inputSchema: { type: 'object', properties: { group: { type: 'string' } } } },
  { name: 'get_brand', description: 'Sunlight brand config + non-negotiable rules (palette, type, CTA labels, avoid-patterns).', inputSchema: { type: 'object', properties: {} } },
  { name: 'search', description: 'Keyword search across components and tokens.', inputSchema: { type: 'object', properties: { query: { type: 'string' } }, required: ['query'] } }
];

function callTool(name, args) {
  const d = load(); args = args || {};
  switch (name) {
    case 'list_components':
      return d.components.components.map(c => ({ id: c.id, name: c.name, role: c.role, pages: c.pages }));
    case 'get_component': {
      const c = d.components.components.find(x => x.id === args.id);
      return c || { error: 'not found: ' + args.id, available: d.components.components.map(x => x.id) };
    }
    case 'get_tokens':
      return args.group ? (d.tokens[args.group] || { error: 'no such group: ' + args.group, groups: Object.keys(d.tokens) }) : d.tokens;
    case 'get_brand':
      return d.brand;
    case 'search': {
      const q = String(args.query || '').toLowerCase();
      const hits = { components: [], tokens: [] };
      d.components.components.forEach(c => { if (JSON.stringify(c).toLowerCase().includes(q)) hits.components.push(c.id + ' — ' + c.name); });
      (function walk(o, p) {
        if (typeof o === 'string') { if (o.toLowerCase().includes(q)) hits.tokens.push(p); }
        else if (o && typeof o === 'object') { for (const k in o) { if (k.toLowerCase().includes(q)) hits.tokens.push(p + '.' + k); walk(o[k], p + '.' + k); } }
      })(d.tokens, 'tokens');
      hits.tokens = hits.tokens.slice(0, 40);
      return hits;
    }
    default:
      throw new Error('unknown tool: ' + name);
  }
}

function send(obj) { process.stdout.write(JSON.stringify(obj) + '\n'); }
function handle(msg) {
  const { id, method, params } = msg;
  if (method === 'initialize') return send({ jsonrpc: '2.0', id, result: { protocolVersion: '2024-11-05', capabilities: { tools: {} }, serverInfo: { name: 'sunlight-ads', version: '0.1.0' } } });
  if (method === 'notifications/initialized' || method === 'initialized') return;
  if (method === 'ping') return send({ jsonrpc: '2.0', id, result: {} });
  if (method === 'tools/list') return send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
  if (method === 'tools/call') {
    try { const out = callTool(params.name, params.arguments); return send({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: JSON.stringify(out, null, 2) }] } }); }
    catch (e) { return send({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: 'Error: ' + e.message }], isError: true } }); }
  }
  if (id !== undefined) send({ jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found: ' + method } });
}

let buf = '';
process.stdin.on('data', chunk => {
  buf += chunk;
  let i;
  while ((i = buf.indexOf('\n')) >= 0) {
    const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
    if (!line) continue;
    let msg; try { msg = JSON.parse(line); } catch (e) { continue; }
    handle(msg);
  }
});
process.stderr.write('Sunlight ADS MCP server ready (stdio)\n');
