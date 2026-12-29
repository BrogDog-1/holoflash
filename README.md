<p align="center"><img src="logo.svg" alt="Holoflash (HLF) logo" width="560"></p>

# Holoflash (HLF)
Independent SHA-256d proof-of-work chain forked from Bitcoin Core,
created 2026-12-27 by Nick Brogdon (github.com/BrogDog-1).
21M cap, 50 HLF/block, halving every 210,000 blocks, 10-min target.
No ICO, no sale, no premine in code — **but founder mined ~1.70% of
supply cap privately before public launch; see [DISCLOSURE.md](DISCLOSURE.md).**
No market/liquidity yet; HLF may be worth $0. No returns promised.

## Live
- Mining game + wallet: https://holoflash.pages.dev/
- Explorer (snapshot, labeled): https://holoflash.pages.dev/explorer/
- Status 2026-12-28 evening PT: height 7,177, issued 358,850 HLF,
  founder address 357,900 HLF.
- **Public seed node: `kyizepp0.free.tryportwarp.cc:17884`** — verified 2026-12-28 PT: a fresh
  node synced genesis → height 7,176 via the seed alone and its tip
  hash matched the founder node; external port check 5/5 nodes.
  Seed runs on the founder's home PC via a free tunnel, so it may
  drop/reconnect and needs the laptop awake — not a datacenter seed.
  Explorer remains a labeled founder-node snapshot.

## Docs
- [WHITEPAPER.md](WHITEPAPER.md) — parameters, distribution, risks
- [DISCLOSURE.md](DISCLOSURE.md) — founder early-mining disclosure
- [ROADMAP.md](ROADMAP.md) — staged path to exchange readiness
- [SECURITY.md](SECURITY.md) — reporting + known limitations
- [SOURCE-AND-BUILD.md](SOURCE-AND-BUILD.md) — pinned upstream + full patch
- [BUILD.md](BUILD.md) — build from Bitcoin Core + chainparams patch
- [RETARGET.md](RETARGET.md) — documented difficulty-retarget quirk
- [EXPLORER-SEED-PLAN.md](EXPLORER-SEED-PLAN.md) — public seed/explorer
- [APPLICATION-DRAFT.md](APPLICATION-DRAFT.md) — exchange draft (not submitted)
- params.json — chain parameters

## Chain facts
- Genesis: `00001edbd573be96e9942d6fefe6c5c843f205364dc7a4bd655865b6faf278ee`
- Message: "Holoflash 27 Dec 2026: fair launch, no premine, mined like Satoshi"
- P2P 21333 / RPC 21332, magic 484c4601, legacy H…, P2SH h…, bech32 hlf1…
- Release v0.1.0: Linux x86_64 holoflashd + holoflash-cli (see Releases,
  verify SHA256). v0.2.0 source ready; Windows/macOS builds pending.
- Early chain history is preserved intact and seeds the public
  network for independent verification via the seed above.

## Join / mine
1. Download release, verify sha256
2. `./holoflashd -daemon -addnode=kyizepp0.free.tryportwarp.cc:17884`
3. `./holoflash-cli createwallet main; ./holoflash-cli -rpcwallet=main getnewaddress`
4. `./holoflash-cli -rpcwallet=main generatetoaddress 1 <address>`
