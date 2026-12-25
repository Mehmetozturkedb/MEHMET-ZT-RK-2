/**
 * Derleme Sağlayıcısı: anthology_diziler
 * src/anthology_diziler/index.js dosyasından oluşturulmuştur
 * Sürüm: v1.8.45 (antoloji derleme sistemi)
 */
var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  deneyin {
    mod'u döndür || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } yakala (e) {
    mod = 0, e'yi at;
  }
};
var __async = (__this, __arguments, generator) => {
  return new Promise((resolve, reject) => {
    var yerine getirildi = (değer) => {
      deneyin {
        step(generator.next(value));
      } yakala (e) {
        reject(e);
      }
    };
    var reddedildi = (değer) => {
      deneyin {
        step(generator.throw(value));
      } yakala (e) {
        reject(e);
      }
    };
    var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    adım((oluşturucu = oluşturucu.uygula(__bu, __argümanlar)).sonraki());
  });
};

// src/shared/quality.js
var require_quality = __commonJS({
  "src/shared/quality.js"(exports2, module2) {
    getQualityScore fonksiyonu {
      Eğer (!) ise 0 döndür;
      Eğer s.url yoksa 1 döndür;
      var q = ((s.quality || "") + " " + (s.title || "") + " " + (s.name || "")).toLowerCase();
      var score = 0;
      if (/\b(4k|2160p?|uhd)\b/.test(q)) score = 2160;
      aksi takdirde eğer (/\b(2k|1440p?|qhd)\b/.test(q)) skoru 1440 ise;
      aksi takdirde eğer (/\b(1080p?|fhd)\b/.test(q)) puan = 1080 ise;
      aksi takdirde eğer (/\b(720p?|hd)\b/.test(q)) puan = 720;
      aksi takdirde eğer (/\b(540p?)\b/.test(q)) puan = 540 ise;
      aksi takdirde eğer (/\b(480p?|sd)\b/.test(q)) puan = 480;
      aksi takdirde eğer (/\b(360p?)\b/.test(q)) puan = 360 ise;
      aksi takdirde eğer (/\b(240p?)\b/.test(q)) puan = 240 ise;
      if (score === 0 && s.title) {
        var text = s.title.toLowerCase();
        if (/\b(4k|2160p|uhd)\b/.test(text)) score = 2160;
        aksi takdirde eğer (/\b(2k|1440p|qhd)\b/.test(text)) puan = 1440 ise;
        aksi takdirde eğer (/\b(1080p|fhd)\b/.test(text)) puan = 1080 ise;
        aksi takdirde eğer (/\b(720p|hd)\b/.test(text)) puan = 720 ise;
        aksi takdirde eğer (/\b(480p|sd)\b/.test(text)) puan = 480 ise;
        aksi takdirde eğer (/\b(360p)\b/.test(text)) puan = 360 ise;
        aksi takdirde eğer (/\b(240p)\b/.test(text)) puan = 240 ise;
      }
      if (score === 0 && s.url) {
        var u = s.url.toLowerCase();
        if (/[\/_.-](2160p?|4k)[\/_.-]/.test(u)) score = 2160;
        aksi takdirde eğer (/[\/_.-](1440p?|2k)[\/_.-]/.test(u)) puan = 1440;
        aksi takdirde eğer (/[\/_.-](1080p?|fhd)[\/_.-]/.test(u)) puan = 1080;
        aksi takdirde eğer (/[\/_.-](720p?|hd)[\/_.-]/.test(u)) puan = 720;
        aksi takdirde eğer (/[\/_.-](480p?|sd)[\/_.-]/.test(u)) puan = 480 ise;
        aksi takdirde eğer (/[\/_.-](360p?)[\/_.-]/.test(u)) puan = 360;
      }
      var isDirectMp4 = s.format === "mp4" || s.type === "mp4" || !s.isHls && s.url && (s.url.endsWith(".mp4") || s.url.includes(".mp4?"));
      Eğer (isDirectMp4 && score > 0 ise) score += 1;
      puan döndür;
    }
    function sortStreamsByQuality2(streams) {
      Eğer dizi (streams) dizi değilse veya dizilerin uzunluğu 0 ise, diziyi döndür;
      return streams.slice().sort(function(a, b) {
        getQualityScore(b) - getQualityScore(a) değerini döndür;
      });
    }
    module2.exports = {
      getQualityScore,
      sortStreamsByQuality: sortStreamsByQuality2
    };
  }
});

// src/shared/config.js
var require_config = __commonJS({
  "src/shared/config.js"(exports2, module2) {
    var CONFIG_URL = "https://raw.githubusercontent.com/falsisdev/anthology/main/config.json";
    var CONFIG_TTL_MS = 10 * 60 * 1e3;
    var _cfg = null;
    var _cfgTime = 0;
    var _cfgInFlight = null;
    _cfgLocalRead() fonksiyonu {
      deneyin {
        if (typeof require === "undefined") return null;
        var fs = require("fs");
        var yol = require("yol");
        Eğer fs mevcut değilse veya yol mevcut değilse, null döndür;
        var dir = typeof __dirname !== "undefined" ? __dirname : "";
        var adaylar = [
          path.resolve(dir, "..", "config.json"),
          // providers/<name>.js
          yol.çözümle(dir, "..", "..", "config.json"),
          // src/<ad>/index.js
          path.resolve(dir, "config.json")
        ];
        for (var i = 0; i < candidates.length; i++) {
          if (fs.existsSync(candidates[i])) {
            return JSON.parse(fs.readFileSync(candidates[i], "utf8"));
          }
        }
      } yakala (e) {
        null döndür;
      }
      null döndür;
    }
    _cfgFetch() fonksiyonu {
      var sig;
      deneyin {
        if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") {
          sig = AbortSignal.timeout(1500);
        } aksi takdirde eğer (typeof AbortController !== "undefined") {
          var ctrl = new AbortController();
          setTimeout(function() {
            deneyin {
              Ctrl.abort();
            } yakala (e) {
            }
          }, 1500);
          sig = ctrl.signal;
        }
      } yakala (e) {
      }
      return fetch(CONFIG_URL, {
        başlıklar: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
          "Kabul Et": "application/json"
        },
        sinyal: sig
      }).then(function(res) {
        Eğer `res` hatası oluşursa ve `res` başarılı değilse, `error("config.json " + `res` ve `res`'in durumu)` hatası fırlatılır.
        if (typeof res.json === "function") return res.json();
        res.text().then(function(t) { } döndür
          JSON.parse(t) döndür;
        });
      });
    }
    function loadConfig2() {
      var şimdi = Tarih.şimdi();
      Eğer (_cfg && now - _cfgTime < CONFIG_TTL_MS) ise Promise.resolve(_cfg) değerini döndürün.
      if (_cfgInFlight) return _cfgInFlight;
      var local = _cfgLocalRead();
      if (local && typeof local === "object") {
        _cfg = yerel;
        _cfgTime = şimdi;
        Promise.resolve(_cfg) döndür;
      }
      _cfgInFlight = _cfgFetch().then(function(c) {
        _cfg = c && typeof c === "object" ? c : {};
        _cfgTime = Date.now();
        _cfgInFlight = null;
        _cfg'yi döndür;
      }).catch(function() {
        _cfg = _cfg || null;
        _cfgTime = Date.now();
        _cfgInFlight = null;
        _cfg'yi döndür;
      });
      return _cfgInFlight;
    }
    fonksiyon val2(pathStr) {
      if (!_cfg || !pathStr) return void 0;
      var parts = String(pathStr).split(".");
      var cur = _cfg;
      for (var i = 0; i < parts.length; i++) {
        if (cur == null || typeof cur !== "object") return void 0;
        cur = cur[parts[i]];
      }
      return cur;
    }
    fonksiyon wrapAll2(obj, pre) {
      var out = {};
      for (var k in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, k)) {
          if (typeof obj[k] === "function") {
            (fonksiyon(ad, fonksiyon) {
              out[name] = function() {
                var self = this;
                var argümanlar = argümanlar;
                var chain = pre ? pre() : Promise.resolve();
                return chain.then(function() {
                  return fn.apply(self, args);
                });
              };
            })(k, obj[k]);
          } aksi halde {
            out[k] = obj[k];
          }
        }
      }
      return out;
    }
    if (typeof module2 !== "undefined" && module2.exports) {
      module2.exports = { loadConfig: loadConfig2, val: val2, wrapAll: wrapAll2 };
    }
  }
});

// src/shared/http.js
var require_http = __commonJS({
  "src/shared/http.js"(exports2, module2) {
    var DEFAULT_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, Gecko gibi) Chrome/124.0.0.0 Safari/537.36";
    function timeoutSignal2(ms) {
      if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") {
        AbortSignal.timeout(ms) değerini döndür;
      }
      var denetleyici = new AbortController();
      setTimeout(function() {
        controller.abort();
      }, ms);
      return controller.signal;
    }
    fonksiyon fetchWithTimeout(url, seçenekler, ms) {
      ms = ms || 1e4;
      seçenekler = seçenekler || {};
      eğer (!options.signal) {
        options.signal = timeoutSignal2(ms);
      }
      eğer (!options.headers) {
        options.headers = {};
      }
      if (!options.headers["User-Agent"] && !options.headers["user-agent"]) {
        options.headers["User-Agent"] = DEFAULT_UA;
      }
      return fetch(url, options);
    }
    module2.exports = {
      DEFAULT_UA,
      timeoutSignal: timeoutSignal2,
      fetchWithTimeout
    };
  }
});

// src/shared/turkish_series.js
var require_turkish_series = __commonJS({
  "src/shared/turkish_series.js"(exports2, module2) {
    var TMDB_API_BASE = "https://api.themoviedb.org/3";
    function normalizeSeriesId2(raw) {
      var out = { id: "", kind: "unknown", season: 0, episode: 0 };
      if (typeof raw !== "string") return out;
      var val2 = raw.trim();
      var seg = val2.split(":");
      if (bölüm.uzunluk >= 3 && /^\d+$/.test(bölüm[bölüm.uzunluk - 1]) && /^\d+$/.test(bölüm[bölüm.uzunluk - 2])) {
        out.sezon = parseInt(seg[seg.length - 2], 10);
        out.episode = parseInt(seg[seg.length - 1], 10);
        segment = segment.slice(0, segment.uzunluk - 2);
        val2 = seg.join(":");
      } else if (seg.length === 2 && /^\d+$/.test(seg[1])) {
        out.episode = parseInt(seg[1], 10);
        val2 = seg[0];
      }
      var core = String(val2).trim();
      çekirdek = çekirdek.değiştir(/^(cinemata|cine|tmdb|tvdb|imdb|metadata|mal|id|movieid|seriesid|showid|slug|tv):/i, "");
      eğer (/^tt\d+$/i.test(core)) {
        out.id = core;
        out.kind = "imdb";
      } aksi takdirde eğer (/^\d+$/.test(core)) {
        out.id = core;
        out.kind = "tmdb";
      } aksi takdirde (çekirdek) {
        out.id = core;
        out.kind = "başlık";
      }
      return out;
    }
    asciiFold2 fonksiyonu {
      s = String(s || "");
      deneyin {
        if (typeof s.normalize === "function") s = s.normalize("NFD");
      } yakala (e) {
      }
      s = s.replace(/[\u0300-\u036f]/g, "");
      s = s.toLowerCase();
      var harita = { "\xE7": "c", "\u011F": "g", "\u0131": "i", "\u0130": "i", "\xF6": "o", "\u015F": "s", "\xFC": "u", "\xE2": "a", "\xEE": "i", "\xFB": "sen" };
      var out = "";
      for (var i = 0; i < s.length; i++) {
        var ch = s.charAt(i);
        out += map[ch] !== void 0 ? map[ch] : ch;
      }
      return out;
    }
    function cleanTitle2(t) {
      return asciiFold2(String(t || "")).replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
    }
    fonksiyon tokensMatch(a, b) {
      var ta = cleanTitle2(a).split(" ").filter(function(x) {
        x.length > 1 döndür;
      });
      var tb = cleanTitle2(b).split(" ").filter(function(x) {
        x.length > 1 döndür;
      });
      Eğer (ta.length veya tb.length değilse) 0 döndür;
      var hits = 0;
      for (var i = 0; i < ta.length; i++) {
        for (var j = 0; j < tb.length; j++) {
          eğer (ta[i] === tb[j]) {
            hits++;
            kesme;
          }
        }
      }
      return hits / Math.max(ta.length, tb.length);
    }
    tmdbJson fonksiyonu (url) {
      return __async(this, null, function* () {
        deneyin {
          var res = yield fetch(url, {
            başlıklar: {
              "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
              "Kabul Et": "application/json"
            }
          });
          Eğer (!res.ok) ise null döndür;
          return yield res.json();
        } yakala (e) {
          null döndür;
        }
      });
    }
    fonksiyon pickResults(data, preferTv) {
      Eğer veri yoksa, null döndür;
      eğer (tercihTV ise) {
        Eğer (data.tv_results && data.tv_results[0]) ise, "tv" türünde bir değer döndür;
        Eğer (data.movie_results && data.movie_results[0]) ise, "movie" türünde bir değer döndür;
      } aksi halde {
        Eğer (data.movie_results && data.movie_results[0]) ise, "movie" türünde bir değer döndür;
        Eğer (data.tv_results && data.tv_results[0]) ise, "tv" türünde bir değer döndür;
      }
      null döndür;
    }
    functionsololSeriesInfo2(rawId, mediaType, apiKey) {
      return __async(this, null, function* () {
        var out = { title: "", origTitle: "", numericId: "", imdbId: "", aliases: [], seasons: [], kind: "unknown", type: "tv" };
        var key = apiKey || "500330721680edb6d5f7f12ba7cd9023";
        var norm = normalizeSeriesId2(rawId);
        Eğer (!norm.id) ise çıkış yap;
        out.kind = norm.kind;
        var wantTv = mediaType === "tv" || mediaType === "series" || mediaType === "show" || norm.season > 0 || norm.kind !== "movie";
        if (mediaType === "movie") wantTv = false;
        var numericId = "";
        var adı = "";
        var orijinal = "";
        var FoundType = wantTv ? "tv" : "film";
        if (norm.kind === "imdb") {
          var fd = yield tmdbJson(TMDB_API_BASE + "/find/" + norm.id + "?api_key=" + key + "&external_source=imdb_id&language=tr-TR");
          var hit = pickResults(fd, wantTv);
          if (!hit && wantTv) {
            isabet = pickResults(fd, false);
          }
          eğer (hit) {
            foundType = hit.type;
            numericId = String(hit.item.id);
            ad = isabet.öğe.adı || isabet.öğe.başlığı || "";
            orijinal = hit.item.orijinal_adı || hit.item.orijinal_başlığı || "";
          }
        } aksi takdirde eğer (norm.kind === "tmdb") {
          numericId = norm.id;
        } aksi halde {
          var sd = yield tmdbJson(TMDB_API_BASE + "/search/tv?query=" + encodeURIComponent(norm.id) + "&api_key=" + key + "&language=tr-TR&page=1");
          var results = sd && sd.results || [];
          var best = null;
          var bestScore = -1;
          var target = cleanTitle2(norm.id);
          for (var i = 0; i < results.length; i++) {
            var r = sonuçlar[i];
            var puan = tokensMatch(r.name, norm.id);
            if (cleanTitle2(r.name) === target) score = 1;
            eğer (puan > en iyipuan) {
              bestScore = puan;
              en iyi = r;
            }
          }
          Eğer (!best && results.length > 0 ise) best = results[0];
          eğer (en iyi) {
            numericId = String(best.id);
            isim = en iyi isim || "";
            orijinal = en iyi.orijinal_isim || "";
          }
        }
        Eğer (!numericId) doğru değilse, çıkış yap;
        out.numericId = numericId;
        out.type = foundType;
        var dres = yield tmdbJson(TMDB_API_BASE + "/" + foundType + "/" + numericId + "?api_key=" + key + "&language=tr-TR");
        eğer (dres) {
          isim = dres.adı || dres.unvanı || isim;
          orijinal = dres.orijinal_adı || dres.orijinal_başlığı || orijinal;
          out.originalLanguage = dres.original_language || "";
          out.originCountry = Array.isArray(dres.origin_country) ? dres.origin_country : [];
          if (foundType === "tv" && dres.seasons) out.seasons = dres.seasons;
        }
        çıkış.başlık = ad || norm.kimlik;
        out.origTitle = original || name || norm.id;
        var ext = yield tmdbJson(TMDB_API_BASE + "/" + foundType + "/" + numericId + "/external_ids?api_key=" + key);
        if (ext && ext.imdb_id) {
          out.imdbId = ext.imdb_id;
          out.aliases.push(ext.imdb_id);
        }
        var trs = yield tmdbJson(TMDB_API_BASE + "/" + foundType + "/" + numericId + "/translations?api_key=" + key);
        eğer (trs && trs.translations) {
          for (var t = 0; t < trs.translations.length; t++) {
            var trName = trs.translations[t].data && trs.translations[t].data.name;
            if (trName && trName !== name && trName !== original) {
              out.aliases.push(trName);
            }
          }
        }
        if (foundType === "movie") {
          var alt = yield tmdbJson(TMDB_API_BASE + "/movie/" + numericId + "/alternative_titles?api_key=" + key + "&country=TR");
          eğer (alt && alt.başlıklar) {
            for (var a = 0; a < alt.titles.length; a++) {
              var tn = alt.titles[a].title;
              Eğer (tn && tn !== name && tn !== original && out.aliases.indexOf(tn) === -1) ise, out.aliases.push(tn);
            }
          }
        }
        var görüldü = {};
        seen[asciiFold2(name)] = true;
        seen[asciiFold2(original)] = true;
        var takma adlar = [];
        for (var k = 0; k < out.aliases.length; k++) {
          var fa = asciiFold2(out.aliases[k]);
          if (!fa || seen[fa]) continue;
          seen[fa] = true;
          aliases.push(out.aliases[k]);
        }
        Eğer takma adların uzunluğu 8'den büyükse, takma adların uzunluğuna 8 değerini atayın.
        out.aliases = aliases;
        return out;
      });
    }
    function seriesSearchTitles2(show) {
      var başlıklar = [];
      push(t) fonksiyonu {
        t = String(t || "").trim();
        eğer (!t) ise geri dön;
        for (var k = 0; k < titles.length; k++) {
          if (asciiFold2(titles[k]) === asciiFold2(t)) return;
          Eğer (asciiFold2(titles[k]) === asciiFold2(t).replace(/[^a-z0-9]+/g, " ").trim() && asciiFold2(t).replace(/[^a-z0-9]+/g, " ").trim() === asciiFold2(titles[k]).replace(/[^a-z0-9]+/g, " ").trim()) ise, işlemi sonlandır;
        }
        titles.push(t);
      }
      push(show && show.title);
      push(show && (show.orig || show.origTitle));
      push(show && show.name);
      var als = show && (show.alt || show.aliases);
      eğer (als) {
        for (var j = 0; j < als.length; j++) push(als[j]);
      }
      başlıkları döndür;
    }
    module2.exports = {
      normalizeSeriesId: normalizeSeriesId2,
      resolveSeriesInfo: resolveSeriesInfo2,
      seriesSearchTitles: seriesSearchTitles2,
      asciiFold: asciiFold2
    };
  }
});

// src/shared/ytmp4.js
var require_ytmp4 = __commonJS({
  "src/shared/ytmp4.js"(exports2, module2) {
    var { timeoutSignal: timeoutSignal2 } = require_http();
    function resolveYouTubeMp42(ytId) {
      return __async(this, null, function* () {
        deneyin {
          var anahtar = "AIzaSyAO_FJ2SlqU8Q4STEHLGCilw_Y9_11qcW8";
          var res = yield fetch("https://www.youtube.com/youtubei/v1/player?key=" + key, {
            yöntem: "POST",
            başlıklar: {
              "Content-Type": "application/json",
              "User-Agent": "com.google.android.youtube/20.10.38 (Linux; U; Android 11) gzip"
            },
            gövde: JSON.stringify({
              bağlam: { istemci: { istemciAdı: "ANDROID", istemciSürümü: "20.10.38" } },
              videoId: ytId
            }),
            sinyal: timeoutSignal2(6e3)
          });
          Eğer (!res.ok) ise null döndür;
          var data = yield res.json();
          Eğer (!data.streamingData) mevcut değilse, null döndür;
          var ayrıntıları = data.videoDetails || {};
          var yazar = ayrıntılar.yazar || hükümsüz;
          var channelId = details.channelId || null;
          var videoTitle = details.title || null;
          var viewCount = details.viewCount || null;
          var durationSec = parseInt(details.lengthSeconds || "0", 10) || 0;
          eğer (data.streamingData.hlsManifestUrl) {
            return {
              url: data.streamingData.hlsManifestUrl,
              kalite: "1080p",
              isHls: true,
              biçim: "hls",
              yazar,
              channelId,
              videoBaşlığı,
              görüntüleme sayısı
              süreSn,
              başlıklar: { "User-Agent": "com.google.android.youtube/20.10.38 (Linux; U; Android 11) gzip" }
            };
          }
          eğer (data.streamingData.formats) {
            var formatlar = data.streamingData.formats.filter(function(f) {
              return f.url && (f.mimeType || "").indexOf("mp4") !== -1;
            });
            eğer (biçimlerin uzunluğu > 0) {
              return {
                url: formats[0].url,
                kalite: formatlar[0].kaliteEtiketi || "360p",
                isHls: false,
                biçim: "mp4",
                yazar,
                channelId,
                videoBaşlığı,
                görüntüleme sayısı
                süreSn,
                başlıklar: { "User-Agent": "com.google.android.youtube/20.10.38 (Linux; U; Android 11) gzip" }
              };
            }
          }
        } yakala (e) {
        }
        null döndür;
      });
    }
    module2.exports = { resolveYouTubeMp4: resolveYouTubeMp42 };
    if (typeof globalThis !== "undefined") globalThis.resolveYouTubeMp4 = resolveYouTubeMp42;
  }
});

// src/anthology_diziler/index.js
var { sortStreamsByQuality } = require_quality();
var { loadConfig, val, wrapAll } = require_config();
var { timeoutSignal } = require_http();
var { normalizeSeriesId, resolveSeriesInfo, seriesSearchTitles } = require_turkish_series();
var { resolveYouTubeMp4 } = require_ytmp4();
var _cfgReady = null;
cfgReady() fonksiyonu {
  eğer (!_cfgReady) {
    _cfgReady = loadConfig().then(function() {
      var v;
      v = val("urls.series.anthology_diziler");
      if (v && v'nin türü "object" ise) {
        if (v.now) NOW_BASE = String(v.now).replace(/\/+$/, "");
        if (v.show) SHOW_BASE = String(v.show).replace(/\/+$/, "");
        if (v.kanald) KANALD_BASE = String(v.kanald).replace(/\/+$/, "");
        if (v.atv) ATV_BASE = String(v.atv).replace(/\/+$/, "");
        if (v.star) STAR_BASE = String(v.star).replace(/\/+$/, "");
        if (v.trt1) TRT1_BASE = String(v.trt1).replace(/\/+$/, "");
        if (v.tv2) TV2_BASE = String(v.tv2).replace(/\/+$/, "");
      }
    });
  }
  _cfgReady'i döndür;
}
var NOW_BASE = "https://www.nowtv.com.tr";
var SHOW_BASE = "https://www.showtv.com.tr";
var KANALD_BASE = "https://www.kanald.com.tr";
var ATV_BASE = "https://www.atv.com.tr";
var STAR_BASE = "https://www.startv.com.tr";
var TRT1_BASE = "https://www.trt1.com.tr";
var TV2_BASE = "https://www.tv2.com.tr";
var TMDB_API_KEY = "500330721680edb6d5f7f12ba7cd9023";
var BAŞLIKLAR = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
  "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "tr-TR,tr;q=0.9,en;q=0.8"
};
var useTimeoutSignal = timeoutSignal;
asciiFold fonksiyonu {
  s = String(s || "");
  deneyin {
    if (typeof s.normalize === "function") s = s.normalize("NFD");
  } yakala (e) {
  }
  s = s.replace(/[\u0300-\u036f]/g, "");
  var harita = { "\xE7": "c", "\u011F": "g", "\u0131": "i", "\u0130": "I", "\xF6": "o", "\u015F": "s", "\xFC": "u", "\xE2": "a", "\xEE": "i", "\xFB": "sen" };
  var out = "";
  var lower = s.toLowerCase();
  for (var i = 0; i < lower.length; i++) {
    var ch = lower.charAt(i);
    out += map[ch] !== void 0 ? map[ch] : ch;
  }
  return out;
}
slugify fonksiyonu {
  return asciiFold(s).replace(/[^a-z0-9]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").trim();
}
function cleanTitle(t) {
  return asciiFold(String(t || "")).replace(/[^a-z0-9]+/g, " ").trim();
}
decodeHtmlEntities fonksiyonu (str) {
  if (!str) return "";
  return String(str).replace(/"/g, '"').replace(/'/g, "'").replace(/'/g, "'").replace(/&/g, "&").replace(/</g, "<").replace(/>/g, ">").replace(/ /g, " ").replace(/&#(\d+);/g, function(m, d) {
    return String.fromCharCode(parseInt(d, 10));
  });
}
fonksiyon fadeFetch(url, opts, ms) {
  seçenekler = seçenekler || {};
  opts.signal = useTimeoutSignal(ms || 15e3);
  seçenekler.başlıklar = seçenekler.başlıklar || {};
  Eğer `opts.headers["User-Agent"]` değeri `opts.headers["User-Agent"]` değilse, `opts.headers["User-Agent"]` değerini `HEADERS["User-Agent"]` olarak ayarlayın.
  return fetch(url, opts);
}
fonksiyon fetchText(url, opts, ms) {
  return __async(this, null, function* () {
    return yield fetchBody(url, opts, ms);
  });
}
fonksiyon fetchBody(url, opts, ms) {
  return __async(this, null, function* () {
    var r = yield fadeFetch(url, opts, ms);
    var t = yield r.text().catch(function() {
      return "";
    });
    r.ok ? t : t; döndür.
  });
}
fonksiyon fetchJson(url, opts, ms) {
  return __async(this, null, function* () {
    var t = yield fetchText(url, opts, ms);
    Eğer (!t) ise null döndür;
    deneyin {
      JSON.parse(t) döndür;
    } yakala (e) {
      null döndür;
    }
  });
}
fonksiyon mkStream(url, etiket, format, isHls, kalite, başlıklar) {
  return {
    url,
    adı: "Anthology Dizi",
    başlık: "\u231C Antoloji Dizisi \u231F | " + etiket,
    kalite: kalite || "1080p",
    biçim,
    isHls,
    başlıklar: başlıklar || { "User-Agent": BAŞLIKLAR["User-Agent"] }
  };
}
fonksiyon nowEpisodePage(showSlug, episodeNum) {
  return __async(this, null, function* () {
    deneyin {
      var html = yield fetchText(NOW_BASE + "/" + showSlug + "/bolum/" + episodeNum);
      Eğer (!html) ise null döndür;
      var vid = (html.match(/video_id["']?\s*[:=]\s*["']?(\d+)/i) || [])[1];
      Eğer vid yoksa, null döndür;
      var r = yield fetch(NOW_BASE + "/ajax/stream", {
        yöntem: "POST",
        başlıklar: {
          "User-Agent": HEADERS["User-Agent"],
          "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
          "X-Requested-With": "XMLHttpRequest",
          "Origin": NOW_BASE,
          "Referer": NOW_BASE + "/"
        },
        gövde: "video_id=" + vid,
        sinyal: useTimeoutSignal(15e3)
      });
      Eğer (!r.ok) ise null döndür;
      var j = yield r.json().catch(function() {
        null döndür;
      });
      Eğer j değeri 200 değilse veya j.video_url değeri 200 değilse, null döndür;
      return mkStream(j.video_url, "NOW TV | " + showSlug + " EP" + episodeNum, "hls", true, "1080p", { "User-Agent": HEADERS["User-Agent"], "Referer": NOW_BASE + "/" });
    } yakala (e) {
      null döndür;
    }
  });
}
parseShowHorMedia fonksiyonu (html) {
  var m = html.match(/data-hope-video=['"]/i);
  var gövde = null;
  eğer (m) {
    var q = m[0][m[0].length - 1];
    var b = html.slice(m.index + m[0].length);
    var out = "", esc = false;
    for (var k2 = 0; k2 < b.length; k2++) {
      var ch = b[k2];
      eğer (esc) {
        out += ch;
        esc = false;
      } aksi halde eğer (ch === "\\") {
        out += ch;
        esc = true;
      } aksi takdirde eğer (ch === q) {
        kesme;
      } aksi takdirde out += ch;
    }
    gövde = çıkış;
  }
  if (body !== null) {
    var j;
    deneyin {
      j = JSON.parse(body.replace(/"/g, '"'));
    } yakala (e) {
      j = null;
    }
    var mm = j && j.media && j.media.m3u8 || [];
    var src = "";
    for (var k = 0; k < mm.length; k++) {
      if (mm[k] && typeof mm[k].src === "string") {
        src = mm[k].src;
        kesme;
      }
      if (typeof mm[k] === "string") {
        src = mm[k];
        kesme;
      }
    }
    Eğer (kaynak) ise, kaynağı döndür;
  }
  var vm = html.match(/https:\/\/vmcdn\.ciner\.com\.tr\/[^"'\s\\]+\.m3u8[^"'\s\\]*/i);
  eğer (vm) ise vm[0]'ı döndür;
  return "";
}
fonksiyon showEpisodePage(showSlug, seasonNum, episodeNum) {
  return __async(this, null, function* () {
    deneyin {
      var slugEsc = String(showSlug).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      var listUrls = [
        SHOW_BASE + "/dizi/tanitim/" + showSlug,
        SHOW_BASE + "/kanal/dizi/tum_bolumler/" + showSlug
      ];
      var targetUrl = "";
      for (var li = 0; li < listeUrls.uzunluğu; li++) {
        var listing = yield fetchText(listUrls[li]);
        eğer (!liste) devam et;
        var re = new RegExp("(\\/dizi\\/tum_bolumler\\/" + slugEsc + "(?:-sezon-(\\d+))?-bolum-(\\d+)-izle\\/\\d+)", "gi");
        var m;
        while ((m = re.exec(listing)) !== null) {
          var sN = m[2] ? parseInt(m[2], 10) : 1;
          var eN = parseInt(m[3], 10);
          if (eN === parseInt(bölümNum, 10) && (!m[2] || sN === parseInt(sezonNum, 10))) {
            targetUrl = m[1];
            kesme;
          }
        }
        if (targetUrl) break;
      }
      eğer (targetUrl) {
        var html = yield fetchText(SHOW_BASE + targetUrl);
        eğer (html) {
          var src = parseShowHorMedia(html);
          if (src) return mkStream(src, "Show TV | " + showSlug + " S" + seasonNum + "E" + episodeNum, "hls", true, "1080p", { "User-Agent": HEADERS["User-Agent"], "Referer": SHOW_BASE + "/" });
        }
      }
    } yakala (e) {
    }
    null döndür;
  });
}
fonksiyon kanaldEpisode(showSlug, episodeNum) {
  return __async(this, null, function* () {
    deneyin {
      var kBase = KANALD_BASE.replace("://kanald.com.tr", "://www.kanald.com.tr");
      var urls = [
        kBase + "/" + showSlug + "/bolumler/" + showSlug + "-" + episodeNum + "-bolum",
        kBase + "/" + showSlug + "/bolumler/" + episodeNum + "-bolum"
      ];
      for (var i = 0; i < urls.length; i++) {
        var html = yield fetchText(urls[i]);
        if (!html) continue;
        var m3 = html.match(/https?:\/\/kanaldvod\.duhnet\.tv\/[^"'\s\\]+\.smil\/playlist\.m3u8[^"'\s\\]*/i);
        if (m3) return mkStream(m3[0], "KanalD | " + showSlug + " EP" + episodeNum, "hls", true, "1080p", { "User-Agent": HEADERS["User-Agent"], "Referer": kBase + "/" });
      }
    } yakala (e) {
    }
    null döndür;
  });
}
starResolve(rid) fonksiyonu {
  return __async(this, null, function* () {
    deneyin {
      var reference = "StarTv_" + rid;
      var url = "https://dygvideo.dygdigital.com/api/video_info?akamai=true&PublisherId=1&ReferenceId=" + encodeURIComponent(reference) + "&SecretKey=NtvApiSecret2014*";
      var j = yield fetchJson(url, {}, 2e4);
      Eğer (!j || !j.data || !j.data.flavors || !j.data.flavors.hls) mevcut değilse, null döndür;
      var akışlar = [];
      streams.push(mkStream(j.data.flavors.hls, "Star TV | " + reference, "hls", true, "1080p", { "User-Agent": HEADERS["User-Agent"], "Referer": STAR_BASE + "/" }));
      (j.data.flavors içindeki k değişkeni için) {
        Eğer (!Object.prototype.hasOwnProperty.call(j.data.flavors, k)) devam et;
        var v = j.data.flavors[k];
        if (typeof v === "string" && /\.mp4(?:\?|$)/i.test(v)) {
          streams.push(mkStream(v, "Star TV | " + reference + " [MP4]", "mp4", false, "1080p", { "User-Agent": HEADERS["User-Agent"], "Referer": STAR_BASE + "/" }));
        }
      }
      dönüş akışları;
    } yakala (e) {
      null döndür;
    }
  });
}
fonksiyon starEpisode(showSlug, episodeNum) {
  return __async(this, null, function* () {
    deneyin {
      var urls = [
        STAR_BASE + "/dizi/" + showSlug + "/bolumler/" + bölümNum + "-bolum",
        STAR_BASE + "/dizi/" + showSlug + "/bolumler/" + bölümNum + "-bolum-final",
        STAR_BASE + "/" + showSlug + "/" + bölümNum + "-bolum-izle"
      ];
      for (var i = 0; i < urls.length; i++) {
        var html = yield fetchText(urls[i]);
        if (!html) continue;
        var rid = (html.match(/referenceId[:"]?\s*["']?([a-f0-9]{24})/i) || html.match(/\b([a-f0-9]{24})\b/) || [])[1];
        if (rid) return yield starResolve(rid);
      }
    } yakala (e) {
    }
    null döndür;
  });
}
fonksiyon atvEpisode(showSlug, episodeNum) {
  return __async(this, null, function* () {
    deneyin {
      var html = verim fetchText(ATV_BASE + "/" + showSlug + "/" + bölümNum + "-bolum/izle");
      Eğer (!html) ise null döndür;
      var vid = (html.match(/name="videoId"\s+value="([^"]+)"/) || [])[1] || (html.match(/data-video[-]?id["']?\s*[:=]\s*["']?([a-f0-9-]{6,})/i) || [])[1];
      eğer (!vid) {
        var alt = (html.match(/videoId["']?\s*[:=]\s*["']?([a-f0-9-]{6,})/i) || [])[1];
        eğer (alt) vid = alt;
      }
      Eğer vid yoksa, null döndür;
      var gv = yield fetchJson("https://videojs.tmgrup.com.tr/getvideo/0fe2a405-8afa-4238-b429-e5f96aec3a5c/" + vid, { "Referer": ATV_BASE + "/" }, 15e3);
      if (gv && gv.video && gv.video.VideoUrl && gv.video.VideoUrl.indexOf("http") === 0) {
        return mkStream(gv.video.VideoUrl, "ATV | " + showSlug + " EP" + episodeNum, "hls", true, "1080p", { "User-Agent": HEADERS["User-Agent"], "Referer": ATV_BASE + "/" });
      }
    } yakala (e) {
    }
    null döndür;
  });
}
fonksiyon tv2Bölüm(diziSlug, bölümNum, sezonNum) {
  return __async(this, null, function* () {
    deneyin {
      var yollar = [
        "/diziler/arsiv/" + showSlug + "/bolumler",
        "/diziler/guncel/" + showSlug + "/bolumler",
        "/programlar/arsiv/" + showSlug + "/bolumler",
        "/programlar/guncel/" + showSlug + "/bolumler"
      ];
      var slugEsc = String(showSlug).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      var url, foundPage = "";
      for (var p = 0; p < paths.length; p++) {
        url = TV2_BASE + paths[p];
        var listing = yield fetchText(url);
        eğer (!liste) devam et;
        var re = new RegExp("(\\/(?:diziler|programlar)\\/(?:arsiv|guncel)\\/" + slugEsc + "\\/bolumler\\/" + slugEsc + "-(\\d+)-bolum)", "gi");
        var m;
        while ((m = re.exec(listing)) !== null) {
          if (parseInt(m[2], 10) === parseInt(episodeNum, 10)) {
            foundPage = m[1];
            kesme;
          }
        }
        if (foundPage) break;
      }
      Eğer (!foundPage) mevcut değilse, null döndür;
      var html = yield fetchText(TV2_BASE + foundPage);
      Eğer (!html) ise null döndür;
      var cid = (html.match(/data-id="([a-zA-Z0-9]{20,})"/) || [])[1] || (html.match(/data-id\s*=\s*"([a-zA-Z0-9]{20,})"/) || [])[1];
      Eğer cid yoksa, null döndür;
      var j = verim fetchJson(TV2_BASE + "/action/media/" + cid, { "Yönlendiren": TV2_BASE + "/" }, 15e3);
      Eğer j değeri "Success" değilse veya j.Media değeri "Success" değilse veya j.Media.Link değeri "SecurePath" değilse, null döndür;
      var secure = j.Media.Link.SecurePath || "";
      var defaultSvc = (j.Media.Link.DefaultServiceUrl || "https://tv2vod.duhnet.tv").replace(/\/+$/, "");
      var full;
      if (/^https?:/i.test(secure)) full = secure;
      aksi takdirde eğer (secure.indexOf("//") === 0 ise full = "https:" + secure;
      aksi takdirde full = defaultSvc + "/" + secure.replace(/^\/+/, "");
      return mkStream(full, "TV2 | " + showSlug + " EP" + episodeNum, "hls", true, "1080p", { "User-Agent": HEADERS["User-Agent"], "Referer": TV2_BASE + "/" });
    } yakala (e) {
    }
    null döndür;
  });
}
fonksiyon trt1Bölüm(başlık, bölümNumarası) {
  return __async(this, null, function* () {
    deneyin {
      var query = title + " " + episodeNum + ". B\xF6l\xFCm";
      var html = yield fetchText("https://www.youtube.com/results?search_query=" + encodeURIComponent(query), { "User-Agent": HEADERS["User-Agent"] }, 1e4);
      Eğer (!html) ise null döndür;
      var ids = [];
      var re = /"videoId":"([a-zA-Z0-9_-]{11})"/g;
      var m;
      while ((m = re.exec(html)) !== null && ids.length < 6) ids.push(m[1]);
      var titleFold = cleanTitle(title);
      var epBoundary = new RegExp("(?:^|[^0-9])" + parseInt(episodeNum, 10) + "(?:[^0-9]|$)");
      var görüldü = {};
      for (var i = 0; i < ids.length; i++) {
        eğer (görüldüyse[id[i]]) devam et;
        seen[ids[i]] = true;
        var st = yield resolveYouTubeMp4(ids[i]);
        eğer (!st) devam et;
        Eğer (st.durationSec > 0 && st.durationSec < 900) devam et;
        var vtFold = cleanTitle(st.videoTitle || "");
        if (/fragman|teaser|on izleme|tanitim/.test(vtFold)) devam et;
        if (vtFold.indexOf(titleFold) !== -1 && epBoundary.test(vtFold)) {
          [mkStream(st.url, "TRT1 | " + title + " EP" + episodeNum + " (YouTube)", st.format, st.isHls, st.quality || "1080p", st.headers)] döndür;
        }
      }
    } yakala (e) {
    }
    null döndür;
  });
}
parseRawId fonksiyonu (raw) {
  if (raw.indexOf(":") !== -1) {
    var parçalar = ham.bölünmüş(":");
    var sNum = 1, eNum = 1;
    for (var i = 0; i < parts.length; i++) {
      var n = parseInt(parçalar[i], 10);
      Eğer (!isNaN(n) && i === parts.length - 1) ise eNum = n;
      aksi takdirde eğer (!isNaN(n) && i === parts.length - 2) sNum = n;
    }
    return { slug: decodeURIComponent(parts[parts.length - 1]), sNum, eNum };
  }
  return { slug: "", sNum: 1, eNum: 1 };
}
fonksiyon resolveNetworks(başlık, anahtar kelimeler) {
  return __async(this, null, function* () {
    var adaylar = [];
    var görüldü = {};
    add(s) fonksiyonu {
      s = String(s || "").replace(/\s+/g, " ").trim();
      Eğer (!s || seen[s]) değilse, geri dön;
      görüldü[ler] = doğru;
      adaylar.push(slugify(ler));
    }
    add(title);
    add(slugify(title));
    for (var i = 0; i < keywords.length; i++) add(keywords[i]);
    var base = candidates.slice();
    for (var b = 0; b < base.length; b++) {
      var noA = base[b].replace(/^(the|bir)-/, "");
      if (noA !== base[b]) add(noA);
      add(base[b].replace(/-/g, ""));
    }
    adayları döndür;
  });
}
nowEpisodeSitemapSlugs() fonksiyonu {
  return __async(this, null, function* () {
    var sm = yield fetchText(NOW_BASE + "/sitemap.xml");
    var subs = sm.match(/<loc>([^<]+sitemap_episodes_[^<]+)<\/loc>/gi) || [];
    var slugs = {};
    for (var i = 0; i < subs.length && i < 8; i++) {
      var uri = decodeHtmlEntities(subs[i].replace(/<\/?loc>/g, ""));
      var sub = verim fetchText(uri);
      var re = /<loc>https:\/\/www\.nowtv\.com\.tr\/([^/<]+)\/bolum\/(\d+)<\/loc>/gi;
      var m;
      while ((m = re.exec(sub)) !== null) {
        if (!slugs[m[1]]) slugs[m[1]] = parseInt(m[2], 10);
        aksi takdirde eğer (parseInt(m[2], 10) > slugs[m[1]]) slugs[m[1]] = parseInt(m[2], 10);
      }
    }
    URL'leri döndür;
  });
}
getCatalog fonksiyonu (argümanlar) {
  return __async(this, null, function* () {
    deneyin {
      var q = "";
      if (args && typeof args === "nesne" && !Array.isArray(args)) {
        q = args.search || args.extra && args.extra.search || "";
      }
      q = String(q || "");
      var slugs = yield nowEpisodeSitemapSlugs();
      var metas = [];
      eğer (q) {
        var qf = cleanTitle(q);
        for (var slug in slugs) {
          var tn = decodeHtmlEntities(slug.replace(/-/g, " "));
          if (cleanTitle(tn).indexOf(qf) === -1) continue;
          metas.push({ id: "anthology_diziler:now:" + slug, type: "series", name: tn });
          Eğer meta verilerinin uzunluğu 24'ten büyük veya eşitse, döngüyü sonlandır.
        }
        { meta verileri } döndür;
      }
      var html = yield fetchText(NOW_BASE + "/");
      var junk = ["gizlilik-politikasi", "dizi-izle", "program-izle", "now-haber", "yayin-akisi", "uygulama", "kurumsal", "canli-yayin", "iletisim", "duyurular", "hakkimizda", "kullanim-kosullari", "kvkk", "cerez-politikasi", "site-haritasi", "reklam", "canli-tv"];
      var re2 = /<a[^>]+href=["']https:\/\/www\.nowtv\.com\.tr\/([^/"']+)/gi;
      var m2, seen2 = {};
      while ((m2 = re2.exec(html)) !== null) {
        var slug2 = m2[1];
        if (junk.indexOf(slug2) !== -1 || /^[0-9]/.test(slug2) || seen2[slug2]) continue;
        eğer (!slugs[slug2]) devam et;
        seen2[slug2] = true;
        var name = decodeHtmlEntities(slug2.replace(/-/g, " "));
        metas.push({ id: "anthology_diziler:now:" + slug2, type: "series", name });
        Eğer meta verilerinin uzunluğu 20'den büyük veya eşitse, döngüyü sonlandır.
      }
      eğer (!metas.length) {
        for (var slug3 in slugs) {
          Eğer meta verilerinin uzunluğu 20'den büyük veya eşitse, döngüyü sonlandır.
          metas.push({ id: "anthology_diziler:now:" + slug3, type: "series", name: decodeHtmlEntities(slug3.replace(/-/g, " ")) });
        }
      }
      { meta verileri } döndür;
    } yakala (e) {
      { meta verileri döndür: [] };
    }
  });
}
getMeta(id) fonksiyonu {
  return __async(this, null, function* () {
    deneyin {
      var raw = String(id || "");
      if (raw.indexOf("anthology_diziler:") !== 0) return { meta: null };
      var kanal = "";
      if (raw.indexOf(":now:") !== -1) canal = "now";
      aksi takdirde eğer (raw.indexOf(":show:") !== -1 ise kanal = "show";
      else if (raw.indexOf(":kanald:") !== -1) canal = "kanald";
      aksi takdirde eğer (raw.indexOf(":star:") !== -1 ise kanal = "star";
      aksi takdirde eğer (raw.indexOf(":atv:") !== -1 ise kanal = "atv";
      aksi takdirde eğer (raw.indexOf(":trt1:") !== -1 ise kanal = "trt1";
      var marker = "anthology_diziler:" + kanal + ":";
      var rest = raw.slice(marker.length);
      var slug = decodeURIComponent(rest.split(":")[0] || "");
      Eğer slug yoksa, meta verisini boş bırak (null) olarak döndür;
      var name = slug.replace(/-/g, " ");
      eğer (kanal === "kanald") {
        var kdHtml = yield fetchText(KANALD_BASE + "/" + slug).catch(function() {
          return "";
        });
        var h1m = kdHtml.match(/<h1[^>]*class=["'][^"']*program-title[^"']*["'][^>]*>([\s\S]*?)<\/h1>/i) || kdHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
        if (h1m && !/t[üu]m\s+b[öo]l[üu]mler/i.test(h1m[1])) {
          ad = decodeHtmlEntities(h1m[1].replace(/<[^>]+>/g, "")).trim() || ad;
        }
      }
      eğer (kanal === "şimdi") {
        var sm = yield fetchText(NOW_BASE + "/sitemap.xml");
        var smSub = (sm.match(/<loc>([^<]+sitemap_episodes[^<]+)<\/loc>/i) || [])[1];
        if (smSub) {
          var sub = yield fetchText(smSub);
          var re = new RegExp("<loc>https:\\/\\/www\\.nowtv\\.com\\.tr\\/" + slug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\/bolum\\/(\\d+)<\\/loc>", "gi");
          var m, videolar = [];
          while ((m = re.exec(sub)) !== null) videos.push(m[1]);
          videolar.sırala(fonksiyon(a, b) {
            parseInt(a, 10) - parseInt(b, 10) değerini döndür;
          });
          var eps = [];
          for (var i = 0; i < videos.length && i < 40; i++) {
            eps.push({ id: "anthology_diziler:now:" + slug + ":" + Math.max(1, i + 1) + ":" + videos[i], type: "series", season: 1, episode: i + 1, name: "B\xF6l\xFCm " + (i + 1), title: name + " B\xF6l\xFCm " + (i + 1), releaseInfo: "1x" + String(i + 1).padStart(2, "0") });
          }
          Eğer (eps.length) değilse, meta verileri döndür; id: raw, type: "series", name, videos: eps değerlerini döndür.
        }
      }
      return { meta: { id: raw, type: "series", name, videos: [] } };
    } yakala (e) {
      return { meta: null };
    }
  });
}
getStreams(_0) fonksiyonu {
  return __async(this, arguments, function* (args) {
    deneyin {
      var tmdbId, mediaType = "tv", sezonNum, bölümNum;
      if (args && typeof args === "nesne" && !Array.isArray(args)) {
        tmdbId = args.id;
        medyaTürü = argümanlar.tür || medyaTürü;
        seasonNum = args.season;
        bölümNum = args.bölüm;
      } aksi halde {
        tmdbId = arguments[0];
        medyaTipi = argümanlar[1] || medyaTipi;
        seasonNum = arguments[2];
        bölümNumarası = argümanlar[3];
      }
      var raw = String(tmdbId || "");
      var idNorm = normalizeSeriesId(raw);
      Eğer (sezon numarası yoksa ve idNorm.sezon değeri 0'dan büyükse) sezon numarasına idNorm.sezon değerini atayın.
      Eğer bölüm numarası yoksa ve idNorm.episode 0'dan büyükse, bölüm numarasını idNorm.episode'a eşitle;
      var sezon = parseInt(sezonNum) || 1;
      var bölüm = parseInt(episodeNum) || 1;
      var kanal = "";
      var slug = "";
      if (raw.indexOf("anthology_diziler:") === 0) {
        if (raw.indexOf(":now:") !== -1) canal = "now";
        aksi takdirde eğer (raw.indexOf(":show:") !== -1 ise kanal = "show";
        else if (raw.indexOf(":kanald:") !== -1) canal = "kanald";
        aksi takdirde eğer (raw.indexOf(":star:") !== -1 ise kanal = "star";
        aksi takdirde eğer (raw.indexOf(":atv:") !== -1 ise kanal = "atv";
        aksi takdirde eğer (raw.indexOf(":trt1:") !== -1 ise kanal = "trt1";
        aksi takdirde eğer (raw.indexOf(":tv2:") !== -1 ise kanal = "tv2";
        var parsed = parseRawId(raw);
        slug = parsed.slug;
        var marker = "anthology_diziler:" + kanal + ":";
        var rest = raw.slice(marker.length);
        var parçalar = geri kalan.split(":");
        slug = decodeURIComponent(parts[0]);
        for (var i = 1; i < parts.length; i++) {
          var n = parseInt(parçalar[i], 10);
          Eğer (!isNaN(n) && i === parts.length - 1) ise, bölüm = n;
          aksi takdirde eğer (!isNaN(n) && i === parts.length - 2) sezon = n;
        }
      }
      var bilgi = boş;
      eğer (!slug) {
        if (idNorm.kind === "title") {
          bilgi = { başlık: idNorm.id, orijinal başlık: idNorm.id, takma adlar: [], tür: "başlık", tip: "tv" };
        } aksi halde {
          info = verim çözümlemeSeriesInfo(raw, mediaType, TMDB_API_KEY);
          Eğer (!info || !info.title && !info.origTitle) {
            if (idNorm.kind === "title") info = { title: idNorm.id, origTitle: idNorm.id, aliases: [], kind: "title", type: "tv" };
            aksi halde [] döndür;
          }
          if (info.originalLanguage && info.originalLanguage !== "tr") {
            [] döndür;
          }
        }
      }
      var title = info ? info.title || info.origTitle : slug.replace(/-/g, " ");
      var keywords = info ? seriesSearchTitles(info) : [title];
      var slugs = slug ? [slug] : yield resolveNetworks(title, keywords);
      var all = [];
      var nowLabel = info ? title : slug.replace(/-/g, " ");
      var showSlug = slugs[0];
      eğer (!kanal || kanal === "şimdi") {
        var one = yield nowEpisodePage(showSlug, episode);
        eğer (bir) ise all.push(bir);
        eğer (!one && season > 0) {
          var alt = verimi nowEpisodePage(showSlug, bölüm + (sezon - 1) * 30);
          if (alt) all.push(alt);
        }
      }
      if (!canal || canal === "show") {
        var so = yield showEpisodePage(showSlug, season, episode);
        eğer (öyleyse) all.push(öyleyse);
      }
      if (!canal || kanal === "kanald") {
        var ka = verimi kanaldEpisode(showSlug, bölüm);
        eğer (ka) all.push(ka);
      }
      eğer (!kanal || kanal === "yıldız") ise {
        var st = verimi starEpisode(showSlug, bölüm);
        if (st) for (var x = 0; x < st.length; x++) all.push(st[x]);
      }
      if (!canal || canal === "atv") {
        var at = verim atvEpisode(showSlug, bölüm);
        eğer (at) all.push(at);
      }
      if (canal === "trt1" || !canal && all.length === 0) {
        var tr = verim trt1Episode(başlık, bölüm);
        if (tr) for (var y = 0; y < tr.uzunluk; y++) {
          if (!canal && tr[y] && tr[y].title) {
            tr[y].title = tr[y].title.replace("TRT1 |", "YouTube Resm\xEE |");
          }
          all.push(tr[y]);
        }
      }
      if (!canal || canal === "tv2") {
        var t2 = verim tv2Episode(showSlug, bölüm);
        eğer (t2) all.push(t2);
      }
      tümünü döndür;
    } yakala (e) {
      [] döndür;
    }
  });
}
var _origGetStreams = getStreams;
getStreams = function() {
  return __async(this, arguments, function* () {
    var res = yield _origGetStreams.apply(this, arguments);
    return sortStreamsByQuality(res);
  });
};
if (typeof module !== "undefined") module.exports = wrapAll({ getStreams, getCatalog, getMeta }, cfgReady);
if (typeof globalThis !== "undefined") {
  globalThis.getStreams = getStreams;
  globalThis.getCatalog = getCatalog;
  globalThis.getMeta = getMeta;
}

if (typeof globalThis !== 'undefined' && typeof module !== 'undefined' && module.exports) {
    if (module.exports.getStreams) globalThis.getStreams = module.exports.getStreams;
    if (module.exports.getCatalog) globalThis.getCatalog = module.exports.getCatalog;
    if (module.exports.getMeta) globalThis.getMeta = module.exports.getMeta;
    Eğer modül altyazıları dışa aktarıyorsa, globalThis.getSubtitles = module.exports.getSubtitles;
}
