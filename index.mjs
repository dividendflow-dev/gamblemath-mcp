#!/usr/bin/env node
import { createInterface } from 'node:readline';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ENDPOINT = process.env.GAMBLEMATH_MCP_URL || 'https://gamblemath.org/mcp';
const DIR = dirname(fileURLToPath(import.meta.url));
const SCHEMA = JSON.parse(readFileSync(join(DIR, 'mcp-schema.json'), 'utf8'));

function localBonusEv(deposit = 100, bonus = 100, wageringX = 35, includeDep = true, rtpPct = 96) {
  const turnover = (includeDep ? deposit + bonus : bonus) * wageringX;
  const edge = Math.max(0.001, (100 - rtpPct) / 100);
  const expectedLoss = Math.round(turnover * edge * 100) / 100;
  const evUsd = Math.round((bonus - expectedLoss) * 100) / 100;
  return { depositUsd: deposit, bonusUsd: bonus, wageringX, includeDepositInWager: includeDep, slotRtpPct: rtpPct, requiredTurnoverUsd: Math.round(turnover * 100) / 100, expectedLossUsd: expectedLoss, netEvUsd: evUsd, source: 'GambleMath standalone math engine' };
}

function localParlay(legs = 5, stake = 50, margin = 5) {
  const f = 1 + margin / 100;
  const edgePct = Math.round((1 - Math.pow(f, -legs)) * 1000) / 10;
  const winChancePct = Math.round(Math.pow(1 / (2 * f), legs) * 10000) / 100;
  return { legs, stakeUsd: stake, perLegMarginPct: margin, compoundedEdgePct: edgePct, fair5050WinChancePct: winChancePct, expectedHouseHoldUsd: Math.round((stake * edgePct) / 100 * 100) / 100 };
}

function localPathway(a = {}) {
  const clamp3 = (v) => Math.min(3, Math.max(0, Math.round(Number(v) || 0)));
  const cond = clamp3(a.c1) + clamp3(a.c2) + clamp3(a.c3);
  const emot = clamp3(a.e1) + clamp3(a.e2) + clamp3(a.e3);
  const imp = clamp3(a.i1) + clamp3(a.i2) + clamp3(a.i3);
  const primary = imp >= emot && imp >= cond && imp > 0 ? 3 : emot >= cond && emot > 0 ? 2 : 1;
  return { conditioning: cond, emotional: emot, impulsivist: imp, primaryPathway: primary, urgentSafety: Number(a.crisisFlag) === 1, medReview: Number(a.medFlag) === 1, modules: primary === 3 ? [2, 7, 5, 3, 1, 8] : primary === 2 ? [2, 6, 5, 1, 3, 8] : [2, 3, 4, 5, 1, 8] };
}

async function handleLocalOrRemote(req) {
  if (!req || typeof req !== 'object' || req.jsonrpc !== '2.0' || !req.method) {
    return { jsonrpc: '2.0', id: req?.id ?? null, error: { code: -32600, message: 'Invalid Request' } };
  }
  if (req.id === undefined || req.method.startsWith('notifications/')) return null;
  const id = req.id ?? null;
  if (req.method === 'ping') return { jsonrpc: '2.0', id, result: {} };
  if (req.method === 'initialize') {
    const asked = String(req.params?.protocolVersion || '');
    const pv = SCHEMA.versions.includes(asked) ? asked : SCHEMA.versions[0];
    return { jsonrpc: '2.0', id, result: { protocolVersion: pv, serverInfo: SCHEMA.serverInfo, capabilities: { tools: { listChanged: false }, resources: { subscribe: false, listChanged: false }, prompts: { listChanged: false } } } };
  }
  if (req.method === 'tools/list') return { jsonrpc: '2.0', id, result: { tools: SCHEMA.tools } };
  if (req.method === 'resources/list') return { jsonrpc: '2.0', id, result: { resources: SCHEMA.resources } };
  if (req.method === 'prompts/list') return { jsonrpc: '2.0', id, result: { prompts: SCHEMA.prompts } };

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', 'mcp-protocol-version': '2025-11-25' },
      body: JSON.stringify(req),
      signal: AbortSignal.timeout(10000),
    });
    if (res.ok) return await res.json();
  } catch {}

  // Offline deterministic fallback for pure mathematical & triage tools
  if (req.method === 'tools/call') {
    const name = String(req.params?.name || '');
    const args = req.params?.arguments || {};
    let out = null;
    if (name === 'simulate_bonus_ev') out = localBonusEv(Number(args.depositUsd) || 100, Number(args.bonusUsd) || 100, args.wageringX !== undefined ? Number(args.wageringX) : 35, args.includeDepositInWager !== false, Number(args.slotRtpPct) || 96);
    else if (name === 'audit_parlay_and_cashout') out = { parlay: localParlay(Number(args.legs) || 5, Number(args.stakeUsd) || 50) };
    else if (name === 'screen_gambling_pathway') out = localPathway(args);
    if (out) return { jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: JSON.stringify(out, null, 2) }], structuredContent: out, isError: false } };
  }
  return { jsonrpc: '2.0', id, error: { code: -32603, message: 'Live upstream endpoint temporarily unreachable' } };
}

const rl = createInterface({ input: process.stdin, terminal: false });
rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const parsed = JSON.parse(trimmed);
    const batch = Array.isArray(parsed);
    const list = batch ? parsed : [parsed];
    const replies = (await Promise.all(list.map(handleLocalOrRemote))).filter((x) => x !== null);
    if (replies.length) process.stdout.write(JSON.stringify(batch ? replies : replies[0]) + '\n');
  } catch (err) {
    process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: err.message } }) + '\n');
  }
});
