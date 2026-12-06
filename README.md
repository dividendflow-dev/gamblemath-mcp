# GambleMath & ZeroIllusion MCP Server (`org.gamblemath/quant-lab` v2.0.0)

[![Official MCP Registry](https://img.shields.io/badge/MCP%20Registry-org.gamblemath%2Fquant--lab-10b981)](https://registry.modelcontextprotocol.io/v0.1/servers?search=gamblemath)
[![Glama Directory](https://img.shields.io/badge/Glama-MCP%20Directory-0ea5e9)](https://glama.ai/mcp/servers)
[![Protocol](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%26%20stdio-22c55e)](https://modelcontextprotocol.io)
[![License: CC BY 4.0 / MIT](https://img.shields.io/badge/License-CC%20BY%204.0%20%2F%20MIT-blue)](https://creativecommons.org/licenses/by/4.0/)

Public, read-only, zero-API-key **Model Context Protocol (MCP)** server powering **[GambleMath](https://gamblemath.org/developers)** and the **[ZeroIllusion Research Consortium](https://gamblemath.org/zero-illusion)**:

- **Endpoint (Streamable HTTP):** `https://gamblemath.org/mcp` (stateless JSON-RPC 2.0 + batching, CORS enabled, no auth)
- **Discovery Card:** `https://gamblemath.org/.well-known/mcp.json`
- **Registry Auth Proof:** `https://gamblemath.org/.well-known/mcp-registry-auth`
- **Developer Docs (6 Languages):** `https://gamblemath.org/developers`

## 16 Read-Only Tools

| Tool | Category | Function |
|---|---|---|
| `audit_slot_rtp` | Slot Math | Studio RTP settings, live GB/SE casino readings, max win & half-life across 4,362 slots |
| `search_slots` | Slot Math | Search 4,362 slots by title, studio, min RTP & audited multi-tier status |
| `compare_jurisdiction_rtp` | Extraction Economics | Study ZI-01: 171 GB vs SE paired slots (up to 3.71x edge) & 43 overnight downward cuts |
| `simulate_bonus_ev` | Bonus Math | Closed-form Cash EV ($), expected drain & wagering completion probability |
| `audit_parlay_and_cashout` | Sportsbook & Media | Compounded parlay hold (1-15 legs), SGP correlation, cash-out equity & streamer binomial rarity |
| `lookup_ukgc_domain` | Regulatory Audit | UKGC register status, roast degrees, Consortium 5-check score & ghost-licence flags |
| `scan_casino_terms` | Legal Sociology | Deterministic clause scanner + Study ZI-03 benchmarks across 695 documents |
| `check_retired_domain_funnel` | Infrastructure | Study ZI-04: 715 inactive UKGC endpoints & 528 non-register UK-traffic sites (non-linking) |
| `list_regulatory_sanctions` | Enforcement | UKGC enforcement actions search & penalty deterrence hours against group revenue |
| `get_consortium_audit_board` | Bicameral Audit | Live 5-point technical safety scores across 18 watched casinos + SVG badge URLs |
| `simulate_ldw_and_chasing` | CCID Neurobiology | LDW false prediction-error simulator (71.7%) & 400-session chasing ruin curve (10.5x faster) |
| `screen_gambling_pathway` | Clinical Triage | Stateless Blaszczynski & Nower 3-Pathway profiler + NICE NG248 suicide & medication alerts |
| `calculate_urge_and_shock` | Acute Protection | Deposit work-hours check, 15-min urge wave pacer, clean-days savings & helplines |
| `list_zero_illusion_monographs` | Open Science | Browse/search ZI-M01..ZI-M10 + daily D1 monographs across 6 languages |
| `get_zero_illusion_monograph` | Open Science | Fetch complete multi-chapter Markdown monograph, equations, evidence table & DOIs |
| `get_zero_illusion_research_bundle` | Open Science | Full synthesis of CCID Treatise, Extraction Sociology, 6 Playbooks & 20+ bibliography |

## 8 URI Resources & 6 Workflow Prompts
- **Resources (`gamblemath://`):** `study-bundle.json`, `arbitrage.csv`, `contracts.csv`, `funnel.csv`, `consortium-audit.csv`, `monographs.json`, `ccid-treatise`, `extraction-sociology`
- **Prompts:** `audit_casino_safety`, `verify_slot_and_rtp_arbitrage`, `deconstruct_parlay_or_stream`, `analyze_extraction_sociology`, `clinical_nice_ng248_triage`, `nocturnal_urge_intervention`

## Connect in Any Client

### Streamable HTTP (Claude Connectors, ChatGPT, Cursor, Cline, VS Code)
```json
{
  "mcpServers": {
    "gamblemath": {
      "type": "http",
      "url": "https://gamblemath.org/mcp"
    }
  }
}
```

### Local stdio Bridge
```json
{
  "mcpServers": {
    "gamblemath": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://gamblemath.org/mcp"]
    }
  }
}
```
