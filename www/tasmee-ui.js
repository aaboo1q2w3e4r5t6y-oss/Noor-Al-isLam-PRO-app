(function(){
  var tHub = "\u0645\u0631\u0643\u0632 \u0627\u0644\u0645\u0632\u0627\u064A\u0627";
  var tMushaf = "\u0627\u0644\u0645\u0635\u062D\u0641";
  var txtMain = "\uD83C\uDF99\uFE0F \u0627\u0644\u062A\u0633\u0645\u064A\u0639 \u0627\u0644\u0635\u0648\u062A\u064A \u0648\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062D\u0641\u0638 \u2014 \u0627\u062E\u062A\u0628\u0631 \u062D\u0641\u0638\u0643 \u0644\u0644\u0642\u0631\u0622\u0646";
  var txtNav = "\uD83C\uDF99\uFE0F \u0627\u0644\u062A\u0633\u0645\u064A\u0639";

  var SN = ["\u0627\u0644\u0641\u0627\u062a\u062d\u0629","\u0627\u0644\u0628\u0642\u0631\u0629","\u0622\u0644 \u0639\u0645\u0631\u0627\u0646","\u0627\u0644\u0646\u0633\u0627\u0621","\u0627\u0644\u0645\u0627\u0626\u062f\u0629","\u0627\u0644\u0623\u0646\u0639\u0627\u0645","\u0627\u0644\u0623\u0639\u0631\u0627\u0641","\u0627\u0644\u0623\u0646\u0641\u0627\u0644","\u0627\u0644\u062a\u0648\u0628\u0629","\u064a\u0648\u0646\u0633","\u0647\u0648\u062f","\u064a\u0648\u0633\u0641","\u0627\u0644\u0631\u0639\u062f","\u0625\u0628\u0631\u0627\u0647\u064a\u0645","\u0627\u0644\u062d\u062c\u0631","\u0627\u0644\u0646\u062d\u0644","\u0627\u0644\u0625\u0633\u0631\u0627\u0621","\u0627\u0644\u0643\u0647\u0641","\u0645\u0631\u064a\u0645","\u0637\u0647","\u0627\u0644\u0623\u0646\u0628\u064a\u0627\u0621","\u0627\u0644\u062d\u062c","\u0627\u0644\u0645\u0624\u0645\u0646\u0648\u0646","\u0627\u0644\u0646\u0648\u0631","\u0627\u0644\u0641\u0631\u0642\u0627\u0646","\u0627\u0644\u0634\u0639\u0631\u0627\u0621","\u0627\u0644\u0646\u0645\u0644","\u0627\u0644\u0642\u0635\u0635","\u0627\u0644\u0639\u0646\u0643\u0628\u0648\u062a","\u0627\u0644\u0631\u0648\u0645","\u0644\u0642\u0645\u0627\u0646","\u0627\u0644\u0633\u062c\u062f\u0629","\u0627\u0644\u0623\u062d\u0632\u0627\u0628","\u0633\u0628\u0623","\u0641\u0627\u0637\u0631","\u064a\u0633","\u0627\u0644\u0635\u0627\u0641\u0627\u062a","\u0635","\u0627\u0644\u0632\u0645\u0631","\u063a\u0627\u0641\u0631","\u0641\u0635\u0644\u062a","\u0627\u0644\u0634\u0648\u0631\u0649","\u0627\u0644\u0632\u062e\u0631\u0641","\u0627\u0644\u062f\u062e\u0627\u0646","\u0627\u0644\u062c\u0627\u062b\u064a\u0629","\u0627\u0644\u0623\u062d\u0642\u0627\u0641","\u0645\u062d\u0645\u062f","\u0627\u0644\u0641\u062a\u062d","\u0627\u0644\u062d\u062c\u0631\u0627\u062a","\u0642","\u0627\u0644\u0630\u0627\u0631\u064a\u0627\u062a","\u0627\u0644\u0637\u0648\u0631","\u0627\u0644\u0646\u062c\u0645","\u0627\u0644\u0642\u0645\u0631","\u0627\u0644\u0631\u062d\u0645\u0646","\u0627\u0644\u0648\u0627\u0642\u0639\u0629","\u0627\u0644\u062d\u062f\u064a\u062f","\u0627\u0644\u0645\u062c\u0627\u062f\u0644\u0629","\u0627\u0644\u062d\u0634\u0631","\u0627\u0644\u0645\u0645\u062a\u062d\u0646\u0629","\u0627\u0644\u0635\u0641","\u0627\u0644\u062c\u0645\u0639\u0629","\u0627\u0644\u0645\u0646\u0627\u0641\u0642\u0648\u0646","\u0627\u0644\u062a\u063a\u0627\u0628\u0646","\u0627\u0644\u0637\u0644\u0627\u0642","\u0627\u0644\u062a\u062d\u0631\u064a\u0645","\u0627\u0644\u0645\u0644\u0643","\u0627\u0644\u0642\u0644\u0645","\u0627\u0644\u062d\u0627\u0642\u0629","\u0627\u0644\u0645\u0639\u0627\u0631\u062c","\u0646\u0648\u062d","\u0627\u0644\u062c\u0646","\u0627\u0644\u0645\u0632\u0645\u0644","\u0627\u0644\u0645\u062f\u062b\u0631","\u0627\u0644\u0642\u064a\u0627\u0645\u0629","\u0627\u0644\u0625\u0646\u0633\u0627\u0646","\u0627\u0644\u0645\u0631\u0633\u0644\u0627\u062a","\u0627\u0644\u0646\u0628\u0623","\u0627\u0644\u0646\u0627\u0632\u0639\u0627\u062a","\u0639\u0628\u0633","\u0627\u0644\u062a\u0643\u0648\u064a\u0631","\u0627\u0644\u0627\u0646\u0641\u0637\u0627\u0631","\u0627\u0644\u0645\u0637\u0641\u0641\u064a\u0646","\u0627\u0644\u0627\u0646\u0634\u0642\u0627\u0642","\u0627\u0644\u0628\u0631\u0648\u062c","\u0627\u0644\u0637\u0627\u0631\u0642","\u0627\u0644\u0623\u0639\u0644\u0649","\u0627\u0644\u063a\u0627\u0634\u064a\u0629","\u0627\u0644\u0641\u062c\u0631","\u0627\u0644\u0628\u0644\u062f","\u0627\u0644\u0634\u0645\u0633","\u0627\u0644\u0644\u064a\u0644","\u0627\u0644\u0636\u062d\u0649","\u0627\u0644\u0634\u0631\u062d","\u0627\u0644\u062a\u064a\u0646","\u0627\u0644\u0639\u0644\u0642","\u0627\u0644\u0642\u062f\u0631","\u0627\u0644\u0628\u064a\u0646\u0629","\u0627\u0644\u0632\u0644\u0632\u0644\u0629","\u0627\u0644\u0639\u0627\u062f\u064a\u0627\u062a","\u0627\u0644\u0642\u0627\u0631\u0639\u0629","\u0627\u0644\u062a\u0643\u0627\u062b\u0631","\u0627\u0644\u0639\u0635\u0631","\u0627\u0644\u0647\u0645\u0632\u0629","\u0627\u0644\u0641\u064a\u0644","\u0642\u0631\u064a\u0634","\u0627\u0644\u0645\u0627\u0639\u0648\u0646","\u0627\u0644\u0643\u0648\u062b\u0631","\u0627\u0644\u0643\u0627\u0641\u0631\u0648\u0646","\u0627\u0644\u0646\u0635\u0631","\u0627\u0644\u0645\u0633\u062f","\u0627\u0644\u0625\u062e\u0644\u0627\u0635","\u0627\u0644\u0641\u0644\u0642","\u0627\u0644\u0646\u0627\u0633"];
  var JN = ["\u0627\u0644\u0623\u0648\u0644","\u0627\u0644\u062b\u0627\u0646\u064a","\u0627\u0644\u062b\u0627\u0644\u062b","\u0627\u0644\u0631\u0627\u0628\u0639","\u0627\u0644\u062e\u0627\u0645\u0633","\u0627\u0644\u0633\u0627\u062f\u0633","\u0627\u0644\u0633\u0627\u0628\u0639","\u0627\u0644\u062b\u0627\u0645\u0646","\u0627\u0644\u062a\u0627\u0633\u0639","\u0627\u0644\u0639\u0627\u0634\u0631","\u0627\u0644\u062d\u0627\u062f\u064a \u0639\u0634\u0631","\u0627\u0644\u062b\u0627\u0646\u064a \u0639\u0634\u0631","\u0627\u0644\u062b\u0627\u0644\u062b \u0639\u0634\u0631","\u0627\u0644\u0631\u0627\u0628\u0639 \u0639\u0634\u0631","\u0627\u0644\u062e\u0627\u0645\u0633 \u0639\u0634\u0631","\u0627\u0644\u0633\u0627\u062f\u0633 \u0639\u0634\u0631","\u0627\u0644\u0633\u0627\u0628\u0639 \u0639\u0634\u0631","\u0627\u0644\u062b\u0627\u0645\u0646 \u0639\u0634\u0631","\u0627\u0644\u062a\u0627\u0633\u0639 \u0639\u0634\u0631","\u0627\u0644\u0639\u0634\u0631\u0648\u0646","\u0627\u0644\u062d\u0627\u062f\u064a \u0648\u0627\u0644\u0639\u0634\u0631\u0648\u0646","\u0627\u0644\u062b\u0627\u0646\u064a \u0648\u0627\u0644\u0639\u0634\u0631\u0648\u0646","\u0627\u0644\u062b\u0627\u0644\u062b \u0648\u0627\u0644\u0639\u0634\u0631\u0648\u0646","\u0627\u0644\u0631\u0627\u0628\u0639 \u0648\u0627\u0644\u0639\u0634\u0631\u0648\u0646","\u0627\u0644\u062e\u0627\u0645\u0633 \u0648\u0627\u0644\u0639\u0634\u0631\u0648\u0646","\u0627\u0644\u0633\u0627\u062f\u0633 \u0648\u0627\u0644\u0639\u0634\u0631\u0648\u0646","\u0627\u0644\u0633\u0627\u0628\u0639 \u0648\u0627\u0644\u0639\u0634\u0631\u0648\u0646","\u0627\u0644\u062b\u0627\u0645\u0646 \u0648\u0627\u0644\u0639\u0634\u0631\u0648\u0646","\u0627\u0644\u062a\u0627\u0633\u0639 \u0648\u0627\u0644\u0639\u0634\u0631\u0648\u0646","\u0627\u0644\u062b\u0644\u0627\u062b\u0648\u0646"];
  var SC = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
  var JS = [[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];

  var CACHE_KEY = "noor_offline_quran_pack_v7";
  try {
    localStorage.removeItem("noor_offline_quran_pack_v2");
    localStorage.removeItem("noor_offline_quran_pack_v3");
    localStorage.removeItem("noor_offline_quran_pack_v4");
    localStorage.removeItem("noor_offline_quran_pack_v5");
    localStorage.removeItem("noor_offline_quran_pack_v6");
  } catch(e){}

  function isValidQuranDB(db) {
    return Array.isArray(db) && db.length === 114 && Array.isArray(db[0]) && db[0].length === 7 && Array.isArray(db[113]) && db[113].length === 6;
  }

  function normBasmalaStr(s) {
    return String(s || "")
      .replace(/[\u0648\u0649\u064A]?\u0670/g, "\u0627")
      .replace(/[\u064B-\u065F\u0610-\u061A\u06D6-\u06ED\u0640]/g, "")
      .replace(/[\u0621\u0622\u0623\u0625\u0671]/g, "\u0627")
      .replace(/\u0649/g, "\u064A")
      .replace(/[^\u0621-\u064A\s]/g, "")
      .replace(/\s+/g, " ").trim();
  }

  function stripBasmalaLocal(txt, idx) {
    if (idx === 0) return txt;
    var w = (txt || "").trim().split(/\s+/);
    if (w.length > 4) {
      var h = normBasmalaStr(w.slice(0, 4).join(" "));
      if (
        h === "\u0628\u0633\u0645 \u0627\u0644\u0644\u0647 \u0627\u0644\u0631\u062d\u0645\u0646 \u0627\u0644\u0631\u062d\u064a\u0645" ||
        h === "\u0628\u0633\u0645 \u0627\u0644\u0644\u0647 \u0627\u0644\u0631\u062d\u0645\u0627\u0646 \u0627\u0644\u0631\u062d\u064a\u0645"
      ) {
        return w.slice(4).join(" ").trim();
      }
    }
    return txt;
  }

  function sanitizeWholeDB(db) {
    if (!isValidQuranDB(db)) return null;
    for (var i = 1; i < 114; i++) {
      if (db[i] && db[i][0]) {
        db[i][0] = stripBasmalaLocal(db[i][0], i);
      }
    }
    return db;
  }

  function restoreFromCache() {
    if (isValidQuranDB(window.__NOOR_QURAN_VERSES)) {
      sanitizeWholeDB(window.__NOOR_QURAN_VERSES);
      return true;
    }
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (isValidQuranDB(parsed)) {
          window.__NOOR_QURAN_VERSES = sanitizeWholeDB(parsed);
          return true;
        }
      }
    } catch (e) {}
    return false;
  }

  function saveToCache(db) {
    try {
      if (isValidQuranDB(db)) {
        localStorage.setItem(CACHE_KEY, JSON.stringify(sanitizeWholeDB(db)));
      }
    } catch (e) {}
  }

  async function syncFromServers(onProgress) {
    var mirrors = [
      { name: "AlQuran.cloud", url: "https://api.alquran.cloud/v1/quran/quran-uthmani" },
      { name: "jsDelivr CDN", url: "https://cdn.jsdelivr.net/npm/quran-json@3.1.2/dist/quran.json" },
      { name: "GitHub Mirror", url: "https://raw.githubusercontent.com/risan/quran-json/master/dist/quran.json" }
    ];
    for (var m = 0; m < mirrors.length; m++) {
      try {
        if (onProgress) onProgress("\u23F3 \u062C\u0627\u0631\u064A \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0633\u064A\u0631\u0641\u0631 " + mirrors[m].name + "...");
        var res = await fetch(mirrors[m].url, { cache: "no-store" });
        if (!res.ok) continue;
        var json = await res.json();
        var rawList = (json && json.data && Array.isArray(json.data.surahs)) ? json.data.surahs : (Array.isArray(json) ? json : null);
        if (!rawList || rawList.length !== 114) continue;
        var built = [];
        for (var i = 0; i < 114; i++) {
          var item = rawList[i];
          var arr = Array.isArray(item) ? item : (item.ayahs || item.verses || []);
          var verses = arr.map(function(v){
            return typeof v === "string" ? v.trim() : String(v.text_uthmani || v.uthmani || v.text || "").trim();
          }).filter(Boolean);
          if (verses[0]) verses[0] = stripBasmalaLocal(verses[0], i);
          built.push(verses);
        }
        if (isValidQuranDB(built)) {
          window.__NOOR_QURAN_VERSES = built;
          saveToCache(built);
          return { ok: true, source: mirrors[m].name };
        }
      } catch (e) {}
    }
    return { ok: false };
  }

  function ensureQuranData(cb) {
    if (restoreFromCache()) {
      saveToCache(window.__NOOR_QURAN_VERSES);
      if (cb) cb(true);
      return;
    }
    var ex = document.getElementById("noor-dynamic-quran-loader");
    if (ex) ex.remove();
    var sc = document.createElement("script");
    sc.id = "noor-dynamic-quran-loader";
    sc.src = "quran-tasmee-data.js?v=7";
    sc.onload = function() {
      if (restoreFromCache()) {
        saveToCache(window.__NOOR_QURAN_VERSES);
        if (cb) cb(true);
      } else {
        syncFromServers().then(function(r){
          if (cb) cb(r.ok);
        });
      }
    };
    sc.onerror = function() {
      syncFromServers().then(function(r){
        if (cb) cb(r.ok);
      });
    };
    (document.head || document.body || document.documentElement).appendChild(sc);
  }

  ensureQuranData();

  function getSurahVerses(sNum) {
    restoreFromCache();
    var db = window.__NOOR_QURAN_VERSES;
    if (Array.isArray(db) && Array.isArray(db[sNum - 1]) && db[sNum - 1].length > 0) {
      return db[sNum - 1];
    }
    return [];
  }

  var MUQ_CANON = {
    "\u0627\u0644\u0645": "\u0627\u0644\u0645",
    "\u0627\u0644\u0645\u0635": "\u0627\u0644\u0645\u0635",
    "\u0627\u0644\u0645\u0631": "\u0627\u0644\u0645\u0631",
    "\u0627\u0644\u0631": "\u0627\u0644\u0631",
    "\u0643\u0647\u064A\u0639\u0635": "\u0643\u0647\u064A\u0639\u0635",
    "\u0637\u0647": "\u0637\u0647",
    "\u0637\u0633\u0645": "\u0637\u0633\u0645",
    "\u0637\u0633": "\u0637\u0633",
    "\u064A\u0633": "\u064A\u0633",
    "\u0635": "\u0635",
    "\u062D\u0645": "\u062D\u0645",
    "\u0639\u0633\u0642": "\u0639\u0633\u0642",
    "\u0642": "\u0642",
    "\u0646": "\u0646"
  };

  var MUQ_SPOKEN_TO_LETTER = {
    "\u0627\u0644\u0641": "\u0627", "\u0627": "\u0627",
    "\u0644\u0627\u0645": "\u0644", "\u0644": "\u0644",
    "\u0645\u064A\u0645": "\u0645", "\u0645": "\u0645",
    "\u0644\u0627\u0645\u064A\u0645": "\u0644\u0645",
    "\u0635\u0627\u062F": "\u0635", "\u0635": "\u0635",
    "\u0631\u0627": "\u0631", "\u0631\u0627\u0621": "\u0631", "\u0631\u0627\u0627": "\u0631", "\u0631": "\u0631",
    "\u0643\u0627\u0641": "\u0643", "\u0643": "\u0643",
    "\u0647\u0627": "\u0647", "\u0647\u0627\u0621": "\u0647", "\u0647\u0627\u0627": "\u0647", "\u0647": "\u0647", "\u062A": "\u0647",
    "\u064A\u0627": "\u064A", "\u064A\u0627\u0621": "\u064A", "\u064A\u0627\u0627": "\u064A", "\u064A": "\u064A",
    "\u0639\u064A\u0646": "\u0639", "\u0639": "\u0639",
    "\u0637\u0627": "\u0637", "\u0637\u0627\u0621": "\u0637", "\u0637\u0627\u0627": "\u0637", "\u0637": "\u0637",
    "\u0633\u064A\u0646": "\u0633", "\u0633": "\u0633",
    "\u0633\u064A\u0646\u0645\u064A\u0645": "\u0633\u0645",
    "\u062D\u0627": "\u062D", "\u062D\u0627\u0621": "\u062D", "\u062D\u0627\u0627": "\u062D", "\u062D": "\u062D",
    "\u0642\u0627\u0641": "\u0642", "\u0642": "\u0642",
    "\u0646\u0648\u0646": "\u0646", "\u0646": "\u0646",
    "\u064A\u0627\u0633\u064A\u0646": "\u064A\u0633",
    "\u062D\u0627\u0645\u064A\u0645": "\u062D\u0645",
    "\u0637\u0627\u0647\u0627": "\u0637\u0647",
    "\u0627\u0644\u0645": "\u0627\u0644\u0645",
    "\u0627\u0644\u0645\u0635": "\u0627\u0644\u0645\u0635",
    "\u0627\u0644\u0645\u0631": "\u0627\u0644\u0645\u0631",
    "\u0627\u0644\u0631": "\u0627\u0644\u0631",
    "\u0643\u0647\u064A\u0639\u0635": "\u0643\u0647\u064A\u0639\u0635",
    "\u0637\u0647": "\u0637\u0647",
    "\u0637\u0633\u0645": "\u0637\u0633\u0645",
    "\u0637\u0633": "\u0637\u0633",
    "\u064A\u0633": "\u064A\u0633",
    "\u062D\u0645": "\u062D\u0645",
    "\u0639\u0633\u0642": "\u0639\u0633\u0642"
  };

  function normToken(s) {
    var base = (s || "")
      .replace(/\u0648\u0670/g, "\u0627")
      .replace(/\u0649\u0670/g, "\u064A")
      .replace(/\u064A\u0670/g, "\u0627")
      .replace(/\u0670/g, "\u0627")
      .replace(/\u06E5/g, "\u0648")
      .replace(/\u06E6/g, "\u064A")
      .replace(/[\u064B-\u065F\u0610-\u061A\u06D6-\u06ED\u0640]/g, "")
      .replace(/[\u0621\u0622\u0623\u0625\u0671]/g, "\u0627")
      .replace(/\u0624/g, "\u0648")
      .replace(/[\u0626\u0649]/g, "\u064A")
      .replace(/[\u0629\u062A]/g, "\u062A")
      .replace(/\u0647(?=\s|$)/g, "\u062A")
      .replace(/[^\u0621-\u064A\s]/g, "")
      .replace(/\s+/g, " ").trim();

    var toks = base.split(" ").filter(Boolean);
    var out = [];
    for (var i = 0; i < toks.length; i++) {
      var tk = toks[i];
      if (tk.indexOf("\u064A\u0627") === 0 && tk.length >= 5 && tk !== "\u064A\u0627\u0633\u064A\u0646") {
        out.push("\u064A\u0627");
        out.push(tk.slice(2));
      } else if (tk.indexOf("\u0647\u0627") === 0 && tk.length >= 5 && tk.slice(2, 4) === "\u0627\u0646") {
        out.push("\u0647\u0627");
        out.push(tk.slice(2));
      } else {
        out.push(tk);
      }
    }
    return out.join(" ");
  }

  // Phonetic group normalization (tolerates close articulation points automatically)
  function phoneticNorm(s) {
    return normToken(s)
      .replace(/[\u0636\u0638]/g, "\u0638")       // ض ، ظ -> ظ
      .replace(/[\u062F\u0630\u0632]/g, "\u0632") // د ، ذ ، ز -> ز
      .replace(/[\u062B\u0633\u0635]/g, "\u0633") // ث ، س ، ص -> س
      .replace(/[\u0637\u062A\u0629]/g, "\u062A") // ط ، ت ، ة -> ت
      .replace(/[\u0642\u0643]/g, "\u0643")       // ق ، ك -> ك
      .replace(/[\u062D\u0647]/g, "\u0647")       // ح ، ه -> ه
      .replace(/[\u0639\u0627]/g, "\u0627")       // ع ، ا -> ا
      .replace(/[\u063A\u062E]/g, "\u063A");      // غ ، خ -> غ
  }

  // Exact consonant root skeleton (strips internal/trailing long vowels & hamza carriers ا/و/ي)
  function rootSkeleton(w) {
    var n = phoneticNorm(w).replace(/\s+/g, "");
    if (!n) return "";
    n = n.replace(/(.)\1+/g, "$1");
    if (n.length <= 2) return n;
    var first = n.charAt(0);
    var rest = n.slice(1).replace(/[\u0627\u0648\u064A]/g, "");
    return first + rest;
  }

  function stripDefinitePrefix(sk) {
    return sk.replace(/^(?:\u0648|\u0641|\u0628|\u0644|\u0643)?(?:\u0627\u0644|\u0644)/, "");
  }

  function isWordMatch(spokenWord, targetWord) {
    if (!spokenWord || !targetWord) return false;
    var sp = normToken(spokenWord).replace(/\s+/g, "");
    var tg = normToken(targetWord).replace(/\s+/g, "");
    if (!sp || !tg) return false;
    if (sp === tg) return true;

    // Strip spoken tanween ending (-ن) when target does not end in ن (e.g. هدن -> هد)
    var spClean = (sp.length >= 3 && sp.slice(-1) === "\u0646" && tg.slice(-1) !== "\u0646") ? sp.slice(0, -1) : sp;
    if (spClean === tg) return true;

    var phSp = phoneticNorm(spClean).replace(/\s+/g, "");
    var phTg = phoneticNorm(tg).replace(/\s+/g, "");
    if (phSp === phTg) return true;

    // Exact consonant skeleton match (handles وبالآخرة/وبالاخرت/وبالءاخرت, أولئك/اولائك, هدى/هذا/هدن, يؤمنون/يومنون)
    var rkSp = rootSkeleton(phSp);
    var rkTg = rootSkeleton(phTg);
    if (rkSp.length >= 2 && rkSp === rkTg) return true;

    // Definite/preposition article tolerance (handles المتقين <-> للمتقين, الآخرة <-> بالآخرة)
    var rkSpNoAl = stripDefinitePrefix(rkSp);
    var rkTgNoAl = stripDefinitePrefix(rkTg);
    if (rkSpNoAl.length >= 3 && rkSpNoAl === rkTgNoAl) return true;

    return false;
  }

  function buildUthmaniWordUnits(verseText) {
    var rawTokens = (verseText || "").trim().split(/\s+/).filter(Boolean);
    var units = [];
    for (var i = 0; i < rawTokens.length; i++) {
      var tok = rawTokens[i];
      var normed = normToken(tok);
      var cleanSingle = normed.replace(/\s+/g, "");
      if (!cleanSingle) {
        if (units.length > 0) {
          units[units.length - 1].display += " " + tok;
        }
        continue;
      }
      if (MUQ_CANON[cleanSingle]) {
        units.push({
          display: tok,
          isMuq: true,
          muqLetters: MUQ_CANON[cleanSingle],
          parts: [cleanSingle]
        });
      } else {
        var parts = normed.split(" ").filter(Boolean);
        units.push({
          display: tok,
          isMuq: false,
          parts: parts.length ? parts : [cleanSingle]
        });
      }
    }
    return units;
  }

  function toArNum(n) {
    return String(n).replace(/\d/g, function(d){ return "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[d]; });
  }

  function openM() {
    ensureQuranData();
    var ex = document.getElementById("noor-tasmee-overlay");
    if (ex) { ex.style.display = "flex"; return; }

    var ov = document.createElement("div");
    ov.id = "noor-tasmee-overlay";
    ov.style.cssText = "position:fixed;inset:0;background:rgba(3,7,18,0.96);backdrop-filter:blur(12px);z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:12px;direction:rtl;font-family:inherit;";

    var cd = document.createElement("div");
    cd.style.cssText = "background:linear-gradient(160deg,#0b1726,#132338);border:1px solid rgba(251,191,36,0.5);border-radius:22px;max-width:940px;width:100%;padding:22px;color:#f8fafc;box-shadow:0 25px 70px rgba(0,0,0,0.85);max-height:95vh;overflow-y:auto;";

    cd.innerHTML = ''
      + '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;border-bottom:1px solid rgba(255,255,255,0.12);padding-bottom:12px;margin-bottom:14px;">'
      + '  <div>'
      + '    <div style="font-size:1.35rem;font-weight:800;color:#fbbf24;">\uD83C\uDF99\uFE0F \u0645\u0635\u062D\u0641 \u0627\u0644\u062A\u0633\u0645\u064A\u0639 \u0627\u0644\u0630\u0643\u064A \u0648\u0627\u0644\u0645\u062D\u0641\u0651\u0638 \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A</div>'
      + '    <div id="tsm-conn-badge" style="font-size:0.82rem;color:#10b981;margin-top:2px;">\u2705 \u064A\u0643\u062A\u0628 \u0643\u0644\u0645\u0629 \u0628\u0643\u0644\u0645\u0629 \u0641\u0648\u0631 \u0646\u0637\u0642\u0647\u0627 \u2022 \u064A\u0639\u0645\u0644 \u0628\u0646\u0650\u062A \u0648\u0628\u062F\u0648\u0646 \u0625\u0646\u062A\u0631\u0646\u062A 100%</div>'
      + '  </div>'
      + '  <div style="display:flex;gap:8px;align-items:center;">'
      + '    <button id="tsm-sync-offline" style="background:#0f766e;color:#fff;border:1px solid #14b8a6;border-radius:10px;padding:7px 12px;font-weight:bold;cursor:pointer;font-size:0.82rem;">\u2B07\uFE0F \u062A\u062D\u0645\u064A\u0644/\u062A\u062D\u062F\u064A\u062B \u062D\u0632\u0645\u0629 \u0628\u062F\u0648\u0646 \u0646\u062A</button>'
      + '    <button id="tsm-close" style="background:#ef4444;color:#fff;border:none;border-radius:10px;padding:7px 14px;font-weight:bold;cursor:pointer;">\u2716 \u0625\u063A\u0644\u0627\u0642</button>'
      + '  </div>'
      + '</div>'
      + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;margin-bottom:12px;">'
      + '  <div><label style="font-size:0.82rem;color:#94a3b8;">\u0627\u0644\u062C\u0632\u0621</label><select id="tsm-juz" style="width:100%;padding:9px;border-radius:10px;background:#08111c;color:#fff;border:1px solid #334155;margin-top:3px;"></select></div>'
      + '  <div><label style="font-size:0.82rem;color:#94a3b8;">\u0627\u0644\u0633\u0648\u0631\u0629</label><select id="tsm-surah" style="width:100%;padding:9px;border-radius:10px;background:#08111c;color:#fff;border:1px solid #334155;margin-top:3px;"></select></div>'
      + '  <div><label style="font-size:0.82rem;color:#94a3b8;">\u0645\u0646 \u0622\u064A\u0629</label><input id="tsm-from" type="number" min="1" value="1" style="width:100%;padding:9px;border-radius:10px;background:#08111c;color:#fff;border:1px solid #334155;margin-top:3px;"/></div>'
      + '  <div><label style="font-size:0.82rem;color:#94a3b8;">\u0625\u0644\u0649 \u0622\u064A\u0629</label><input id="tsm-to" type="number" min="1" value="7" style="width:100%;padding:9px;border-radius:10px;background:#08111c;color:#fff;border:1px solid #334155;margin-top:3px;"/></div>'
      + '</div>'
      + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">'
      + '  <button id="tsm-start" style="flex:1;min-width:150px;background:linear-gradient(135deg,#10b981,#059669);color:#fff;border:none;border-radius:12px;padding:11px;font-weight:bold;cursor:pointer;font-size:0.95rem;">\uD83C\uDF99\uFE0F \u0627\u0628\u062F\u0623 \u0627\u0644\u062A\u0633\u0645\u064A\u0639 \u0627\u0644\u0635\u0648\u062A\u064A</button>'
      + '  <button id="tsm-pause" style="background:#334155;color:#f8fafc;border:1px solid #475569;border-radius:12px;padding:11px 14px;font-weight:bold;cursor:pointer;">\u23F8\uFE0F \u0625\u064A\u0642\u0627\u0641 \u0645\u0624\u0642\u062A</button>'
      + '  <button id="tsm-hint" style="background:#f59e0b;color:#09131f;border:none;border-radius:12px;padding:11px 14px;font-weight:bold;cursor:pointer;">\uD83D\uDCA1 \u062A\u0644\u0645\u064A\u062D \u0627\u0644\u0643\u0644\u0645\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629</button>'
      + '  <button id="tsm-reveal" style="background:#3b82f6;color:#fff;border:none;border-radius:12px;padding:11px 14px;font-weight:bold;cursor:pointer;">\uD83D\uDC41\uFE0F \u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0622\u064A\u0629</button>'
      + '  <button id="tsm-clear" style="background:#1e293b;color:#cbd5e1;border:1px solid #334155;border-radius:12px;padding:11px 14px;font-weight:bold;cursor:pointer;">\uD83D\uDD04 \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0635\u0641\u062D\u0629</button>'
      + '</div>'
      + '<div style="display:flex;justify-content:space-between;align-items:center;background:#08111c;padding:9px 14px;border-radius:10px;border:1px solid #1e293b;margin-bottom:10px;font-size:0.88rem;">'
      + '  <span id="tsm-progress" style="color:#38bdf8;font-weight:bold;">\u0633\u0648\u0631\u0629 \u0627\u0644\u0641\u0627\u062a\u062d\u0629 \u2022 \u0627\u0644\u0622\u064A\u0629 1 \u0645\u0646 7</span>'
      + '  <span id="tsm-mic-live" style="color:#64748b;font-weight:bold;">\u26AB \u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0645\u062A\u0648\u0642\u0641</span>'
      + '  <span id="tsm-score" style="color:#fbbf24;font-weight:bold;">\u0627\u0644\u062F\u0642\u0629: 100%</span>'
      + '</div>'
      + '<div id="tsm-mushaf-sheet" style="background:#060e18;border:2px solid rgba(251,191,36,0.42);border-radius:16px;padding:24px;min-height:370px;max-height:470px;overflow-y:auto;text-align:justify;text-align-last:right;font-size:1.85rem;line-height:2.6;font-family:Amiri Quran,Scheherazade New,serif;box-shadow:inset 0 0 35px rgba(0,0,0,0.65);">'
      + '  <div id="tsm-surah-banner" style="text-align:center;text-align-last:center;padding:8px 16px;margin-bottom:10px;border-radius:12px;background:linear-gradient(90deg,rgba(251,191,36,0.06),rgba(251,191,36,0.18),rgba(251,191,36,0.06));border:1px solid rgba(251,191,36,0.35);color:#fbbf24;font-size:1.45rem;font-weight:bold;">\u0633\u0648\u0631\u0629 \u0627\u0644\u0641\u0627\u062a\u062d\u0629</div>'
      + '  <div id="tsm-basmala-banner" style="display:none;text-align:center;text-align-last:center;color:#e2e8f0;font-size:1.55rem;margin-bottom:12px;">\u0628\u0650\u0633\u0652\u0645\u0650 \u0671\u0644\u0644\u0651\u064e\u0647\u0650 \u0671\u0644\u0631\u0651\u064e\u062d\u0652\u0645\u064e\u0670\u0646\u0650 \u0671\u0644\u0631\u0651\u064e\u062d\u0650\u064a\u0645\u0650</div>'
      + '  <span id="tsm-recited-area" style="color:#f8fafc;"></span>'
      + '  <span id="tsm-partial-area" style="color:#34d399;"></span>'
      + '  <span id="tsm-current-slot" style="display:inline-block;min-width:220px;padding:2px 14px;margin:4px 6px;border-bottom:2px dashed #fbbf24;background:rgba(251,191,36,0.08);border-radius:8px;color:#fbbf24;font-size:1.2rem;vertical-align:middle;text-align:right;text-align-last:right;">\uD83C\uDF99\uFE0F [ \u0627\u0628\u062F\u0623 \u0627\u0644\u062A\u0644\u0627\u0648\u0629 \u0648\u0633\u062A\u064F\u0643\u062A\u0628 \u0643\u0644\u0645\u0627\u062A\u0643 \u0647\u0646\u0627... ]</span>'
      + '</div>'
      + '<div id="tsm-status" style="margin-top:10px;padding:11px 14px;border-radius:10px;background:#08111c;border:1px solid #1e293b;font-size:0.95rem;color:#94a3b8;text-align:center;">\u0627\u062A\u0644\u064F \u0628\u0631\u0627\u062D\u062A\u0643 \u2014 \u0627\u0644\u0645\u062D\u0641\u0651\u0638 \u064A\u0637\u0628\u0639 \u0627\u0644\u0643\u0644\u0645\u0627\u062A \u0641\u0648\u0631\u0627\u064B \u0648\u064A\u0633\u062A\u0645\u0631 \u0645\u0639\u0643 \u0628\u0633\u0644\u0627\u0633\u0629 \u062F\u0648\u0646 \u062A\u0648\u0642\u0641.</div>';

    ov.appendChild(cd);
    document.body.appendChild(ov);

    var jS = document.getElementById("tsm-juz");
    var sS = document.getElementById("tsm-surah");
    var fI = document.getElementById("tsm-from");
    var tI = document.getElementById("tsm-to");

    for (var j = 1; j <= 30; j++) {
      var o = document.createElement("option");
      o.value = j;
      o.textContent = "\u0627\u0644\u062C\u0632\u0621 " + JN[j - 1];
      jS.appendChild(o);
    }

    for (var s = 1; s <= 114; s++) {
      var op = document.createElement("option");
      op.value = s;
      op.textContent = "\u0633\u0648\u0631\u0629 " + SN[s - 1];
      sS.appendChild(op);
    }

    var cA = 1, sA = 1, eA = 7, cS = 1, rc = null, isListening = false;
    var mistakes = 0, recitedHtml = "", currentWordIdx = 0, currentUnits = [];
    var segConsumedMap = {};
    var lastErrorMsg = "";
    var restartTimer = null;
    var watchdogTimer = null;
    var lastActivityTs = 0;

    function setMicIndicator(active, label) {
      var m = document.getElementById("tsm-mic-live");
      if (!m) return;
      if (active) {
        m.style.color = "#10b981";
        m.textContent = label || "\uD83D\uDFE2 \u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0646\u0634\u0637";
      } else {
        m.style.color = "#64748b";
        m.textContent = label || "\u26AB \u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0645\u062A\u0648\u0642\u0641";
      }
    }

    function updateConnBadge() {
      var b = document.getElementById("tsm-conn-badge");
      if (!b) return;
      var hasOffline = isValidQuranDB(window.__NOOR_QURAN_VERSES);
      var online = navigator.onLine;
      if (hasOffline && online) {
        b.style.color = "#10b981";
        b.textContent = "\uD83D\uDFE2 \u0645\u062A\u0635\u0644 + \u062D\u0632\u0645\u0629 \u0627\u0644\u0645\u0635\u062D\u0641 \u0627\u0644\u0623\u0648\u0641\u0644\u0627\u064A\u0646 \u062C\u0627\u0647\u0632\u0629 (114 \u0633\u0648\u0631\u0629 \u2022 6236 \u0622\u064A\u0629)";
      } else if (hasOffline) {
        b.style.color = "#fbbf24";
        b.textContent = "\uD83D\uDFE0 \u0648\u0636\u0639 \u0628\u062F\u0648\u0646 \u0625\u0646\u062A\u0631\u0646\u062A \u2022 \u0627\u0644\u062D\u0632\u0645\u0629 \u0627\u0644\u0645\u062D\u0644\u064A\u0629 \u0645\u0641\u0639\u0651\u0644\u0629 (114 \u0633\u0648\u0631\u0629)";
      } else {
        b.style.color = "#f87171";
        b.textContent = "\u26A0\uFE0F \u0627\u0636\u063A\u0637 \u00AB\u062A\u062D\u0645\u064A\u0644/\u062A\u062D\u062F\u064A\u062B \u062D\u0632\u0645\u0629 \u0628\u062F\u0648\u0646 \u0646\u062A\u00BB \u0644\u062D\u0641\u0638 \u0627\u0644\u0645\u0635\u062D\u0641";
      }
    }
    window.addEventListener("online", updateConnBadge);
    window.addEventListener("offline", updateConnBadge);
    updateConnBadge();

    function gTxt(sn, an) {
      var list = getSurahVerses(sn);
      return (list && list[an - 1]) ? list[an - 1] : "";
    }

    function prepareCurrentVerseUnits() {
      if (cA > eA) {
        currentUnits = [];
        currentWordIdx = 0;
        return;
      }
      var txt = gTxt(cS, cA);
      currentUnits = buildUthmaniWordUnits(txt);
      currentWordIdx = 0;
      lastErrorMsg = "";
    }

    function refreshSheet() {
      var pr = document.getElementById("tsm-progress");
      var scB = document.getElementById("tsm-score");
      var bn = document.getElementById("tsm-surah-banner");
      var bsm = document.getElementById("tsm-basmala-banner");
      var rA = document.getElementById("tsm-recited-area");
      var pA = document.getElementById("tsm-partial-area");
      var cSlot = document.getElementById("tsm-current-slot");
      var sh = document.getElementById("tsm-mushaf-sheet");

      bn.textContent = "\u0633\u0648\u0631\u0629 " + SN[cS - 1];
      bsm.style.display = (sA === 1 && cS !== 1 && cS !== 9) ? "block" : "none";
      pr.textContent = "\u0633\u0648\u0631\u0629 " + SN[cS - 1] + " \u2022 \u0627\u0644\u0622\u064A\u0629 " + Math.min(cA, eA) + " \u0645\u0646 " + eA;
      var acc = Math.max(50, Math.round(100 - (mistakes * 3)));
      scB.textContent = "\u0627\u0644\u062F\u0642\u0629: " + acc + "%";
      rA.innerHTML = recitedHtml;

      if (cA > eA) {
        pA.innerHTML = "";
        cSlot.style.display = "none";
        isListening = false;
        setMicIndicator(false, "\u2705 \u0627\u0643\u062A\u0645\u0644 \u0627\u0644\u062A\u0633\u0645\u064A\u0639");
        document.getElementById("tsm-status").innerHTML = '<span style="color:#10b981;font-weight:bold;">\u2705 \u0645\u0627 \u0634\u0627\u0621 \u0627\u0644\u0644\u0647\u060C \u0628\u0627\u0631\u0643 \u0627\u0644\u0644\u0647 \u0641\u064A \u062D\u0641\u0638\u0643! \u0623\u062A\u0645\u0645\u062A \u062A\u0633\u0645\u064A\u0639 \u0627\u0644\u0646\u0637\u0627\u0642 \u0628\u0646\u062C\u0627\u062D.</span>';
      } else {
        var revealedWords = [];
        for (var k = 0; k < currentWordIdx; k++) {
          revealedWords.push(currentUnits[k].display);
        }
        pA.textContent = revealedWords.length ? (revealedWords.join(" ") + " ") : "";

        cSlot.style.display = "inline-block";
        if (lastErrorMsg) {
          cSlot.style.borderColor = "#f59e0b";
          cSlot.style.background = "rgba(245,158,11,0.12)";
          cSlot.style.color = "#fcd34d";
          cSlot.textContent = "\u26A0\uFE0F [ " + lastErrorMsg + " ]";
        } else if (currentWordIdx > 0) {
          var lastGood = currentUnits[currentWordIdx - 1].display;
          cSlot.style.borderColor = "#38bdf8";
          cSlot.style.background = "rgba(56,189,248,0.09)";
          cSlot.style.color = "#7dd3fc";
          cSlot.textContent = "\u23F3 [ \u0623\u0643\u0645\u0644 \u0627\u0644\u0622\u064A\u0629 (" + cA + ") \u0645\u0646 \u0628\u0639\u062F: \u00AB" + lastGood + "\u00BB ... ]";
        } else {
          cSlot.style.borderColor = "#fbbf24";
          cSlot.style.background = "rgba(251,191,36,0.08)";
          cSlot.style.color = "#fbbf24";
          cSlot.textContent = "\uD83C\uDF99\uFE0F [ \u0627\u062A\u0644\u064F \u0627\u0644\u0622\u064A\u0629 (" + cA + ") \u2014 \u0633\u062A\u0638\u0647\u0631 \u0643\u0644\u0645\u0627\u062A\u0643 \u0647\u0646\u0627 \u0641\u0648\u0631\u0627\u064B ]";
        }
      }
      sh.scrollTop = sh.scrollHeight;
    }

    function completeAndLockCurrentAyah() {
      var fl = gTxt(cS, cA);
      if (!fl) return;
      recitedHtml += '<span style="color:#f8fafc;">' + fl + ' <span style="color:#fbbf24;font-size:1.4rem;">\uFD3F' + toArNum(cA) + '\uFD3E</span> </span>';
      cA++;
      prepareCurrentVerseUnits();
      refreshSheet();
    }

    function stopRecognitionCleanly() {
      isListening = false;
      if (restartTimer) { clearTimeout(restartTimer); restartTimer = null; }
      if (watchdogTimer) { clearInterval(watchdogTimer); watchdogTimer = null; }
      if (rc) {
        try { rc.onend = null; rc.onerror = null; rc.onresult = null; rc.abort(); } catch(e){}
        rc = null;
      }
      setMicIndicator(false);
    }

    function resetSession() {
      cS = parseInt(sS.value, 10);
      sA = Math.max(1, parseInt(fI.value, 10) || 1);
      eA = Math.min(SC[cS - 1], parseInt(tI.value, 10) || SC[cS - 1]);
      if (eA < sA) eA = sA;
      cA = sA;
      mistakes = 0;
      recitedHtml = "";
      segConsumedMap = {};
      prepareCurrentVerseUnits();
      refreshSheet();
    }

    jS.onchange = function() {
      var st = JS[parseInt(jS.value, 10) - 1];
      sS.value = st[0]; fI.value = st[1]; tI.value = SC[st[0] - 1];
      resetSession();
    };
    sS.onchange = function() {
      var mA = SC[parseInt(sS.value, 10) - 1];
      fI.value = 1; tI.value = mA;
      resetSession();
    };

    document.getElementById("tsm-close").onclick = function() {
      stopRecognitionCleanly();
      ov.style.display = "none";
    };

    document.getElementById("tsm-pause").onclick = function() {
      var stB = document.getElementById("tsm-status");
      if (isListening) {
        stopRecognitionCleanly();
        stB.innerHTML = '<span style="color:#fbbf24;">\u23F8\uFE0F \u062A\u0645 \u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u0627\u0633\u062A\u0645\u0627\u0639 \u0645\u0624\u0642\u062A\u0627\u064B. \u0627\u0636\u063A\u0637 \u00AB\u0627\u0628\u062F\u0623 \u0627\u0644\u062A\u0633\u0645\u064A\u0639 \u0627\u0644\u0635\u0648\u062A\u064A\u00BB \u0644\u0644\u0645\u062A\u0627\u0628\u0639\u0629.</span>';
      }
    };

    document.getElementById("tsm-clear").onclick = resetSession;

    document.getElementById("tsm-sync-offline").onclick = function() {
      var stB = document.getElementById("tsm-status");
      syncFromServers(function(msg){
        stB.innerHTML = '<span style="color:#38bdf8;">' + msg + '</span>';
      }).then(function(r){
        updateConnBadge();
        if (r.ok) {
          prepareCurrentVerseUnits();
          refreshSheet();
          stB.innerHTML = '<span style="color:#10b981;font-weight:bold;">\u2705 \u062A\u0645 \u062A\u062D\u0645\u064A\u0644 \u0648\u062D\u0641\u0638 \u0627\u0644\u0645\u0635\u062D\u0641 \u0627\u0644\u0643\u0627\u0645\u0644 (114 \u0633\u0648\u0631\u0629) \u0645\u0646 ' + r.source + ' \u0644\u0644\u0639\u0645\u0644 \u0628\u062F\u0648\u0646 \u0625\u0646\u062A\u0631\u0646\u062A 100%!</span>';
        } else {
          stB.innerHTML = '<span style="color:#f59e0b;">\u26A0\uFE0F \u0623\u0646\u062A \u0628\u062F\u0648\u0646 \u0625\u0646\u062A\u0631\u0646\u062A \u0627\u0644\u0622\u0646 \u2014 \u064A\u0639\u0645\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0645\u0646 \u0627\u0644\u062D\u0632\u0645\u0629 \u0627\u0644\u0645\u062D\u0644\u064A\u0629 \u0627\u0644\u0645\u062F\u0645\u062C\u0629.</span>';
        }
      });
    };

    document.getElementById("tsm-hint").onclick = function() {
      ensureQuranData(function() {
        if (cA > eA) return;
        if (!currentUnits.length) prepareCurrentVerseUnits();
        if (currentWordIdx < currentUnits.length) {
          currentWordIdx++;
          mistakes += 0.5;
          lastErrorMsg = "";
          if (currentWordIdx >= currentUnits.length) {
            completeAndLockCurrentAyah();
          } else {
            refreshSheet();
          }
        }
      });
    };

    document.getElementById("tsm-reveal").onclick = function() {
      ensureQuranData(function() {
        if (cA > eA) return;
        mistakes += 1;
        document.getElementById("tsm-status").innerHTML = '<span style="color:#38bdf8;">\uD83D\uDC41\uFE0F \u062A\u0645 \u0625\u0638\u0647\u0627\u0631 \u0627\u0644\u0622\u064A\u0629 (' + cA + ') \u0648\u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0644 \u0644\u0644\u062A\u0627\u0644\u064A\u0629.</span>';
        completeAndLockCurrentAyah();
      });
    };

    function pickBestTranscript(resultObj) {
      if (!resultObj || !resultObj.length) return "";
      var primary = (resultObj[0] && resultObj[0].transcript) ? resultObj[0].transcript.trim() : "";
      if (resultObj.length === 1 || cA > eA) return primary;
      if (!currentUnits.length) prepareCurrentVerseUnits();
      var unit = currentUnits[currentWordIdx];
      if (!unit) return primary;

      var bestText = primary;
      var bestScore = -1;
      for (var a = 0; a < resultObj.length; a++) {
        var cand = (resultObj[a] && resultObj[a].transcript) ? resultObj[a].transcript.trim() : "";
        if (!cand) continue;
        var toks = normToken(cand).split(" ").filter(Boolean);
        var score = (a === 0) ? 0.1 : 0;
        for (var t = 0; t < toks.length; t++) {
          if (unit.isMuq) {
            if (MUQ_SPOKEN_TO_LETTER[toks[t]]) score += 2;
          } else if (isWordMatch(toks[t], unit.parts[0])) {
            score += 3;
            break;
          }
        }
        if (score > bestScore) {
          bestScore = score;
          bestText = cand;
        }
      }
      return bestText;
    }

    function spawnRecognizerInstance() {
      if (!isListening || ov.style.display === "none" || cA > eA) return;
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) return;
      var stB = document.getElementById("tsm-status");

      if (rc) {
        try { rc.onend = null; rc.onerror = null; rc.onresult = null; rc.abort(); } catch(e){}
      }

      segConsumedMap = {};
      lastActivityTs = Date.now();

      var inst = new SR();
      rc = inst;
      inst.lang = "ar-SA";
      inst.continuous = true;
      inst.interimResults = true;
      inst.maxAlternatives = 3;

      inst.onstart = function() {
        lastActivityTs = Date.now();
        setMicIndicator(true, "\uD83D\uDFE2 \u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0646\u0634\u0637 \u0648\u064A\u0633\u0645\u0639\u0643");
      };
      inst.onaudiostart = function() { lastActivityTs = Date.now(); };
      inst.onsoundstart = function() { lastActivityTs = Date.now(); setMicIndicator(true, "\uD83D\uDD0A \u064A\u0644\u062A\u0642\u0637 \u0635\u0648\u062A\u0643..."); };
      inst.onspeechstart = function() { lastActivityTs = Date.now(); setMicIndicator(true, "\uD83C\uDFA4 \u062C\u0627\u0631\u064A \u0627\u0644\u062A\u0639\u0631\u0651\u0641..."); };

      inst.onresult = function(ev) {
        lastActivityTs = Date.now();
        setMicIndicator(true, "\uD83D\uDFE2 \u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0646\u0634\u0637 \u0648\u064A\u0633\u0645\u0639\u0643");
        if (!isListening || cA > eA) return;

        for (var rIdx = ev.resultIndex; rIdx < ev.results.length; rIdx++) {
          var resultObj = ev.results[rIdx];
          var rawTranscript = pickBestTranscript(resultObj);
          if (!rawTranscript) continue;

          var spokenTokens = normToken(rawTranscript).split(" ").filter(Boolean);
          var alreadyConsumed = segConsumedMap[rIdx] || 0;

          if (alreadyConsumed >= spokenTokens.length) {
            if (resultObj.isFinal) {
              segConsumedMap[rIdx] = spokenTokens.length;
            }
            continue;
          }

          var progressMade = false;

          while (alreadyConsumed < spokenTokens.length && cA <= eA) {
            if (!currentUnits.length) prepareCurrentVerseUnits();

            // 0) Skip optional Isti'adhah (أعوذ بالله من الشيطان الرجيم)
            if (cA === sA && currentWordIdx === 0 && (spokenTokens.length - alreadyConsumed) >= 5) {
              var i5 = phoneticNorm(spokenTokens.slice(alreadyConsumed, alreadyConsumed + 5).join(" "));
              if (i5 === "\u0627\u0627\u0648\u0632 \u0628\u0627\u0644\u0644\u062A \u0645\u0646 \u0627\u0644\u0633\u064A\u062A\u0627\u0646 \u0627\u0644\u0631\u062C\u064A\u0645") {
                alreadyConsumed += 5;
                segConsumedMap[rIdx] = alreadyConsumed;
                progressMade = true;
                continue;
              }
            }

            // 1) Skip optional Basmala at start of Surahs 2..114
            if (cS !== 1 && cS !== 9 && cA === 1 && currentWordIdx === 0 && (spokenTokens.length - alreadyConsumed) >= 4) {
              var b4 = spokenTokens.slice(alreadyConsumed, alreadyConsumed + 4).join(" ");
              if (
                b4 === "\u0628\u0633\u0645 \u0627\u0644\u0644\u062A \u0627\u0644\u0631\u062d\u0645\u0646 \u0627\u0644\u0631\u062d\u064a\u0645" ||
                b4 === "\u0628\u0633\u0645 \u0627\u0644\u0644\u062A \u0627\u0644\u0631\u062d\u0645\u0627\u0646 \u0627\u0644\u0631\u062d\u064a\u0645"
              ) {
                alreadyConsumed += 4;
                segConsumedMap[rIdx] = alreadyConsumed;
                progressMade = true;
                continue;
              }
            }

            // 2) Smart Fatihah Verse 1 -> Verse 2 transition
            if (cS === 1 && cA === 1 && currentWordIdx === 0 && eA >= 2) {
              var v2Units = buildUthmaniWordUnits(gTxt(1, 2));
              if (v2Units.length && isWordMatch(spokenTokens[alreadyConsumed], v2Units[0].parts[0])) {
                completeAndLockCurrentAyah();
                progressMade = true;
                continue;
              }
            }

            var unit = currentUnits[currentWordIdx];

            // 3) Dedicated Muqatta'at (الحروف المقطعة) matcher
            if (unit.isMuq) {
              var accLetters = "";
              var consumedMuq = 0;
              var muqMatched = false;
              var muqPartial = false;
              var maxScan = Math.min(spokenTokens.length, alreadyConsumed + 6);

              for (var mIdx = alreadyConsumed; mIdx < maxScan; mIdx++) {
                var mappedL = MUQ_SPOKEN_TO_LETTER[spokenTokens[mIdx]];
                if (!mappedL) break;
                accLetters += mappedL;
                consumedMuq++;
                if (accLetters === unit.muqLetters) {
                  muqMatched = true;
                  break;
                }
                if (unit.muqLetters.indexOf(accLetters) !== 0) {
                  break;
                }
                muqPartial = true;
              }

              if (muqMatched) {
                alreadyConsumed += consumedMuq;
                segConsumedMap[rIdx] = alreadyConsumed;
                currentWordIdx++;
                lastErrorMsg = "";
                progressMade = true;
                if (currentWordIdx >= currentUnits.length) {
                  completeAndLockCurrentAyah();
                } else {
                  refreshSheet();
                }
                continue;
              }

              if (muqPartial && !resultObj.isFinal) {
                break;
              }
            }

            var needed = unit.parts.length;

            // 4) Sequential 1-to-1 or multi-part Uthmani word match
            if (!unit.isMuq && alreadyConsumed + needed <= spokenTokens.length) {
              var allPartsOk = true;
              for (var p = 0; p < needed; p++) {
                if (!isWordMatch(spokenTokens[alreadyConsumed + p], unit.parts[p])) {
                  allPartsOk = false;
                  break;
                }
              }
              if (allPartsOk) {
                alreadyConsumed += needed;
                segConsumedMap[rIdx] = alreadyConsumed;
                currentWordIdx++;
                lastErrorMsg = "";
                progressMade = true;
                if (currentWordIdx >= currentUnits.length) {
                  completeAndLockCurrentAyah();
                } else {
                  refreshSheet();
                }
                continue;
              }
            } else if (!unit.isMuq && !resultObj.isFinal) {
              break;
            }

            // 5) 2-to-1 split spoken word matching 1 Uthmani word (e.g. و بالآخرة <-> وبالآخرة, ومن ما <-> ومما, يا أيها <-> ياأيها)
            if (!unit.isMuq && needed === 1 && alreadyConsumed + 1 < spokenTokens.length) {
              var spW1 = spokenTokens[alreadyConsumed];
              var spW2 = spokenTokens[alreadyConsumed + 1];
              var idghamSplit = ((spW1 === "\u0648\u0645\u0646" || spW1 === "\u0645\u0646" || spW1 === "\u0639\u0646" || spW1 === "\u0627\u0646") ? (spW1.slice(0, -1) + spW2) : "");
              if (isWordMatch(spW1 + spW2, unit.parts[0]) || (idghamSplit && isWordMatch(idghamSplit, unit.parts[0]))) {
                alreadyConsumed += 2;
                segConsumedMap[rIdx] = alreadyConsumed;
                currentWordIdx++;
                lastErrorMsg = "";
                progressMade = true;
                if (currentWordIdx >= currentUnits.length) {
                  completeAndLockCurrentAyah();
                } else {
                  refreshSheet();
                }
                continue;
              }
            }

            // 6) 1-to-2 merged spoken word matching 2 Uthmani words (e.g. من ربهم <-> مربهم)
            if (!unit.isMuq && currentWordIdx + 1 < currentUnits.length && needed === 1 && currentUnits[currentWordIdx + 1].parts.length === 1) {
              var w1 = unit.parts[0];
              var w2 = currentUnits[currentWordIdx + 1].parts[0];
              var mergedTarget = w1 + w2;
              var idghamMerged = ((w1 === "\u0627\u0646" || w1 === "\u0645\u0646" || w1 === "\u0639\u0646" || w1 === "\u0627\u0645") ? (w1.slice(0, -1) + w2) : "");
              if (isWordMatch(spokenTokens[alreadyConsumed], mergedTarget) || (idghamMerged && isWordMatch(spokenTokens[alreadyConsumed], idghamMerged))) {
                alreadyConsumed += 1;
                segConsumedMap[rIdx] = alreadyConsumed;
                currentWordIdx += 2;
                lastErrorMsg = "";
                progressMade = true;
                if (currentWordIdx >= currentUnits.length) {
                  completeAndLockCurrentAyah();
                } else {
                  refreshSheet();
                }
                continue;
              }
            }

            // 7) Breath pause repeat tolerance (repeating the last 1-3 correct words to catch breath)
            var isBreathRepeat = false;
            for (var back = 1; back <= 3; back++) {
              if (currentWordIdx - back >= 0) {
                var prevU = currentUnits[currentWordIdx - back];
                if (!prevU.isMuq && prevU.parts.length === 1 && isWordMatch(spokenTokens[alreadyConsumed], prevU.parts[0])) {
                  isBreathRepeat = true;
                  break;
                }
              }
            }
            if (isBreathRepeat) {
              alreadyConsumed += 1;
              segConsumedMap[rIdx] = alreadyConsumed;
              continue;
            }

            // 8) Wrong word or skipped Ayah detection
            if (resultObj.isFinal) {
              var wrongHeard = spokenTokens.slice(alreadyConsumed).join(" ").trim();
              segConsumedMap[rIdx] = spokenTokens.length;
              if (wrongHeard.length <= 1) {
                break;
              }

              // Check if user jumped ahead to the next Ayah without reciting the current Ayah
              var jumpedToNextAyah = false;
              if (currentWordIdx === 0 && cA + 1 <= eA && alreadyConsumed + 1 < spokenTokens.length) {
                var nextVUnits = buildUthmaniWordUnits(gTxt(cS, cA + 1));
                if (nextVUnits.length >= 2 && !nextVUnits[0].isMuq && !nextVUnits[1].isMuq) {
                  if (isWordMatch(spokenTokens[alreadyConsumed], nextVUnits[0].parts[0]) && isWordMatch(spokenTokens[alreadyConsumed + 1], nextVUnits[1].parts[0])) {
                    jumpedToNextAyah = true;
                  }
                }
              }

              mistakes += 1;
              if (jumpedToNextAyah) {
                lastErrorMsg = "\u062A\u062E\u0637\u0651\u064A\u062A \u0627\u0644\u0622\u064A\u0629 (" + cA + ") \u2014 \u0627\u0642\u0631\u0623 \u0627\u0644\u0622\u064A\u0629 (" + cA + ") \u0623\u0648\u0644\u0627\u064B!";
                stB.innerHTML = '<span style="color:#ef4444;font-weight:bold;">\u26A0\uFE0F \u0627\u0646\u062A\u0642\u0644\u062A \u0644\u0644\u0622\u064A\u0629 (' + (cA + 1) + ') \u0648\u062A\u0631\u0643\u062A \u0627\u0644\u0622\u064A\u0629 (' + cA + ') \u2014 \u0627\u0642\u0631\u0623 \u0627\u0644\u0622\u064A\u0629 (' + cA + ') \u0623\u0648\u0644\u0627\u064B!</span>';
              } else if (currentWordIdx > 0) {
                var anchorWord = currentUnits[currentWordIdx - 1].display;
                lastErrorMsg = "\u062E\u0637\u0623 \u0623\u0648 \u0646\u0642\u0635 \u2014 \u0623\u0639\u062F \u0645\u0646 \u0628\u0639\u062F \u00AB" + anchorWord + "\u00BB";
                stB.innerHTML = '<span style="color:#ef4444;font-weight:bold;">\u26A0\uFE0F \u0643\u0644\u0645\u0629 \u063A\u064A\u0631 \u0645\u0637\u0627\u0628\u0642\u0629 (\u0633\u0645\u0639\u062A: \u00AB' + wrongHeard + '\u00BB) \u2014 \u0623\u0639\u062F \u0645\u0646 \u0628\u0639\u062F: \u00AB' + anchorWord + '\u00BB</span>';
              } else {
                lastErrorMsg = "\u062E\u0637\u0623 \u0641\u064A \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0622\u064A\u0629 (" + cA + ")";
                stB.innerHTML = '<span style="color:#ef4444;font-weight:bold;">\u26A0\uFE0F \u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0622\u064A\u0629 (' + cA + ') \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629 (\u0633\u0645\u0639\u062A: \u00AB' + wrongHeard + '\u00BB) \u2014 \u0623\u0639\u062F \u0627\u0644\u0622\u064A\u0629 (' + cA + ')</span>';
              }
              refreshSheet();
            }
            break;
          }

          if (progressMade && cA <= eA && !lastErrorMsg) {
            if (currentWordIdx > 0) {
              var lastSpokenGood = currentUnits[currentWordIdx - 1].display;
              stB.innerHTML = '<span style="color:#38bdf8;font-weight:bold;">\u2705 \u0645\u0645\u062A\u0627\u0632 (' + currentWordIdx + '/' + currentUnits.length + ') \u2014 \u0623\u0643\u0645\u0644 \u0627\u0644\u0622\u064A\u0629 (' + cA + ') \u0645\u0646 \u0628\u0639\u062F: \u00AB' + lastSpokenGood + '\u00BB</span>';
            } else {
              stB.innerHTML = '<span style="color:#10b981;font-weight:bold;">\u2705 \u0623\u062D\u0633\u0646\u062A! \u0627\u062A\u0644\u064F \u0627\u0644\u0622\u064A\u0629 (' + cA + ')</span>';
            }
          }
        }
      };

      inst.onend = function() {
        if (rc !== inst) return;
        segConsumedMap = {};
        if (isListening && ov.style.display !== "none" && cA <= eA) {
          restartTimer = setTimeout(function() {
            if (isListening && ov.style.display !== "none" && cA <= eA) {
              spawnRecognizerInstance();
            }
          }, 80);
        }
      };

      inst.onerror = function(ev) {
        if (rc !== inst) return;
        lastActivityTs = Date.now();
        var err = (ev && ev.error) ? ev.error : "";
        if (err === "no-speech" || err === "aborted") {
          return;
        }
        if (err === "not-allowed" || err === "service-not-allowed") {
          stopRecognitionCleanly();
          stB.innerHTML = '<span style="color:#ef4444;font-weight:bold;">\uD83D\uDD12 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u064A\u0645\u0646\u0639 \u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646: \u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A\u0642\u0648\u0646\u0629 \u0627\u0644\u0642\u0641\u0644/\u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u0628\u062C\u0627\u0646\u0628 \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u062E\u062A\u0631 \u00AB\u0633\u0645\u0627\u062D / Allow\u00BB.</span>';
          return;
        }
      };

      try {
        inst.start();
      } catch (e) {
        setTimeout(function() {
          if (isListening && ov.style.display !== "none" && cA <= eA) {
            spawnRecognizerInstance();
          }
        }, 250);
      }
    }

    function beginVoiceRecitation() {
      if ((recitedHtml === "" && currentWordIdx === 0) || cA > eA) resetSession();
      if (!currentUnits.length) prepareCurrentVerseUnits();
      var stB = document.getElementById("tsm-status");

      if (!currentUnits.length) {
        stB.innerHTML = '<span style="color:#ef4444;">\u26A0\uFE0F \u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0633\u0648\u0631\u0629 \u2014 \u0627\u0636\u063A\u0637 \u00AB\u062A\u062D\u0645\u064A\u0644/\u062A\u062D\u062F\u064A\u062B \u062D\u0632\u0645\u0629 \u0628\u062F\u0648\u0646 \u0646\u062A\u00BB.</span>';
        return;
      }

      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        stB.innerHTML = '<span style="color:#f59e0b;">\u26A0\uFE0F \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646\u061B \u0627\u0633\u062A\u062E\u062F\u0645 \u00AB\u062A\u0644\u0645\u064A\u062D \u0627\u0644\u0643\u0644\u0645\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629\u00BB.</span>';
        return;
      }

      stopRecognitionCleanly();
      isListening = true;
      stB.innerHTML = '<span style="color:#10b981;">\uD83C\uDFA4 \u0627\u0644\u0645\u062D\u0641\u0651\u0638 \u064A\u0633\u062A\u0645\u0639 \u0627\u0644\u0622\u0646... \u0627\u062A\u0644\u064F \u0627\u0644\u0622\u064A\u0629 (' + cA + ')</span>';

      spawnRecognizerInstance();

      watchdogTimer = setInterval(function() {
        if (!isListening || ov.style.display === "none" || cA > eA) {
          stopRecognitionCleanly();
          return;
        }
        if (Date.now() - lastActivityTs > 5000) {
          spawnRecognizerInstance();
        }
      }, 2500);
    }

    document.getElementById("tsm-start").onclick = function() {
      ensureQuranData(function() { beginVoiceRecitation(); });
    };
  }

  window.openTasmeeModal = openM;
  function lT(e){ if(e){ e.preventDefault(); e.stopPropagation(); } openM(); }

  function bB() {
    if (!document.getElementById("tasmee-fourth-btn")) {
      var all = document.querySelectorAll("button, a, div, span");
      for (var i = 0; i < all.length; i++) {
        var el = all[i], tx = (el.textContent || "").trim();
        if (tx.indexOf(tHub) !== -1 && tx.length < 45 && el.children.length <= 2) {
          el.innerHTML = el.innerHTML.replace("48", "49");
          var b = el.cloneNode(true);
          b.id = "tasmee-fourth-btn";
          b.removeAttribute("onclick");
          b.textContent = txtMain;
          b.style.marginTop = "12px";
          b.style.cursor = "pointer";
          b.addEventListener("click", lT);
          el.parentNode.insertBefore(b, el.nextSibling);
          break;
        }
      }
    }
    if (!document.getElementById("tasmee-top-nav")) {
      var nvs = document.querySelectorAll("button, a, div, span");
      for (var j = 0; j < nvs.length; j++) {
        var n = nvs[j];
        if ((n.textContent || "").trim() === tMushaf && n.offsetParent !== null) {
          var tg = (n.parentElement && (n.parentElement.tagName === "BUTTON" || n.parentElement.tagName === "A")) ? n.parentElement : n;
          var nb = tg.cloneNode(true);
          nb.id = "tasmee-top-nav";
          nb.removeAttribute("onclick");
          nb.textContent = txtNav;
          nb.style.cursor = "pointer";
          nb.addEventListener("click", lT);
          tg.parentNode.insertBefore(nb, tg.nextSibling);
          break;
        }
      }
    }
  }

  setInterval(bB, 250);
  if (document.readyState === "complete") bB();
  else window.addEventListener("load", bB);
})();