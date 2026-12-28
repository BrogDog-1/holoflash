# Security Policy — Holoflash (HLF)

## Reporting a vulnerability
Report privately via GitHub: open a private security advisory on
https://github.com/BrogDog-1/holoflash (Security tab) or contact the
maintainer through that account. Do not post exploitable details
publicly before a fix is available. No bug bounty is offered; HLF
has no market value guarantee and no security budget.

## Scope / known limitations (honest)
- Fork of Bitcoin Core with minimal chainparams changes (2 files; see
  holoflash-chainparams.patch). Upstream Bitcoin Core security model
  applies, but this fork has **not** had an independent audit.
- Network is currently tiny / private: one founder miner = 100% of
  hashpower, so a 51% attack is trivial until outside miners join.
  Do not treat confirmations as strong settlement security yet.
- Difficulty retarget quirk: first retarget (height 2,016) jumped
  ~30x instead of the usual max 4x because the retarget multiplication
  overflows 256 bits at the very easy genesis target. All nodes running
  this code agree (it is consensus), later retargets behaved as normal
  4x max (verified at height 4,032). This must be documented/tested —
  or fixed with a new genesis — before public launch; changing it
  after others mine would fork the chain. See RETARGET.md.
- No admin/alert keys, no checkpoints, no DNS seeds yet.
- Wallet backup files are bearer instruments: anyone with a backup
  can spend the coins. Encrypt wallets, keep offline backups.
- Version strings in v0.1.0 binaries still say Bitcoin Core
  (cosmetic rename pending) — verify downloads by SHA256SUMS only
  from the official GitHub release.

## Supported versions
Only the latest tagged release on github.com/BrogDog-1/holoflash.
