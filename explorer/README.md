# Holoflash block explorer — prep (not deployed)

Goal: public, read-only explorer so anyone can verify supply, founder
balance, and early history. Blocked only on a public seed host
(Oracle Always Free or home PC) — everything here is ready to run there.

## Design (free, open-source)
- Node: `holoflashd` on the seed host, synced from the founder chain
  copy **without any wallet** (blocks + chainstate only). This preserves
  early history exactly; the founder wallet never goes on the seed.
- Explorer: btc-rpc-explorer (MIT, Node.js) talking to the node's RPC
  on localhost only. RPC port 21332 must NOT be exposed publicly;
  only P2P 21333 and the explorer HTTP port (behind a reverse proxy /
  HTTPS) are public.
- Address pages will show founder address
  HPqMM2k21gtfuy5XxT2RG6yNjCbu8kjAYp balance — that is intended
  (disclosure), not a leak. No private keys on the host.

## Files
- `holoflash-seed.conf.example` — node config for the seed host
  (txindex + blockfilterindex on for explorer queries).
- `btc-rpc-explorer.env.example` — explorer env (no secrets; RPC
  cookie auth from the node datadir).
- `docker-compose.yml` — optional containerised explorer; node runs
  on host so chain data survives container rebuilds.

## Bring-up checklist (on seed host, once it exists)
1. Copy founder `blocks/` + `chainstate/` (NO wallet) to seed datadir.
2. Start node with seed config; verify `getblockhash 0` =
   00001edbd573be96e9942d6fefe6c5c843f205364dc7a4bd655865b6faf278ee
   and height matches founder chain at copy time.
3. Open firewall: 21333/tcp (P2P) + 443 (explorer). NOT 21332.
4. Start explorer; verify genesis block, height, founder address
   balance, and a known coinbase tx render correctly.
5. Publish seed `host:21333` + explorer URL in repo README/LAUNCH;
   add hardcoded seed to chainparams in next release.
6. Checkpoint: after public sync, add a checkpoint at a buried height
   in the following release (never rewrite early history).

## Honest limits
- One seed = single point of failure; need 2–3 on separate networks
  before any exchange application.
- Explorer shows the chain; it does not create users, liquidity, or
  value. Coinbase still needs demand/audit/legal (see readiness doc).
