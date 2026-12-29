# Holoflash (HLF) — Supply & Founder Disclosure
Updated 2026-12-28 evening PT (height 7,177). Keep this current;
refresh amount before any exchange application or public announcement.

## Plain facts
- Holoflash is a SHA-256d proof-of-work chain forked from Bitcoin Core.
  21,000,000 HLF max supply, 50 HLF/block initial reward, halving every
  210,000 blocks, 10-minute target block time, retarget every 2,016.
- Genesis (2026-12-27): hash
  `00001edbd573be96e9942d6fefe6c5c843f205364dc7a4bd655865b6faf278ee`,
  message "Holoflash 27 Dec 2026: fair launch, no premine, mined like
  Satoshi". Genesis reward is unspendable (Satoshi genesis script).
- **No ICO, no token sale, no premine allocation in code.** Every coin
  after genesis was created by the normal 50 HLF block reward.
- **Founder early mining (material disclosure):** before any public
  announcement, seed node, or explorer, the founder (Nick Brogdon,
  github.com/BrogDog-1) mined privately on one CPU node starting
  2026-12-27 evening PT, to mining address
  `HPqMM2k21gtfuy5XxT2RG6yNjCbu8kjAYp`, and mining continues.
  At height 7,177 (2026-12-28 evening PT): issued supply
  **358,850 HLF**; founder address holds **357,900 HLF** on-chain
  (~99.7% of issued supply, ~1.70% of the 21M cap). The remainder is
  essentially the mining-game pool wallet
  `HQdMjueGtxpL3B97Qjm5iQtNv4M1yJA6UC` (998.5 HLF, funded from the
  founder wallet) plus 1.5 HLF of game claims paid to the founder.
  Numbers: https://holoflash.pages.dev/explorer/ (snapshot exported
  from the founder node; see verifiability limit below).
- Because of that early private mining, describing HLF simply as
  "fair launch, no premine" is **not sufficient**. Accurate wording:
  "No premine in code and no sale; founder mined ~1.7% of supply cap
  privately before public launch — see DISCLOSURE.md."
- Founder intent / sell policy: **not yet stated by founder.** Before
  any listing application, founder must state hold/sell intentions,
  any lockup, and update this file. No return, price, or profit is
  promised to anyone. HLF has no market and may be worth $0.
- **Verifiability:** public seed `kyizepp0.free.tryportwarp.cc:17884` published
  2026-12-28 PT after verification: a fresh node synced genesis →
  height 7,176 via the seed alone and its tip hash matched the
  founder node (external port check 5/5). Anyone can now sync and
  check these balances. Limits: the seed runs on the founder's home
  PC via a free tunnel (may drop/reconnect, laptop must stay awake),
  and the explorer is still a labeled founder-node snapshot, not
  served live from the seed.
- No other insider allocations, admin keys, alert keys, or freeze/
  mint controls exist in the chain parameters (see params.json and
  holoflash-full.patch).
