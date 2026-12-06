# GambleMath & ZeroIllusion MCP Server - Master 2026 Distribution & Syndication Pack

- **Remote Endpoint (Streamable HTTP):** `https://gamblemath.org/mcp` (stateless JSON-RPC 2.0 + batching, CORS enabled, no auth)
- **Official MCP Registry ID:** `org.gamblemath/quant-lab` (v`2.0.0`)
- **HTTP Domain Auth Proof:** `https://gamblemath.org/.well-known/mcp-registry-auth` (Ed25519 key matching DNS TXT on `gamblemath.org`)
- **MCP Discovery Card:** `https://gamblemath.org/.well-known/mcp.json` and `https://gamblemath.org/.well-known/mcp/server-card.json`
- **Glama Ownership Endpoint:** `https://gamblemath.org/.well-known/glama.json`
- **GitHub Open-Source Package (stdio + HTTP + Docker):** `https://github.com/dividendflow-dev/gamblemath-mcp`
- **Developer Portal (6 Languages):** `https://gamblemath.org/developers`
- **OpenAPI 3.1 & CSVs:** `https://gamblemath.org/openapi.json` · `https://gamblemath.org/api/dataset.csv` · `https://gamblemath.org/api/zero-illusion-study.json`

---

## 1. Capabilities Summary (16 Tools · 8 URI Resources · 6 Prompts)

### 16 Read-Only Tools (`readOnlyHint: true`)
| # | Tool Name | Domain Coverage |
|---|---|---|
| 1 | `audit_slot_rtp` | Studio certified RTP tiers, live GB/SE variance readings, max win & half-life across 4,362 slots |
| 2 | `search_slots` | Full catalog search by title, game studio, minimum RTP & audited tier status |
| 3 | `compare_jurisdiction_rtp` | Study ZI-01 cross-border GB vs. SE slot RTP arbitrage (171 paired titles) & 43 overnight cuts |
| 4 | `simulate_bonus_ev` | Closed-form Cash EV ($), wagering drain & bust/completion odds |
| 5 | `audit_parlay_and_cashout` | Multi-leg parlay hold compounding (1-15 legs), SGP tax, Early Cash-Out fairness & streamer binomial rarity |
| 6 | `lookup_ukgc_domain` | UKGC register status, Roast charge degrees, Consortium 5-point technical safety check & ghost licence check |
| 7 | `scan_casino_terms` | Deterministic T&C clause scanner + Study ZI-03 legal corpus benchmarks across 695 documents |
| 8 | `check_retired_domain_funnel` | Study ZI-04 telemetry across 715 inactive UKGC endpoints & 528 non-register UK-traffic domains |
| 9 | `list_regulatory_sanctions` | UKGC enforcement decisions search + corporate revenue deterrence hours (`fineClock`) |
| 10 | `get_consortium_audit_board` | Live 5-point Bicameral Consortium leaderboard across 18 watched casinos + SVG badge URLs |
| 11 | `simulate_ldw_and_chasing` | ZeroIllusion CCID Lab: 71.7% LDW false prediction error & 10.5x chasing ruin compression |
| 12 | `screen_gambling_pathway` | Stateless Blaszczynski & Nower 3-Pathway profiler + NICE NG248 suicide (§1.1.11) & medication (§1.1.22) alerts |
| 13 | `calculate_urge_and_shock` | Deposit shock check, 15-min urge wave pacer, clean-days savings & verified country helplines |
| 14 | `list_zero_illusion_monographs` | Browse/search ZI-M01..ZI-M10 + daily D1 monographs in 6 languages (`en/de/fr/es/pt/ru`) |
| 15 | `get_zero_illusion_monograph` | Full multi-chapter Markdown text, equations, live empirical table, protocol & DOIs |
| 16 | `get_zero_illusion_research_bundle` | Complete CC BY 4.0 research package: CCID Treatise, Extraction Sociology, 6 Playbooks & 20+ bibliography |

---

## 2. Official MCP Registry & Aggregator Distribution Pipeline (2026 Verified)

### Tier 1: Upstream Canonical Registry (Feeds Glama Connectors, PulseMCP, AgentAtlas, GitHub Registry)
```bash
mcp-publisher login http --domain gamblemath.org --private-key <32-byte-ed25519-hex>
mcp-publisher validate
mcp-publisher publish
# Verify:
curl -s "https://registry.modelcontextprotocol.io/v0.1/servers?search=org.gamblemath"
```
Every bump requires incrementing `"version"` in `server.json` + `MCP_VERSION` in `src/mcp.ts`.

### Tier 2: Automated & GitHub-Indexed Directories
| Platform | URL | Integration Method & Status |
|---|---|---|
| **Official MCP Registry** | `https://registry.modelcontextprotocol.io` | Direct CLI publish (`org.gamblemath/quant-lab` v`2.0.0`, HTTP/DNS Ed25519 verified) |
| **Glama Connectors** | `https://glama.ai/mcp/connectors` | Auto-syncs Streamable HTTP servers hourly from Official MCP Registry; claim via `/.well-known/glama.json` |
| **Glama Open-Source Servers** | `https://glama.ai/mcp/servers` | Public repo `dividendflow-dev/gamblemath-mcp` with standalone `src/index.ts`, real `Dockerfile` (no `mcp-remote`) & `glama.json` |
| **PulseMCP** | `https://www.pulsemcp.com` | Direct submission paused in late 2026; ingests automatically from Official MCP Registry |
| **LobeHub MCP Marketplace** | `https://lobehub.com/mcp` | Free GitHub-authenticated publish from `dividendflow-dev/gamblemath-mcp` (dofollow outbound links) |
| **Cline MCP Marketplace** | `https://github.com/cline/marketplace` | Open PR adding `registry/mcps/gamblemath-mcp/entry.json` against schema |
| **Awesome MCP Servers (punkpeye)** | `https://github.com/punkpeye/awesome-mcp-servers` | PR under Finance/Data & Remote Servers once Glama score badge is green |
| **Awesome MCP Servers (wong2 / appcypher)** | `https://mcpservers.org/submit` · GitHub PR | Submit repo + Streamable HTTP endpoint (`https://gamblemath.org/mcp`) |
| **mcp.so** | `https://mcp.so/submit` | Submit `https://github.com/dividendflow-dev/gamblemath-mcp` + `https://gamblemath.org/mcp` |
| **Cursor Marketplace & cursor.directory** | `https://cursor.com/marketplace/publish` · `https://cursor.directory` | Submit public repo with `.mcp.json` + MIT/CC-BY package |
| **MCP Market** | `https://mcpmarket.com` | Submit GitHub repository & hosted Streamable HTTP endpoint |
| **Smithery** | `https://smithery.ai` | Proxy & self-publish CLI discontinued Oct 31, 2026; legacy `server.smithery.ai` retired |

### Tier 3: First-Party AI Platforms (Owner Identity / Workspace Plan Gates)
- **Claude Connectors Directory** (`https://claude.ai/directory/manage`): Connect `https://gamblemath.org/mcp` (no OAuth/key needed; 16 tools with `readOnlyHint: true`). Requires Team/Enterprise/paid Claude plan.
- **ChatGPT Apps / Developer MCP** (`chatgpt.com`): Add `https://gamblemath.org/mcp` as read-only connector (`/.well-known/mcp.json` ready).
- **VS Code / Copilot / Windsurf / Claude Code**:
  - `claude mcp add gamblemath --transport http https://gamblemath.org/mcp`
  - Or stdio bridge: `npx -y mcp-remote https://gamblemath.org/mcp`
