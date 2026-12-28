// Holoflash client-side wallet. Private keys are generated and kept ONLY
// on the player's device. The game server only ever receives the address.
// Encrypted backup: PBKDF2-SHA256 (310k) + AES-256-GCM via WebCrypto;
// the passphrase never leaves the device either.
(function (global) {
  'use strict';
  // ---- Holoflash network params (chainparams) ----
  var PARAMS = { pubkeyPrefix: 40, scriptPrefix: 100, wifPrefix: 168, bech32Hrp: 'hlf' };

  // ---- byte helpers ----
  function hex(bytes) { return Array.from(bytes, function (b) { return b.toString(16).padStart(2, '0'); }).join(''); }
  function unhex(s) { var a = new Uint8Array(s.length / 2); for (var i = 0; i < a.length; i++) a[i] = parseInt(s.substr(i * 2, 2), 16); return a; }
  function concat() { var n = 0, i; for (i = 0; i < arguments.length; i++) n += arguments[i].length;
    var out = new Uint8Array(n), o = 0;
    for (i = 0; i < arguments.length; i++) { out.set(arguments[i], o); o += arguments[i].length; } return out; }
  function b64(bytes) { var s = ''; bytes.forEach(function (b) { s += String.fromCharCode(b); }); return btoa(s); }
  function unb64(s) { var bin = atob(s), a = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return a; }

  // ---- SHA-256 (pure JS, byte input) ----
  var K256 = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  function sha256(bytes) {
    function rr(v, a) { return (v >>> a) | (v << (32 - a)); }
    var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var msg = Array.from(bytes), bitLen = msg.length * 8;
    msg.push(0x80); while (msg.length % 64 !== 56) msg.push(0);
    msg.push(0,0,0,0,(bitLen>>>24)&255,(bitLen>>>16)&255,(bitLen>>>8)&255,bitLen&255);
    var w = new Array(64);
    for (var b = 0; b < msg.length; b += 64) {
      var t;
      for (t = 0; t < 16; t++) w[t] = (msg[b+t*4]<<24)|(msg[b+t*4+1]<<16)|(msg[b+t*4+2]<<8)|msg[b+t*4+3];
      for (t = 16; t < 64; t++) { var s0 = rr(w[t-15],7)^rr(w[t-15],18)^(w[t-15]>>>3),
        s1 = rr(w[t-2],17)^rr(w[t-2],19)^(w[t-2]>>>10); w[t] = (w[t-16]+s0+w[t-7]+s1)|0; }
      var a=H[0],bb=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
      for (t = 0; t < 64; t++) {
        var S1 = rr(e,6)^rr(e,11)^rr(e,25), ch = (e&f)^(~e&g), t1 = (h+S1+ch+K256[t]+w[t])|0,
            S0 = rr(a,2)^rr(a,13)^rr(a,22), mj = (a&bb)^(a&c)^(bb&c), t2 = (S0+mj)|0;
        h=g;g=f;f=e;e=(d+t1)|0;d=c;c=bb;bb=a;a=(t1+t2)|0;
      }
      H = [(H[0]+a)|0,(H[1]+bb)|0,(H[2]+c)|0,(H[3]+d)|0,(H[4]+e)|0,(H[5]+f)|0,(H[6]+g)|0,(H[7]+h)|0];
    }
    var out = new Uint8Array(32);
    H.forEach(function (x, i) { out[i*4]=(x>>>24)&255; out[i*4+1]=(x>>>16)&255; out[i*4+2]=(x>>>8)&255; out[i*4+3]=x&255; });
    return out;
  }

  // ---- RIPEMD-160 (pure JS) ----
  function ripemd160(bytes) {
    var rl = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,7,4,13,1,10,6,15,3,12,0,9,5,2,14,11,8,
              3,10,14,4,9,15,8,1,2,7,0,6,13,11,5,12,1,9,11,10,0,8,12,4,13,3,7,15,14,5,6,2,
              4,0,5,9,7,12,2,10,14,1,3,8,11,6,15,13];
    var rr2 = [5,14,7,0,9,2,11,4,13,6,15,8,1,10,3,12,6,11,3,7,0,13,5,10,14,15,8,12,4,9,1,2,
               15,5,1,3,7,14,6,9,11,8,12,2,10,0,4,13,8,6,4,1,3,11,15,0,5,12,2,13,9,7,10,14,
               12,15,10,4,1,5,8,7,6,2,13,14,0,3,9,11];
    var sl = [11,14,15,12,5,8,7,9,11,13,14,15,6,7,9,8,7,6,8,13,11,9,7,15,7,12,15,9,11,7,13,12,
              11,13,6,7,14,9,13,15,14,8,13,6,5,12,7,5,11,12,14,15,14,15,9,8,9,14,5,6,8,6,5,12,
              9,15,5,11,6,8,13,12,5,12,13,14,11,8,5,6];
    var sr = [8,9,9,11,13,15,15,5,7,7,8,11,14,14,12,6,9,13,15,7,12,8,9,11,7,7,12,7,6,15,13,11,
              9,7,15,11,8,6,6,14,12,13,5,14,13,13,7,5,15,5,8,11,14,14,6,14,6,9,12,9,12,5,15,8,
              8,5,12,9,12,5,14,6,8,13,6,5,15,13,11,11];
    var Kl = [0x00000000,0x5a827999,0x6ed9eba1,0x8f1bbcdc,0xa953fd4e];
    var Kr = [0x50a28be6,0x5c4dd124,0x6d703ef3,0x7a6d76e9,0x00000000];
    function f(j, x, y, z) {
      if (j < 16) return x ^ y ^ z;
      if (j < 32) return (x & y) | (~x & z);
      if (j < 48) return (x | ~y) ^ z;
      if (j < 64) return (x & z) | (y & ~z);
      return x ^ (y | ~z);
    }
    function rol(x, n) { return (x << n) | (x >>> (32 - n)); }
    var msg = Array.from(bytes), bitLen = msg.length * 8;
    msg.push(0x80); while (msg.length % 64 !== 56) msg.push(0);
    msg.push(bitLen&255,(bitLen>>>8)&255,(bitLen>>>16)&255,(bitLen>>>24)&255,0,0,0,0);
    var h0=0x67452301,h1=0xefcdab89,h2=0x98badcfe,h3=0x10325476,h4=0xc3d2e1f0;
    for (var b = 0; b < msg.length; b += 64) {
      var X = [];
      for (var i = 0; i < 16; i++)
        X[i] = msg[b+i*4] | (msg[b+i*4+1]<<8) | (msg[b+i*4+2]<<16) | (msg[b+i*4+3]<<24);
      var al=h0,bl=h1,cl=h2,dl=h3,el=h4, ar=h0,br=h1,cr=h2,dr=h3,er=h4;
      for (var j = 0; j < 80; j++) {
        var tl = (rol((al + f(j,bl,cl,dl) + X[rl[j]] + Kl[(j/16)|0])|0, sl[j]) + el)|0;
        al=el; el=dl; dl=rol(cl,10); cl=bl; bl=tl;
        var tr = (rol((ar + f(79-j,br,cr,dr) + X[rr2[j]] + Kr[(j/16)|0])|0, sr[j]) + er)|0;
        ar=er; er=dr; dr=rol(cr,10); cr=br; br=tr;
      }
      var t = (h1 + cl + dr)|0;
      h1 = (h2 + dl + er)|0; h2 = (h3 + el + ar)|0; h3 = (h4 + al + br)|0;
      h4 = (h0 + bl + cr)|0; h0 = t;
    }
    var out = new Uint8Array(20), hs = [h0,h1,h2,h3,h4];
    hs.forEach(function (x, i) { out[i*4]=x&255; out[i*4+1]=(x>>>8)&255; out[i*4+2]=(x>>>16)&255; out[i*4+3]=(x>>>24)&255; });
    return out;
  }
  function hash160(bytes) { return ripemd160(sha256(bytes)); }

  // ---- Base58Check ----
  var B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  function base58Encode(bytes) {
    var zeros = 0; while (zeros < bytes.length && bytes[zeros] === 0) zeros++;
    var digits = [0];
    for (var i = zeros; i < bytes.length; i++) {
      var carry = bytes[i];
      for (var j = 0; j < digits.length; j++) { carry += digits[j] << 8; digits[j] = carry % 58; carry = (carry / 58) | 0; }
      while (carry) { digits.push(carry % 58); carry = (carry / 58) | 0; }
    }
    var s = ''; for (var z = 0; z < zeros; z++) s += '1';
    for (var k = digits.length - 1; k >= 0; k--) s += B58[digits[k]];
    return s;
  }
  function base58Decode(str) {
    var bytes = [0];
    for (var i = 0; i < str.length; i++) {
      var v = B58.indexOf(str[i]); if (v < 0) throw new Error('bad_base58');
      var carry = v;
      for (var j = 0; j < bytes.length; j++) { carry += bytes[j] * 58; bytes[j] = carry & 255; carry >>= 8; }
      while (carry) { bytes.push(carry & 255); carry >>= 8; }
    }
    var zeros = 0; while (zeros < str.length && str[zeros] === '1') zeros++;
    var out = new Uint8Array(zeros + bytes.length);
    for (var k = 0; k < bytes.length; k++) out[zeros + k] = bytes[bytes.length - 1 - k];
    return out;
  }
  function base58CheckEncode(payload) {
    var chk = sha256(sha256(payload)).slice(0, 4);
    return base58Encode(concat(payload, chk));
  }
  function base58CheckDecode(str) {
    var raw = base58Decode(str);
    if (raw.length < 5) throw new Error('bad_base58check');
    var payload = raw.slice(0, -4), chk = raw.slice(-4);
    var expect = sha256(sha256(payload)).slice(0, 4);
    for (var i = 0; i < 4; i++) if (chk[i] !== expect[i]) throw new Error('bad_checksum');
    return payload;
  }

  // ---- Bech32 (BIP173, witness v0) ----
  var BECH = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
  function bech32Polymod(values) {
    var GEN = [0x3b6a57b2,0x26508e6d,0x1ea119fa,0x3d4233dd,0x2a1462b3], chk = 1;
    values.forEach(function (v) {
      var top = chk >> 25; chk = ((chk & 0x1ffffff) << 5) ^ v;
      for (var i = 0; i < 5; i++) if ((top >> i) & 1) chk ^= GEN[i];
    });
    return chk;
  }
  function convertBits(data, from, to, pad) {
    var acc = 0, bits = 0, out = [], maxv = (1 << to) - 1;
    data.forEach(function (v) {
      acc = (acc << from) | v; bits += from;
      while (bits >= to) { bits -= to; out.push((acc >> bits) & maxv); }
    });
    if (pad) { if (bits > 0) out.push((acc << (to - bits)) & maxv); }
    else if (bits >= from || ((acc << (to - bits)) & maxv)) throw new Error('bad_bits');
    return out;
  }
  function bech32Address(hrp, witnessVersion, program) {
    var data = [witnessVersion].concat(convertBits(Array.from(program), 8, 5, true));
    var hrpExpand = [];
    for (var i = 0; i < hrp.length; i++) hrpExpand.push(hrp.charCodeAt(i) >> 5);
    hrpExpand.push(0);
    for (var j = 0; j < hrp.length; j++) hrpExpand.push(hrp.charCodeAt(j) & 31);
    var polymod = bech32Polymod(hrpExpand.concat(data).concat([0,0,0,0,0,0])) ^ 1;
    var checksum = [];
    for (var k = 0; k < 6; k++) checksum.push((polymod >> (5 * (5 - k))) & 31);
    return hrp + '1' + data.concat(checksum).map(function (v) { return BECH[v]; }).join('');
  }

  // ---- secp256k1 ----
  var P  = BigInt('0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f');
  var N  = BigInt('0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141');
  var Gx = BigInt('0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798');
  var Gy = BigInt('0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8');
  function mod(a) { var r = a % P; return r < 0n ? r + P : r; }
  function modInv(a) { // Fermat, P prime
    var e = P - 2n, r = 1n, base = mod(a);
    while (e > 0n) { if (e & 1n) r = mod(r * base); base = mod(base * base); e >>= 1n; }
    return r;
  }
  function pointAdd(p1, p2) {
    if (!p1) return p2; if (!p2) return p1;
    var lam;
    if (p1.x === p2.x) {
      if (mod(p1.y + p2.y) === 0n) return null;
      lam = mod(3n * p1.x * p1.x * modInv(2n * p1.y));
    } else lam = mod((p2.y - p1.y) * modInv(p2.x - p1.x));
    var x = mod(lam * lam - p1.x - p2.x);
    return { x: x, y: mod(lam * (p1.x - x) - p1.y) };
  }
  function scalarMult(k) {
    var result = null, addend = { x: Gx, y: Gy };
    while (k > 0n) { if (k & 1n) result = pointAdd(result, addend); addend = pointAdd(addend, addend); k >>= 1n; }
    return result;
  }
  function bytesToBigInt(bytes) { return BigInt('0x' + (hex(bytes) || '0')); }
  function bigIntTo32(n) { return unhex(n.toString(16).padStart(64, '0')); }

  function walletFromPrivateKey(privBytes, params) {
    params = params || PARAMS;
    if (!privBytes || privBytes.length !== 32) throw new Error('bad_private_key');
    var k = bytesToBigInt(privBytes);
    if (k <= 0n || k >= N) throw new Error('private_key_out_of_range');
    var pt = scalarMult(k);
    var pub = concat(new Uint8Array([(pt.y & 1n) ? 0x03 : 0x02]), bigIntTo32(pt.x));
    var h160 = hash160(pub);
    var address = base58CheckEncode(concat(new Uint8Array([params.pubkeyPrefix]), h160));
    var bech32 = bech32Address(params.bech32Hrp, 0, h160);
    var wif = base58CheckEncode(concat(new Uint8Array([params.wifPrefix]), privBytes, new Uint8Array([1])));
    return { privateKeyHex: hex(privBytes), publicKeyHex: hex(pub), hash160Hex: hex(h160),
             address: address, bech32Address: bech32, wif: wif };
  }
  function generateWallet() {
    var priv = new Uint8Array(32);
    do { global.crypto.getRandomValues(priv); }
    while (bytesToBigInt(priv) <= 0n || bytesToBigInt(priv) >= N);
    return walletFromPrivateKey(priv);
  }
  function walletFromWif(wif, params) {
    params = params || PARAMS;
    var payload = base58CheckDecode(wif.trim());
    if (payload[0] !== params.wifPrefix) throw new Error('not_a_holoflash_wif');
    var priv = payload.slice(1, 33);
    if (payload.length !== 34 || payload[33] !== 1) throw new Error('unsupported_wif');
    return walletFromPrivateKey(priv, params);
  }

  // ---- Encrypted backup (WebCrypto: PBKDF2-SHA256 + AES-256-GCM) ----
  var PBKDF2_ITERATIONS = 310000;
  function subtle() {
    if (!global.crypto || !global.crypto.subtle) throw new Error('webcrypto_unavailable_use_https');
    return global.crypto.subtle;
  }
  async function deriveKey(passphrase, salt) {
    var enc = new TextEncoder();
    var base = await subtle().importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
    return subtle().deriveKey(
      { name: 'PBKDF2', salt: salt, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
      base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function encryptBackup(wallet, passphrase) {
    if (!passphrase || passphrase.length < 8) throw new Error('passphrase_too_short_min_8');
    var salt = global.crypto.getRandomValues(new Uint8Array(16));
    var iv = global.crypto.getRandomValues(new Uint8Array(12));
    var key = await deriveKey(passphrase, salt);
    var plain = new TextEncoder().encode(JSON.stringify({
      network: 'holoflash', address: wallet.address, bech32Address: wallet.bech32Address,
      wif: wallet.wif, privateKeyHex: wallet.privateKeyHex }));
    var cipher = new Uint8Array(await subtle().encrypt({ name: 'AES-GCM', iv: iv }, key, plain));
    return { format: 'holoflash-encrypted-wallet-backup', version: 1,
             network: 'holoflash', address: wallet.address, bech32Address: wallet.bech32Address,
             kdf: 'PBKDF2-SHA256', iterations: PBKDF2_ITERATIONS, cipher: 'AES-256-GCM',
             salt: b64(salt), iv: b64(iv), ciphertext: b64(cipher),
             warning: 'Anyone with this file AND the passphrase can spend the HLF. Keep both safe, separately. Lost passphrase = lost coins.' };
  }
  async function decryptBackup(backup, passphrase) {
    if (!backup || backup.format !== 'holoflash-encrypted-wallet-backup')
      throw new Error('not_a_holoflash_backup');
    var key = await deriveKey(passphrase, unb64(backup.salt));
    var plain;
    try {
      plain = await subtle().decrypt({ name: 'AES-GCM', iv: unb64(backup.iv) }, key, unb64(backup.ciphertext));
    } catch (e) { throw new Error('wrong_passphrase_or_corrupt_backup'); }
    var data = JSON.parse(new TextDecoder().decode(plain));
    var wallet = walletFromPrivateKey(unhex(data.privateKeyHex));
    if (wallet.address !== data.address || wallet.wif !== data.wif)
      throw new Error('backup_address_mismatch');
    return wallet;
  }

  var api = { PARAMS: PARAMS, sha256: sha256, ripemd160: ripemd160, hash160: hash160,
    base58CheckEncode: base58CheckEncode, base58CheckDecode: base58CheckDecode,
    bech32Address: bech32Address, walletFromPrivateKey: walletFromPrivateKey,
    generateWallet: generateWallet, walletFromWif: walletFromWif,
    encryptBackup: encryptBackup, decryptBackup: decryptBackup,
    hex: hex, unhex: unhex };
  global.HLFWallet = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
