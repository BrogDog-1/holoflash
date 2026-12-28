# Difficulty Retarget — Documented Consensus Quirk

Measured on founder node, 2026-12-27:
- Genesis bits `0x1f00ffff` (~65,536 expected hashes/block, CPU-easy).
- Period 0: ~2.1 blocks/s. At height 2,016 difficulty jumped **~30x**
  (bits `1e0884d0`), not the usual max 4x. Cause: retarget
  multiplication overflows 256 bits at this very easy genesis target
  in the inherited Bitcoin Core retarget code.
- At height 4,032 retarget was a normal 4x (bits `1e022134`),
  confirming later retargets follow standard max-4x behavior.
- All nodes running this code compute identical targets — it is
  consensus, not a fork risk among current nodes. But it deviates
  from Bitcoin's intended 4x clamp and exchange technical review
  will flag it if undocumented.

## Decision required BEFORE public launch (founder)
A. **Keep + document** (preserves early chain/mined balance):
   add unit tests pinning retarget outputs at heights 2,016/4,032/…,
   document here + WHITEPAPER, disclose to exchanges.
B. **Fix + new genesis**: standard 4x clamp from the start, but the
   existing mined chain/balance is abandoned and mining restarts.
   Only before anyone else mines; requires new disclosure/repo update.

Default recommendation: A, if founder wants early history/balance
preserved (he has said preserve it). Do not change retarget code
after outside miners join — that forks the chain.
