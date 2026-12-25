// The server as an MCP client sees it: spawned over stdio, talking to a stand-in for the API.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
import { client } from '../src/server.ts';

const seen: string[] = [];
const api = http.createServer((req, res) => {
  seen.push(req.url ?? '');
  const url = new URL(req.url ?? '/', 'http://x');
  res.setHeader('content-type', 'application/json');
  if (url.pathname === '/v1/jobs') return res.end(JSON.stringify({ results: [{ id: 'greenhouse:acme:1', title: 'Backend Engineer' }], next_cursor: null }));
  if (url.pathname === '/v1/jobs/greenhouse%3Aacme%3A1' || url.pathname === '/v1/jobs/greenhouse:acme:1') return res.end(JSON.stringify({ id: 'greenhouse:acme:1' }));
  if (decodeURIComponent(url.pathname) === '/v1/jobs/greenhouse:acme:1/description') return res.end(JSON.stringify({ id: 'greenhouse:acme:1', status: 'ok', description_html: '<p>Hi</p>' }));
  if (url.pathname === '/v1/hiring') return res.end(JSON.stringify({ days: Number(url.searchParams.get('days') ?? 7), companies: [{ id: 'acme', new_jobs: 3 }] }));
  if (url.pathname === '/v1/report/2026-W51') return res.end(JSON.stringify({ week: '2026-W51', newJobs: 10 }));
  if (url.pathname === '/v1/meta') {
    res.statusCode = 429;
    res.setHeader('retry-after', '42');
    return res.end(JSON.stringify({ error: 'Too many requests.' }));
  }
  res.statusCode = 404;
  res.end(JSON.stringify({ error: 'Not found.' }));
});

async function withServer<T>(fn: (base: string) => Promise<T>): Promise<T> {
  api.listen(0);
  await once(api, 'listening');
  const { port } = api.address() as { port: number };
  try {
    return await fn(`http://127.0.0.1:${port}/v1`);
  } finally {
    api.close();
  }
}

test('tools over stdio: list, a search with filters, a rate limit, a missing job', async () => {
  await withServer(async (base) => {
    const entry = fileURLToPath(new URL('../src/index.ts', import.meta.url));
    const child = spawn(process.execPath, ['--import', 'tsx', entry], { env: { ...process.env, WEAVENLY_API_URL: base }, stdio: ['pipe', 'pipe', 'inherit'] });
    let buf = '';
    const waiting = new Map<number, (v: any) => void>();
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (d: string) => {
      buf += d;
      for (let i; (i = buf.indexOf('\n')) >= 0; ) {
        const line = buf.slice(0, i);
        buf = buf.slice(i + 1);
        if (!line.trim()) continue;
        const msg = JSON.parse(line);
        waiting.get(msg.id)?.(msg);
      }
    });
    let n = 0;
    const call = (method: string, params?: unknown) =>
      new Promise<any>((resolve) => {
        const id = ++n;
        waiting.set(id, resolve);
        child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`);
      });
    try {
      const init = await call('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'test', version: '1' } });
      assert.equal(init.result.serverInfo.name, 'weavenly-jobs');
      assert.match(init.result.instructions, /judge relevance yourself/);
      child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' })}\n`);

      const list = await call('tools/list');
      assert.deepEqual(list.result.tools.map((t: { name: string }) => t.name).sort(), ['get_company', 'get_job', 'h1b_sponsor', 'hiring_now', 'hiring_report', 'index_info', 'job_description', 'search_companies', 'search_jobs']);

      const found = await call('tools/call', { name: 'search_jobs', arguments: { q: 'backend', country: 'US', h1b: true, limit: 5 } });
      assert.equal(found.result.isError, undefined);
      assert.equal(JSON.parse(found.result.content[0].text).results[0].title, 'Backend Engineer');
      assert.ok(seen.some((u) => u === '/v1/jobs?q=backend&country=US&h1b=true&limit=5'), seen.join(' '));

      await call('tools/call', { name: 'search_jobs', arguments: { level: 'internship' } });
      assert.ok(seen.includes('/v1/jobs?level=internship'), seen.join(' '));
      const text = await call('tools/call', { name: 'job_description', arguments: { id: 'greenhouse:acme:1' } });
      assert.equal(JSON.parse(text.result.content[0].text).description_html, '<p>Hi</p>');

      const hiring = await call('tools/call', { name: 'hiring_now', arguments: { days: 30, family: 'engineering', h1b: true } });
      assert.equal(JSON.parse(hiring.result.content[0].text).companies[0].id, 'acme');
      assert.ok(seen.some((u) => u.startsWith('/v1/hiring?') && u.includes('days=30') && u.includes('h1b=true')));
      const report = await call('tools/call', { name: 'hiring_report', arguments: { week: '2026-W51' } });
      assert.equal(JSON.parse(report.result.content[0].text).newJobs, 10);
      const limited = await call('tools/call', { name: 'index_info', arguments: {} });
      assert.equal(limited.result.isError, true);
      assert.match(limited.result.content[0].text, /429.*Retry in 42 s/);

      const missing = await call('tools/call', { name: 'get_company', arguments: { id: 'nobody' } });
      assert.equal(missing.result.content[0].text, 'Not found.');

      const bad = await call('tools/call', { name: 'search_jobs', arguments: { limit: 500 } });
      assert.ok(bad.error || bad.result.isError, 'a limit over 20 is refused before any request');
    } finally {
      child.kill();
    }
  });
});

test('an unreachable API is a message for the agent, not a crash', async () => {
  const get = client({ api: 'http://127.0.0.1:9/v1', fetchImpl: async () => { throw new Error('connect ECONNREFUSED'); } });
  const res = await get('/meta');
  assert.deepEqual(res, { ok: false, message: 'The Weavenly API could not be reached: connect ECONNREFUSED' });
});
