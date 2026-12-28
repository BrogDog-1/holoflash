<p align="center"><img src="logo.svg" alt="Holoflash (HLF) logo" width="560"></p>

# Holoflash (HLF) — Public Launch Pack
Prepared 2026-12-27. $0 spent. Nothing public yet — blockers at bottom.

## Chain facts
- Fair launch, no premine, SHA-256d, 21M cap, 50 HLF/block, halving 210k, 10-min blocks
- Genesis: 00001edbd573be96e9942d6fefe6c5c843f205364dc7a4bd655865b6faf278ee
- Message: "Holoflash 27 Dec 2026: fair launch, no premine, mined like Satoshi"
- P2P 21333 / RPC 21332, magic 484c4601, legacy H…, P2SH h…, bech32 hlf1…
- Private 2-node test passed: mined 101, sent 10 HLF, confirmed height 102

## Artifacts ready
- holoflash-chainparams.patch — the only source changes vs Bitcoin Core (2 files)
- holoflash-linux-x86_64.tar.gz — holoflashd + holoflash-cli (9.1 MB)
- SHA256SUMS — checksums for both

## How anyone joins (once seed exists)
1. Download release, verify sha256
2. ./holoflashd -daemon -addnode=<SEED_IP>:21333
3. ./holoflash-cli createwallet main; getnewaddress
4. Mine: ./holoflash-cli -rpcwallet=main generatetoaddress 1 <address>
   (early difficulty CPU-mineable; ASICs will dominate if hashpower arrives)

## Free seed node options (ranked)
1. **Oracle Cloud Always Free** — best: ARM 2 OCPU/12GB or 2 AMD micros,
   200GB disk, 10TB egress, no end date. Card required at signup, not
   charged unless upgraded. Idle VMs can be reclaimed; ARM capacity scarce.
   Note: ARM needs aarch64 build (compile on the VM, free).
2. **Home machine** — any always-on PC/Raspberry Pi + router port-forward
   21333 + free DDNS (DuckDNS). $0, full control, home IP exposed.
3. **Google Cloud e2-micro Always Free** — 1GB RAM, 30GB, 1GB egress,
   3 US regions. Public IPv4 costs ~$3.65/mo (not $0) unless IPv6-only.
   Mining on free trial prohibited; seed relay only.
4. This Muse VM — NOT suitable: no public inbound port for strangers.

## GitHub status
- OAuth connected as BrogDog-1. Repo creation via connector: 403
  "Resource not accessible by integration" (retried 2026-12-27).
- Fix: Nick opens https://github.com/apps/meta-muse-ai/installations/new
  selects All repositories (or creates public repo "holoflash" at
  github.com/new and selects it), then Muse can push source+release.
- Full source is 249MB tree; push = patch + build instructions is enough
  for reproducibility, or fork bitcoin/bitcoin then apply patch.

## Announcement draft (do not post until seed live)
"Holoflash (HLF) — fair-launch proof-of-work chain, forked from Bitcoin
Core. No premine, no ICO, no promises. 21M cap, 50 HLF/block, SHA-256d.
Genesis mined 27 Dec 2026. Source + binaries: <repo>. Seed: <ip>:21333.
Mine it or ignore it — same rules for everyone, like Satoshi."

## Blockers / Nick steps
1. GitHub repo access (above) — 1 tap
2. Seed: Oracle signup (card) OR home machine port-forward
3. Then: push repo, publish release, start seed, announce
Adoption reality: miners/users/exchanges decide value; most forks ~$0.
