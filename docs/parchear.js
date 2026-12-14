// Pone el menu de la SD en un OCM-BIOS.DAT (MSX2+, OCM-PLD 3.4 o posterior). Sin dependencias: vale en el navegador
// y en node. Trabaja sobre un Uint8Array y no envia nada a ninguna parte.
//
//   OcmMenu.analizar(dat, DATOS)                         -> informe (que es el .DAT, si admite el menu y por que no)
//   OcmMenu.parchear(dat, DATOS, {idioma, auto, forzar}) -> {dat, fileHunter, informe}   (lanza Error si no se puede)
var OcmMenu = (function () {
  "use strict";
  var K = 1024, TAM = 512 * K;
  var DISCO = 0, MAIN = 0x20000, MUSIC = 0x2C000, SUB = 0x30000, OPTION = 0x3C000;
  var MARGEN = 16;                    // bytes libres que se exigen detras del trozo de la Option-ROM

  // ---- SHA-256 (en file:// no siempre hay crypto.subtle, y asi ademas es sincrono) ----
  var KS = (function () {
    var k = [], n = 2, i;
    while (k.length < 64) {
      for (i = 2; i * i <= n && n % i; i++) {}
      if (i * i > n) k.push((Math.pow(n, 1 / 3) % 1) * 4294967296 | 0);
      n++;
    }
    return k;
  })();
  function sha256(b) {
    var h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var lon = b.length, total = ((lon + 9 + 63) >> 6) << 6, m = new Uint8Array(total), w = new Int32Array(64);
    m.set(b); m[lon] = 0x80;
    var bits = lon * 8;
    m[total - 1] = bits & 255; m[total - 2] = (bits >>> 8) & 255; m[total - 3] = (bits >>> 16) & 255;
    m[total - 4] = (bits >>> 24) & 255; m[total - 5] = Math.floor(lon / 536870912) & 255;
    for (var p = 0; p < total; p += 64) {
      var i, a = h[0], bb = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
      for (i = 0; i < 16; i++) w[i] = (m[p + 4 * i] << 24) | (m[p + 4 * i + 1] << 16) | (m[p + 4 * i + 2] << 8) | m[p + 4 * i + 3];
      for (; i < 64; i++) {
        var x = w[i - 15], y = w[i - 2];
        var s0 = ((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3);
        var s1 = ((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      for (i = 0; i < 64; i++) {
        var S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        var t1 = (hh + S1 + ((e & f) ^ (~e & g)) + KS[i] + w[i]) | 0;
        var S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        var t2 = (S0 + ((a & bb) ^ (a & c) ^ (bb & c))) | 0;
        hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
      }
      h[0] = (h[0] + a) | 0; h[1] = (h[1] + bb) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
      h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
    }
    var s = "";
    for (var j = 0; j < 8; j++) s += ("00000000" + (h[j] >>> 0).toString(16)).slice(-8);
    return s;
  }

  function b64(t) {
    if (typeof atob === "function") {
      var s = atob(t), u = new Uint8Array(s.length);
      for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
      return u;
    }
    return new Uint8Array(Buffer.from(t, "base64"));
  }
  var cache = null;
  function preparar(D) {                // los bytes del menu, ya decodificados
    if (cache && cache.de === D) return cache;
    cache = { de: D, idiomas: {} };
    Object.keys(D.idiomas).forEach(function (n) {
      cache.idiomas[n] = { music: D.idiomas[n].music.map(b64), option: b64(D.idiomas[n].option.datos), off: D.idiomas[n].option.off };
    });
    return cache;
  }
  function igual(a, pa, b, salvo) {     // a[pa..] == b, sin mirar el indice "salvo" (el byte de modo)
    for (var i = 0; i < b.length; i++) if (a[pa + i] !== b[i] && pa + i !== salvo) return false;
    return true;
  }
  function relleno(a, desde, hasta) {   // 0xFF o 0xC9 si todo el tramo es ese byte; si no, -1
    var v = a[desde];
    if (v !== 0xFF && v !== 0xC9) return -1;
    for (var i = desde; i < hasta; i++) if (a[i] !== v) return -1;
    return v;
  }
  function contiene(a, desde, hasta, texto, sinMayusculas) {
    var n = texto.length;
    for (var i = desde; i <= hasta - n; i++) {
      for (var j = 0; j < n; j++) {
        var c = a[i + j];
        if (sinMayusculas && c >= 0x61 && c <= 0x7A) c -= 0x20;
        if (c !== texto.charCodeAt(j)) break;
      }
      if (j === n) return true;
    }
    return false;
  }

  function analizar(dat, D) {
    var P = preparar(D), r = { ok: false, motivo: "", menu: null, version: null, modo: null, main: null, sub: false,
                               disco: null, wifi: false, hueco: null, viejo: 0, fileHunter: false, avisos: [] };
    if (dat.length !== TAM) { r.motivo = "tamano"; return r; }
    var mus = dat.subarray(MUSIC, MUSIC + 16 * K), tapada = new Uint8Array(mus);
    D.music.zonas.forEach(function (z) { tapada.fill(0, z[0], z[0] + z[1]); });
    r.main = D.main[sha256(dat.subarray(MAIN, MAIN + 32 * K))] || null;
    r.sub = sha256(dat.subarray(SUB, SUB + 16 * K)) === D.sub;
    r.disco = contiene(dat, DISCO, DISCO + 128 * K, "NEXTOR", true) ? "nextor" : "megasd";
    if (sha256(tapada) !== D.music.tapada) { r.motivo = "music"; return r; }
    // que hay hoy en las zonas del menu: la ROM original, el menu en un idioma conocido u otra cosa
    if (sha256(mus) === D.music.sha) r.menu = "no";
    else {
      r.menu = "otro";
      Object.keys(P.idiomas).forEach(function (n) {
        var todo = true;
        D.music.zonas.forEach(function (z, i) { if (!igual(mus, z[0], P.idiomas[n].music[i], D.music.modo)) todo = false; });
        if (todo) r.menu = n;
      });
      if (r.menu === "otro") {            // el menu de una version anterior que se conoce por su huella?
        var sinModo = new Uint8Array(mus);
        sinModo[D.music.modo] = 0;
        var h = sha256(sinModo);
        (D.anteriores || []).forEach(function (a) { if (a.music === h) { r.menu = a.idioma; r.version = a.version; } });
      } else r.version = D.version;
      if (r.menu === "otro") { r.motivo = "otro_menu"; return r; }   // otra version del menu: su mitad de la Option-ROM
      r.modo = mus[D.music.modo] ? "auto" : "manual";                //  no se sabria quitar; se parte del .DAT original
    }
    // la Option-ROM: el File-Hunter necesita la BIOS del ESP8266 y libre el hueco donde va su segunda mitad
    var opt = dat.subarray(OPTION, OPTION + 16 * K);
    r.wifi = contiene(opt, 0, opt.length, "ESP8266 TCP/IP UNAPI", false);
    r.hueco = "ocupado";
    var off = P.idiomas[Object.keys(P.idiomas)[0]].off;
    var mayor = 0;
    Object.keys(P.idiomas).forEach(function (n) { mayor = Math.max(mayor, P.idiomas[n].option.length); });
    if (relleno(opt, off, off + mayor + MARGEN) >= 0) r.hueco = "libre";
    Object.keys(P.idiomas).forEach(function (n) { if (igual(opt, off, P.idiomas[n].option, -1)) r.hueco = n; });
    if (r.hueco === "ocupado") (D.anteriores || []).forEach(function (a) {      // el trozo de una version anterior
      if (sha256(opt.subarray(off, off + a.option.lon)) === a.option.sha) { r.hueco = "anterior"; r.viejo = a.option.lon; }
    });
    r.fileHunter = r.wifi && r.hueco !== "ocupado";
    if (!r.main || !r.sub) { r.motivo = "no_msx2p"; return r; }
    if (r.disco !== "nextor") r.avisos.push("sin_nextor");
    if (!r.wifi) r.avisos.push("sin_wifi"); else if (!r.fileHunter) r.avisos.push("hueco_ocupado");
    r.ok = true;
    return r;
  }

  function parchear(dat, D, op) {
    op = op || {};
    var P = preparar(D), idioma = op.idioma || "es", L = P.idiomas[idioma];
    if (!L) throw new Error("idioma");
    var inf = analizar(dat, D);
    if (!inf.ok && !(op.forzar && inf.motivo === "no_msx2p")) throw new Error(inf.motivo);
    var sal = new Uint8Array(dat);
    D.music.zonas.forEach(function (z, i) { sal.set(L.music[i], MUSIC + z[0]); });
    sal[MUSIC + D.music.modo] = op.auto ? 1 : 0;
    var fh = false;
    if (inf.wifi) {
      var o = OPTION + L.off;
      var viejo = P.idiomas[inf.hueco] ? P.idiomas[inf.hueco].option.length : inf.hueco === "anterior" ? inf.viejo : 0;
      var fin = Math.max(viejo, L.option.length) + MARGEN;
      var v = relleno(sal, o + viejo, o + fin);         // detras de lo que hubiera, todo FF o todo C9
      if (v >= 0 && (viejo || inf.hueco === "libre")) {
        sal.set(L.option, o);
        sal.fill(v, o + L.option.length, o + fin);
        fh = true;
      }
    }
    return { dat: sal, fileHunter: fh, informe: inf };
  }

  return { sha256: sha256, analizar: analizar, parchear: parchear, TAM: TAM };
})();
if (typeof module !== "undefined") module.exports = OcmMenu;
