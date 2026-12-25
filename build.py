import json
import os
import re
import sys
import unicodedata
from urllib.request import urlopen, Request
from urllib.parse import urljoin

MANIFEST_URLS = [
    "https://falsisdev.github.io/anthology/manifest.json",
    "https://repo.bigbullapp.com/nuvio/manifest.json",
    "https://raw.githubusercontent.com/onrcvndev/nuvio-plugin-tr/main/manifest.json",
    "https://raw.githubusercontent.com/justemir84/nuvio-dexter-plugin/main/manifest.json",
    "https://raw.githubusercontent.com/mooncrown04/nuviotr/refs/heads/main/manifest.json",
    "https://burhanb3.github.io/nuvio-tr-hd/manifest.json",
    "https://raw.githubusercontent.com/Wekmed/nuvio/refs/heads/main/manifest.json",
]

ANIME_KEYWORDS = ["anime", "manga", "tranime", "animecix", "animepahe", "animekai", "anisalt"]
HINDI_KEYWORDS = ["hindi", "bollywood", "hint"]
TR_KEYWORDS = ["türk", "turk", "turkce", "türkçe", "tr dublaj", "tr altyazi", "tr sub", "dublaj", "altyazı", "altyazi"]
NON_TR_LANG_PREFIXES = ("hi", "fr", "de", "es", "pt", "ru", "ar", "ja", "ko", "zh")

# BigBull'un yanlış çalışan trt1 sağlayıcısını ele (anthology_diziler içindeki yamalı trt1Episode kullanılacak)
EXCLUDED_IDS = {"trt1"}

PATCH_PROVIDER_ID = "anthology_diziler"
PATCH_SOURCE_URL = "https://falsisdev.github.io/anthology/providers/anthology_diziler.js"
PATCH_LOCAL_PATH = "providers/anthology_diziler.js"

def download_text(url, timeout=30):
    try:
        req = Request(url, headers={"User-Agent": "Mozilla/5.0 (NuvioCombiner/1.0)"})
        with urlopen(req, timeout=timeout) as resp:
            return resp.read().decode("utf-8")
    except Exception as e:
        print(f"[WARN] fetch failed: {url} -> {e}", file=sys.stderr)
        return None

def download_json(url, timeout=30):
    txt = download_text(url, timeout=timeout)
    if not txt:
        return None
    try:
        return json.loads(txt)
    except Exception as e:
        print(f"[WARN] json parse failed: {url} -> {e}", file=sys.stderr)
        return None

def text_of(scraper):
    parts = []
    for k in ("name", "title", "description", "id", "author"):
        v = scraper.get(k)
        if isinstance(v, str):
            parts.append(v)
    return " ".join(parts).lower()

def get_languages(scraper):
    for k in ("contentLanguage", "contentLanguages", "languages", "language", "langs", "lang"):
        v = scraper.get(k)
        if isinstance(v, str):
            return [v.lower()]
        if isinstance(v, list):
            return [str(x).lower() for x in v if x]
    return []

def is_anime(scraper):
    return any(kw in text_of(scraper) for kw in ANIME_KEYWORDS)

def is_hindi_only(scraper):
    langs = get_languages(scraper)
    if langs and all(l.startswith("hi") for l in langs):
        return True
    t = text_of(scraper)
    has_hi = any(kw in t for kw in HINDI_KEYWORDS)
    has_tr = any(kw in t for kw in TR_KEYWORDS) or any(l.startswith("tr") for l in langs)
    return has_hi and not has_tr

def is_non_turkish(scraper):
    langs = get_languages(scraper)
    t = text_of(scraper)
    has_tr = any(kw in t for kw in TR_KEYWORDS) or any(l.startswith("tr") for l in langs)
    if has_tr:
        return False
    if langs and all(any(l.startswith(p) for p in NON_TR_LANG_PREFIXES) for l in langs):
        return True
    return False

def should_keep(scraper):
    sid = turkish_lower(str(scraper.get("id", "")))
    if sid in EXCLUDED_IDS:
        return False
    if is_anime(scraper):
        return False
    if is_hindi_only(scraper):
        return False
    if is_non_turkish(scraper):
        return False
    return True

def fix_urls(scraper, base_url):
    for key in ("url", "scriptUrl", "script_url", "file", "filename", "source"):
        if key in scraper and isinstance(scraper[key], str):
            v = scraper[key]
            if not v.startswith(("http://", "https://")):
                scraper[key] = urljoin(base_url, v)
    return scraper

def parse_version(v):
    if not isinstance(v, str):
        return (0,)
    nums = re.findall(r"\d+", v)
    return tuple(int(n) for n in nums) if nums else (0,)

def turkish_lower(s):
    return s.replace("İ", "i").replace("I", "ı").lower()

def turkish_sort_key(s):
    order = "aâbcçdefgğhıiîjklmnoöprsştuüûvyz0123456789"
    s = turkish_lower(s)
    return [order.index(ch) if ch in order else 999 for ch in s]

def slug(s):
    s = unicodedata.normalize("NFKD", s)
    s = "".join(c for c in s if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]+", "_", s.lower()).strip("_") or "item"

ABS_BLOCK = """
      var absEpisode = episode;
      if (season > 1) {
        if (String(tmdbId) === "42815" || String(tmdbId) === "tt0268868") {
          if (season === 2) absEpisode = episode + 39;
          else if (season === 3) absEpisode = episode + 70;
        } else {
          try {
            var offset = 0;
            var realId = (info && info.numericId) ? info.numericId : tmdbId;
            for (var s = 1; s < season; s++) {
              var sUrl = "https://api.themoviedb.org/3/tv/" + realId + "/season/" + s + "?api_key=" + TMDB_API_KEY + "&language=tr-TR";
              var sres = yield fetch(sUrl, { headers: { "User-Agent": HEADERS["User-Agent"], "Accept": "application/json" } });
              if (sres.ok) {
                var sdata = yield sres.json();
                offset += Array.isArray(sdata.episodes) ? sdata.episodes.length : (sdata.episode_count || 0);
              }
            }
            if (offset > 0) absEpisode = episode + offset;
          } catch (e) {}
        }
      }
"""

# trt1Episode fonksiyonunu daha sıkı YouTube aramasıyla değiştirir
NEW_TRT1_FUNC = """
function trt1Episode(title, episodeNum) {
  return __async(this, null, function* () {
    try {
      var queries = [
        title + " " + episodeNum + ". Bölüm",
        title + " " + episodeNum + ".Bölüm",
        title + " " + episodeNum + " Bölüm",
        title + " Bölüm " + episodeNum,
        title + " " + episodeNum
      ];
      var titleFold = cleanTitle(title);
      var epBoundary = new RegExp("(?:^|[^0-9])" + parseInt(episodeNum, 10) + "(?:[^0-9]|$)");
      var seen = {};
      for (var q = 0; q < queries.length; q++) {
        var html = yield fetchText("https://www.youtube.com/results?search_query=" + encodeURIComponent(queries[q]), { "User-Agent": HEADERS["User-Agent"] }, 1e4);
        if (!html) continue;
        var ids = [];
        var re = /"videoId":"([a-zA-Z0-9_-]{11})"/g;
        var m;
        while ((m = re.exec(html)) !== null && ids.length < 8) ids.push(m[1]);
        for (var i = 0; i < ids.length; i++) {
          if (seen[ids[i]]) continue;
          seen[ids[i]] = true;
          var st = yield resolveYouTubeMp4(ids[i]);
          if (!st) continue;
          if (st.durationSec > 0 && st.durationSec < 900) continue;
          var vtFold = cleanTitle(st.videoTitle || "");
          if (/fragman|teaser|on izleme|tanitim|jenerik/.test(vtFold)) continue;
          if (vtFold.indexOf(titleFold) !== -1 && epBoundary.test(vtFold)) {
            return [mkStream(st.url, "TRT1 | " + title + " EP" + episodeNum + " (YouTube)", st.format, st.isHls, st.quality || "1080p", st.headers)];
          }
        }
      }
    } catch (e) {}
    return null;
  });
}
"""

def apply_anthology_patch():
    print(f"[PATCH] indiriliyor: {PATCH_SOURCE_URL}")
    js = download_text(PATCH_SOURCE_URL, timeout=60)
    if not js:
        print("[WARN] anthology_diziler.js indirilemedi.", file=sys.stderr)
        return False

    # 1) nowEpisodePage ve diğer kanal çağrılarını absEpisode ile değiştir
    js = js.replace("var one = yield nowEpisodePage(showSlug, episode);", "var one = yield nowEpisodePage(showSlug, absEpisode);")
    js = js.replace("var alt = yield nowEpisodePage(showSlug, episode + (season - 1) * 30);", "var alt = yield nowEpisodePage(showSlug, absEpisode + 30);")
    js = js.replace("showEpisodePage(showSlug, season, episode)", "showEpisodePage(showSlug, season, absEpisode)")
    js = js.replace("kanaldEpisode(showSlug, episode)", "kanaldEpisode(showSlug, absEpisode)")
    js = js.replace("starEpisode(showSlug, episode)", "starEpisode(showSlug, absEpisode)")
    js = js.replace("atvEpisode(showSlug, episode)", "atvEpisode(showSlug, absEpisode)")
    js = js.replace("trt1Episode(title, episode)", "trt1Episode(title, absEpisode)")
    js = js.replace("tv2Episode(showSlug, episode, season)", "tv2Episode(showSlug, absEpisode, season)")

    # 2) absEpisode hesaplama bloğunu showSlug satırından sonra ekle
    anchor = "var showSlug = slugs[0];"
    if anchor not in js:
        print("[WARN] showSlug satırı bulunamadı.", file=sys.stderr)
        return False
    js = js.replace(anchor, anchor + ABS_BLOCK, 1)

    # 3) trt1Episode fonksiyonunu tamamen değiştir
    func_pattern = re.compile(r"function\s+trt1Episode\s*\([^)]*\)\s*\{.*?\n\s*\}\s*\n\s*function", re.DOTALL)
    # Yukarıdaki regex fonksiyonun tamamını yakalayamayabilir; alternatif olarak başlangıç/bitiş bul
    start_idx = js.find("function trt1Episode(")
    if start_idx != -1:
        # Fonksiyonun kapanışını bul: bir sonraki "function " tanımına kadar
        next_func = js.find("\nfunction ", start_idx + 1)
        if next_func == -1:
            next_func = len(js)
        js = js[:start_idx] + NEW_TRT1_FUNC.strip() + "\n\n" + js[next_func:]
        print("[PATCH] trt1Episode fonksiyonu güncellendi.")
    else:
        print("[WARN] trt1Episode fonksiyonu bulunamadı.", file=sys.stderr)

    os.makedirs("providers", exist_ok=True)
    with open(PATCH_LOCAL_PATH, "w", encoding="utf-8") as f:
        f.write(js)
    print(f"[PATCH] yazıldı: {PATCH_LOCAL_PATH} ({len(js)} karakter)")
    return True

def build_manifest():
    collected = []
    seen_manifest_urls = set()

    for url in MANIFEST_URLS:
        if url in seen_manifest_urls:
            continue
        seen_manifest_urls.add(url)
        print(f"[INFO] fetching {url}")
        m = download_json(url)
        if not m:
            continue

        scrapers = (
            m.get("scrapers") or m.get("providers") or
            m.get("plugins") or m.get("sources") or m.get("scraper") or []
        )
        if not isinstance(scrapers, list):
            continue

        try:
            repo_tag = slug(url.split("/")[2])
        except Exception:
            repo_tag = slug(url)

        for s in scrapers:
            if isinstance(s, dict):
                s = dict(s)
                s["_src"] = repo_tag
                fix_urls(s, url)
                collected.append(s)

    filtered = [s for s in collected if should_keep(s)]
    print(f"[INFO] {len(collected)} toplam -> {len(filtered)} filtre sonrası")

    best_by_key = {}
    for s in filtered:
        name = s.get("name") or s.get("title") or "scraper"
        sid = s.get("id") or slug(name)
        key = turkish_lower(sid)
        ver = parse_version(s.get("version"))
        prev = best_by_key.get(key)
        if prev is None or ver > prev[0]:
            best_by_key[key] = (ver, s)
        else:
            print(f"[SKIP] eski sürüm: {name} v{s.get('version')} (mevcut v{prev[1].get('version')})")

    final_scrapers = [s for (_, s) in best_by_key.values()]

    used_names, used_ids = set(), set()
    for s in final_scrapers:
        name = s.get("name") or s.get("title") or "scraper"
        sid = s.get("id") or slug(name)
        if name in used_names:
            i = 2
            while f"{name} [{i}]" in used_names:
                i += 1
            name = f"{name} [{i}]"
        used_names.add(name)
        if sid in used_ids:
            i = 2
            while f"{sid}_{i}" in used_ids:
                i += 1
            sid = f"{sid}_{i}"
        used_ids.add(sid)
        s["name"] = name
        s["id"] = sid
        s.pop("_src", None)

    final_scrapers.sort(key=lambda x: turkish_sort_key(x.get("name", "")))

    return {
        "name": "MEHMET ÖZTÜRK 2",
        "version": "1.0.0",
        "author": "Mehmetozturkedb",
        "description": "Türkçe film/dizi sağlayıcıları birleştirilmiş Nuvio deposu. Anime ve Türkçe olmayan içerikler hariç.",
        "scrapers": final_scrapers,
    }

if __name__ == "__main__":
    try:
        patch_ok = apply_anthology_patch()
        m = build_manifest()

        if patch_ok:
            for s in m["scrapers"]:
                if turkish_lower(str(s.get("id", ""))) == PATCH_PROVIDER_ID:
                    s["filename"] = PATCH_LOCAL_PATH
                    print(f"[OVERRIDE] {s.get('name')} -> {PATCH_LOCAL_PATH}")

        with open("manifest.json", "w", encoding="utf-8") as f:
            json.dump(m, f, ensure_ascii=False, indent=2)
        print(f"[OK] manifest.json yazıldı: {len(m['scrapers'])} sağlayıcı")
    except Exception as e:
        print(f"[ERROR] {e}", file=sys.stderr)
        sys.exit(1)
