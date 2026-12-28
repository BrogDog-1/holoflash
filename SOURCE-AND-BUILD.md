# Holoflash source & reproducible build

Holoflash is a fork of Bitcoin Core (MIT). The complete fork diff is
`holoflash-full.patch` (4 files) applied to a **pinned** upstream commit.
That patch + pin is the full source definition — anyone can reproduce
the exact tree; no other local changes exist.

- Upstream: https://github.com/bitcoin/bitcoin
- Pinned commit: `9d9b97ec4d1c546455f184a86639e933fc8b63d0`
  (2026-12-27, merge of bitcoin/bitcoin#37350)
- Patch files:
  - `src/kernel/chainparams.cpp` — genesis, magic `484c4601`, P2P 21333,
    address prefixes (`H…`, bech32 `hlf`), no seeds/checkpoints/alert
    keys, buried deployments at height 0, powLimit = genesis bits.
  - `src/chainparamsbase.cpp` — RPC port **21332** (was Bitcoin 8332;
    docs previously claimed 21332 before code matched — fixed).
  - `src/common/args.cpp` — datadir `.holoflash` / `Holoflash`,
    config file `holoflash.conf` (rename `bitcoin.conf` if migrating).
  - `CMakeLists.txt` — client name **Holoflash**, version **0.2.0**,
    homepage/bugreport point at this repo. Copyright attribution to
    Bitcoin Core developers is retained in source headers/license.
- Consensus unchanged by the rename/RPC/config changes: genesis
  `00001edbd573be96e9942d6fefe6c5c843f205364dc7a4bd655865b6faf278ee`,
  21M cap, 50 HLF/block, halving 210,000, SHA-256d, 10-min target.
  Existing chain/wallet remain valid; early history is preserved.

## Build (Linux)
```sh
sudo apt-get install build-essential cmake pkg-config \
  libboost-dev libevent-dev libsqlite3-dev python3
git clone https://github.com/bitcoin/bitcoin holoflash-src
cd holoflash-src
git checkout 9d9b97ec4d1c546455f184a86639e933fc8b63d0
git apply /path/to/holoflash-full.patch
cmake -B build -DCMAKE_BUILD_TYPE=Release -DBUILD_GUI=OFF \
  -DBUILD_TESTS=ON -DBUILD_BENCH=OFF -DWITH_ZMQ=OFF -DENABLE_IPC=OFF
cmake --build build -j2
./build/bin/bitcoind --version   # must say "Holoflash version 0.2.0"
```
Binaries keep upstream filenames (`bitcoind`/`bitcoin-cli`) in the build
tree; releases ship them as `holoflashd`/`holoflash-cli`.

## Verify
```sh
./build/bin/bitcoind -datadir=/tmp/hlf-check -daemon
./build/bin/bitcoin-cli -datadir=/tmp/hlf-check getblockhash 0
# 00001edbd573be96e9942d6fefe6c5c843f205364dc7a4bd655865b6faf278ee
./build/bin/bitcoin-cli -datadir=/tmp/hlf-check stop
./build/test/test_bitcoin --run_test=pow_tests,amount_tests
```

## CI
`.github/workflows/ci.yml` (free GitHub Actions) builds from the pin +
patch on every push, checks the version string, runs pow/amount unit
tests, and runs a throwaway 2-node genesis/sync smoke test. It never
touches the founder chain or wallet and publishes nothing.

## Still pending (honest)
- [ ] Push patch + CI + explorer prep to GitHub and watch first CI run
- [ ] Tagged v0.2.0 release with SHA256SUMS (after CI green)
- [ ] Windows/macOS builds; signed/reproducible (Guix) builds
- [ ] Full-source mirror repo (optional; pin+patch already reproduces)
- [ ] Public seed + explorer (blocked on seed host — see explorer/)
- [ ] Independent audit, legal/securities review, users/liquidity
      (Coinbase blockers; not fixable by code alone)
