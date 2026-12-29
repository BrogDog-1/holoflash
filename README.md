<p align="center"><img src="logo.svg" alt="Holoflash (HLF) logo" width="560"></p>

# Holoflash (HLF)
Independent SHA-256d proof-of-work chain forked from Bitcoin Core,
created 2026-12-27 by Nick Brogdon (github.com/BrogDog-1).
21M cap, 50 HLF/block, halving every 210,000 blocks, 10-min target.
No ICO, no sale, no premine in code — **but founder mined ~1.62% of
supply cap privately before public launch; see [DISCLOSURE.md](DISCLOSURE.md).**
No market/liquidity yet; HLF may be worth $0. No returns promised.

## Live
- Mining game + wallet: https://holoflash.pages.dev/
- Explorer (snapshot, labeled): https://holoflash.pages.dev/explorer/
- Status 2026-12-28: height 6,810, issued 340,500 HLF, founder
  address 339,500 HLF. Public seed node not reachable yet — the
  explorer is a founder-node snapshot, not independently synced.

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
- Early chain history is preserved intact and will seed the public
  network for independent verification once a seed is reachable.

## Join / mine (once seed is published)
1. Download release, verify sha256
2. `./holoflashd -daemon -addnode=<SEED>:21333`
3. `./holoflash-cli createwallet main; ./holoflash-cli -rpcwallet=main getnewaddress`
4. `./holoflash-cli -rpcwallet=main generatetoaddress 1 <address>`
