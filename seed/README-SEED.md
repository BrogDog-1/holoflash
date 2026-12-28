# Holoflash seed node — Nick's home PC (Ubuntu/WSL)

Chain snapshot taken 2026-12-28, height **6,576**.
Tip: `0000005e633ea87e212723119d88d8dfa58b2119de87e3986805ba65a701d98a`
Genesis: `00001edbd573be96e9942d6fefe6c5c843f205364dc7a4bd655865b6faf278ee`

**No wallet in this package.** Only `blocks/` + `chainstate/` +
config. Never copy `wallet.dat` or any wallet backup onto the seed.

## 1. Install (in Ubuntu)
Binaries are already in your Ubuntu home (`~/holoflashd`,
`~/holoflash-cli` from the v0.1.0 release). The chain tar is in
this repo base64-encoded (the GitHub connector pushes text only).
In Ubuntu, one paste downloads, decodes, unpacks, and starts it:

```
curl -L https://raw.githubusercontent.com/BrogDog-1/holoflash/main/seed/holoflash-seed-chain.tar.gz.b64 | base64 -d > ~/holoflash-seed-chain.tar.gz && tar xzf ~/holoflash-seed-chain.tar.gz -C ~ && ~/holoflash-seed/start-seed.sh
```

Optional checksum check before unpacking:
`sha256sum ~/holoflash-seed-chain.tar.gz` must print
`51fa4aa01616492fb9f4e664ec796acff47da2d11a7c2c391c24def203f5051a`
(see `SHA256SUMS.txt` in this folder).

Verify:
```
~/holoflash-cli -datadir=~/holoflash-seed -conf=holoflash.conf getblockcount
~/holoflash-cli -datadir=~/holoflash-seed -conf=holoflash.conf getblockhash 0
```
Height should be 6576 (higher once it syncs with the founder node),
genesis hash must match the one above.

Stop it with:
```
~/holoflash-cli -datadir=~/holoflash-seed -conf=holoflash.conf stop
```

## 2. Windows: forward 21333 into WSL
WSL has its own IP. In Ubuntu run `hostname -I` and note it
(e.g. 172.x.x.x). Then open **PowerShell as Administrator** in
Windows and run (replace `<WSL_IP>`):

```
netsh interface portproxy add v4tov4 listenport=21333 listenaddress=0.0.0.0 connectport=21333 connectaddress=<WSL_IP>
New-NetFirewallRule -DisplayName "Holoflash seed 21333" -Direction Inbound -Protocol TCP -LocalPort 21333 -Action Allow
```

WSL IP changes after a reboot. If the seed stops being reachable,
delete the old rule and re-add with the new IP:
```
netsh interface portproxy delete v4tov4 listenport=21333 listenaddress=0.0.0.0
```

## 3. Router: forward 21333 to the PC
In Windows run `ipconfig`: note the PC's IPv4 address and the
Default Gateway. Open `http://<gateway>` in a browser, log in to
the router, and add a port-forward rule:
**TCP 21333 → PC's IPv4 address, port 21333.**
Reserve that IPv4 for the PC in the router's DHCP settings so it
doesn't change. **Never forward 21332** (RPC — localhost only).

If the router's WAN/internet IP starts with 100.64–100.127, or
differs from your public IP (search "what is my IP"), you're behind
CGNAT and port-forwarding won't work — tell Muse, we'd use the
Oracle free host instead.

Optional but recommended: free DuckDNS name (duckdns.org) pointing
at your public IP, so the seed address doesn't change when your
ISP rotates your IP.

## 4. Connect + verify
Tell Muse your public IP (or DuckDNS name). Muse will connect the
founder node outbound to `<your-ip>:21333` — that's what keeps
your seed synced with new blocks and preserves the early chain.
Then check in Ubuntu:
```
~/holoflash-cli -datadir=~/holoflash-seed -conf=holoflash.conf getconnectioncount
~/holoflash-cli -datadir=~/holoflash-seed -conf=holoflash.conf getblockcount
```
Connections ≥ 1 and height climbing past 6576 = seed is live.
Anyone can then join with `-addnode=<your-ip>:21333`.

## 5. Keep it alive
Laptop plugged in, Windows sleep set to Never (plugged in), node
left running. Explorer comes next on this same PC — `txindex=1`
is already on in the config, RPC stays localhost-only.
