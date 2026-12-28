# Public Seed + Explorer Plan (free) — preserve early chain

**Non-negotiable:** the public network must sync the existing early
chain intact (genesis → founder-mined blocks → tip), so supply,
founder balance, and history are independently verifiable. Never
restart genesis to "clean up" history without founder's explicit
decision and a new disclosure.

## Seed node options (ranked, $0)
1. **Oracle Cloud Always Free** — ARM 2 OCPU/12GB (or AMD micros),
   200GB disk, 10TB egress, no end date. Card required at signup,
   not charged unless upgraded. Idle reclaim risk; ARM capacity
   scarce; needs aarch64 build (compile on VM, free).
   Founder must do signup himself (card) — Muse cannot.
2. **Home machine** — always-on PC/Raspberry Pi + port-forward
   21333 + free DDNS (DuckDNS). $0; home IP exposed.
3. Google e2-micro — IPv4 ~$3.65/mo, not truly $0; relay only.
This Muse VM has no public inbound port — cannot be the seed.

## Seed bring-up checklist
- [ ] Provision host; build holoflashd (BUILD.md); verify genesis hash
- [ ] Copy chain data (blocks/ + chainstate/) from founder node
      `nick-chain/` to seed **without wallet files** (seed needs no
      wallet/keys — never copy wallet.dat/backups to a public host)
- [ ] Run with `-listen=1 -port=21333`, RPC bound to localhost only,
      firewall: allow 21333/tcp inbound, deny RPC 21332 externally
- [ ] Verify from outside: fresh node `-addnode=<seed>:21333` syncs
      to founder tip height/hash; founder address balance matches
      DISCLOSURE.md
- [ ] Publish seed address in README; add 2nd/3rd seeds on separate
      hosts/networks; then DNS seeds / hardcoded seeds in chainparams
- [ ] Add checkpoints at agreed heights after public sync (new release)

## Explorer (free, self-hosted)
- Option A: btc-rpc-explorer (Node.js, talks to local holoflashd RPC,
  read-only) — simplest; point it at seed RPC via localhost/VPN only.
- Option B: esplora (Blockstream, heavier; needs electrs adaptation).
- Must show: height, tip hash, total supply issued, address lookup
  for founder address `HPqMM2k21gtfuy5XxT2RG6yNjCbu8kjAYp`, genesis.
- Host on same free VM behind HTTPS; rate-limit; no wallet keys on host.

## Blockers needing founder
Oracle/home-host choice + signup/port-forward; then Muse can do
build, chain copy (no wallet), config, and verification steps.
