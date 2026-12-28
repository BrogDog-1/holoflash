# Building Holoflash from source (reproducibility)

Holoflash = Bitcoin Core upstream + `holoflash-chainparams.patch`
(only 2 files changed: `src/kernel/chainparams.cpp`,
`src/common/args.cpp` — genesis, magic, ports, prefixes, bech32 HRP,
datadir `.holoflash`, no seeds/checkpoints/alert keys, buried
deployments at height 0, powLimit matching genesis bits).

## Steps (Linux)
1. Clone Bitcoin Core: `git clone https://github.com/bitcoin/bitcoin`
   (the founder build used a shallow clone, version string
   "Bitcoin Core v32.99 dirty" — cosmetic rename pending; pin the
   exact upstream commit in the repo before any exchange application).
2. `git apply holoflash-chainparams.patch`
3. Build per upstream docs (CMake; deps: boost, libevent, sqlite3):
   `cmake -B build && cmake --build build -j2`
   Binaries: `build/bin/bitcoind` / `bitcoin-cli`, distributed as
   `holoflashd` / `holoflash-cli` in release v0.1.0.
4. Verify genesis: start `./holoflashd -daemon`, then
   `./holoflash-cli getblockhash 0` must equal
   `00001edbd573be96e9942d6fefe6c5c843f205364dc7a4bd655865b6faf278ee`.
5. Join network (once seed published):
   `./holoflashd -daemon -addnode=<SEED>:21333`
   Mine: `./holoflash-cli createwallet main`,
   `./holoflash-cli -rpcwallet=main generatetoaddress 1 <address>`.

## Pending readiness items
- [ ] Publish clean full source tree (or pinned upstream commit + patch)
- [ ] CI: unit/functional tests on every push (GitHub Actions, free)
- [ ] Rename version strings/help text from Bitcoin Core to Holoflash
- [ ] Reproducible builds + signed checksums; Windows/macOS builds
- [ ] Tagged releases with SHA256SUMS (v0.1.0 Linux done)
