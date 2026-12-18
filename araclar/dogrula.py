#!/usr/bin/env python3
"""Âfet-i Lisân depo doğrulama ve veri senkronizasyon aracı.

Standart kütüphane dışında bağımlılık gerektirmez.

Kullanım:
    python araclar/dogrula.py                 # Veri seti ve Markdown bağlantılarını doğrular
    python araclar/dogrula.py --sync-js       # Web arayüzü için veri/alintilar.js dosyasını üretir
    python araclar/dogrula.py --check-js      # veri/alintilar.js dosyasının güncel olduğunu denetler
    python araclar/dogrula.py --format        # veri/alintilar.json dosyasını 2 boşluk UTF-8 formatlar
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from collections import Counter
from pathlib import Path
from urllib.parse import unquote

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8")

KOK = Path(__file__).resolve().parent.parent
VERI_JSON = KOK / "veri" / "alintilar.json"
VERI_JS = KOK / "veri" / "alintilar.js"
SEMA_JSON = KOK / "veri" / "alintilar.schema.json"

GECERLI_ETIKETLER = {"BİRİNCİL", "KAVRAMSAL", "ATIF", "AMPİRİK"}
GECERLI_KATEGORILER = {
    "dini-gelenek",
    "felsefe",
    "edebiyat",
    "evrimsel-sosyolojik",
    "stratejik",
    "hukuk",
}
ID_DESENI = re.compile(r"^(isl|yah|hri|bud|hin|kon|fel|edb|evr|str|huk)-\d{3}$")
ALT_KAT_DESENI = re.compile(r"^[a-z0-9-]+$")
KAVRAM_BUYUK_HARF = re.compile(r"[A-ZÇĞİÖŞÜ\s]")
SURUM_DESENI = re.compile(r"^\d+\.\d+\.\d+$")
MD_LINK_DESENI = re.compile(r"!?\[[^\]]*\]\(([^)]+)\)")

ZORUNLU_ALANLAR = {
    "id",
    "etiket",
    "kategori",
    "alt_kategori",
    "yazar_veya_kaynak",
    "eser_veya_referans",
    "metin",
    "kavramlar",
    "not",
}

ON_EK_KATEGORI = {
    "isl": "dini-gelenek",
    "yah": "dini-gelenek",
    "hri": "dini-gelenek",
    "bud": "dini-gelenek",
    "hin": "dini-gelenek",
    "kon": "dini-gelenek",
    "fel": "felsefe",
    "edb": "edebiyat",
    "evr": "evrimsel-sosyolojik",
    "str": "stratejik",
    "huk": "hukuk",
}


def veri_yukle() -> tuple[dict, str]:
    ham = VERI_JSON.read_text(encoding="utf-8")
    return json.loads(ham), ham


def js_icerigi_uret(veri: dict) -> str:
    govde = json.dumps(veri, ensure_ascii=False, indent=2)
    return (
        "// Otomatik üretildi: `python araclar/dogrula.py --sync-js`\n"
        "// Doğrudan düzenlemeyin; kaynak dosya `veri/alintilar.json`.\n"
        f"window.AFET_I_LISAN_DATA = {govde};\n"
    )


def veri_dogrula(veri: dict) -> tuple[list[str], list[str]]:
    hatalar: list[str] = []
    uyarilar: list[str] = []

    if not isinstance(veri, dict):
        return ["Kök JSON nesne (object) olmalıdır."], uyarilar

    ust_zorunlu = {"surum", "lisans", "dil", "aciklama", "etiket_tanimlari", "kayitlar"}
    eksik_ust = ust_zorunlu - set(veri.keys())
    if eksik_ust:
        hatalar.append(f"Eksik üst düzey alan(lar): {sorted(eksik_ust)}")

    if not SURUM_DESENI.match(str(veri.get("surum", ""))):
        hatalar.append(f"Geçersiz sürüm biçimi: {veri.get('surum')!r} (ör. 1.1.0)")

    if veri.get("lisans") != "CC-BY-SA-4.0":
        hatalar.append(f"Beklenmeyen lisans değeri: {veri.get('lisans')!r}")

    if veri.get("dil") != "tr":
        hatalar.append(f"Beklenmeyen dil değeri: {veri.get('dil')!r}")

    kayitlar = veri.get("kayitlar")
    if not isinstance(kayitlar, list) or not kayitlar:
        hatalar.append("`kayitlar` boş olmayan bir dizi olmalıdır.")
        return hatalar, uyarilar

    gorulen_idler: set[str] = set()
    for i, kayit in enumerate(kayitlar, start=1):
        konum = f"Kayıt #{i} ({kayit.get('id', '?') if isinstance(kayit, dict) else '?'})"
        if not isinstance(kayit, dict):
            hatalar.append(f"{konum}: Nesne olmalıdır.")
            continue

        anahtarlar = set(kayit.keys())
        eksik = ZORUNLU_ALANLAR - anahtarlar
        fazla = anahtarlar - ZORUNLU_ALANLAR
        if eksik:
            hatalar.append(f"{konum}: Eksik alan(lar): {sorted(eksik)}")
        if fazla:
            hatalar.append(f"{konum}: Tanımsız alan(lar): {sorted(fazla)}")

        kid = kayit.get("id", "")
        if not isinstance(kid, str) or not ID_DESENI.match(kid):
            hatalar.append(f"{konum}: Geçersiz id biçimi: {kid!r}")
        elif kid in gorulen_idler:
            hatalar.append(f"{konum}: Yinelenen id: {kid!r}")
        else:
            gorulen_idler.add(kid)

        etiket = kayit.get("etiket")
        if etiket not in GECERLI_ETIKETLER:
            hatalar.append(f"{konum}: Geçersiz etiket: {etiket!r}")

        kategori = kayit.get("kategori")
        if kategori not in GECERLI_KATEGORILER:
            hatalar.append(f"{konum}: Geçersiz kategori: {kategori!r}")
        elif isinstance(kid, str) and "-" in kid:
            on_ek = kid.split("-", 1)[0]
            beklenen_kat = ON_EK_KATEGORI.get(on_ek)
            if beklenen_kat and beklenen_kat != kategori:
                hatalar.append(
                    f"{konum}: `{on_ek}-` ön eki `{beklenen_kat}` kategorisiyle eşleşmelidir "
                    f"(bulunan: `{kategori}`)."
                )

        alt_kat = kayit.get("alt_kategori", "")
        if not isinstance(alt_kat, str) or not ALT_KAT_DESENI.match(alt_kat):
            hatalar.append(f"{konum}: Geçersiz alt_kategori (küçük ASCII/tire): {alt_kat!r}")

        for alan in ("yazar_veya_kaynak", "eser_veya_referans", "metin"):
            deger = kayit.get(alan)
            if not isinstance(deger, str) or not deger.strip():
                hatalar.append(f"{konum}: `{alan}` boş olmayan metin olmalıdır.")

        if isinstance(kayit.get("metin"), str) and len(kayit["metin"].strip()) < 15:
            hatalar.append(f"{konum}: `metin` çok kısa (< 15 karakter).")

        kavramlar = kayit.get("kavramlar")
        if not isinstance(kavramlar, list) or not kavramlar:
            hatalar.append(f"{konum}: `kavramlar` boş olmayan bir dizi olmalıdır.")
        else:
            if len(kavramlar) != len(set(kavramlar)):
                hatalar.append(f"{konum}: `kavramlar` içinde yinelenen öğe var.")
            for kv in kavramlar:
                if not isinstance(kv, str) or len(kv) < 2 or KAVRAM_BUYUK_HARF.search(kv):
                    hatalar.append(
                        f"{konum}: Geçersiz kavram {kv!r} (küçük harf, boşluksuz, tire ile ayrılmış)."
                    )

        not_alani = kayit.get("not")
        if not_alani is not None and not isinstance(not_alani, str):
            hatalar.append(f"{konum}: `not` metin veya null olmalıdır.")

        if etiket == "ATIF" and not not_alani:
            uyarilar.append(f"{konum}: ATIF kaydında kaynak şerhi (`not`) önerilir.")

    return hatalar, uyarilar


def markdown_baglantilarini_dogrula() -> list[str]:
    hatalar: list[str] = []
    md_dosyalari = [KOK / "README.md", KOK / "CONTRIBUTING.md"]
    md_dosyalari.extend(sorted((KOK / "docs").glob("*.md")))

    for dosya in md_dosyalari:
        if not dosya.exists():
            continue
        try:
            icerik = dosya.read_text(encoding="utf-8")
        except UnicodeDecodeError as exc:
            goreli = dosya.relative_to(KOK)
            hatalar.append(f"Kodlama hatası ({goreli}): UTF-8 değil ({exc}).")
            continue
        # Kod bloklarını temizle
        temiz = re.sub(r"```[\s\S]*?```", "", icerik)
        for eslesme in MD_LINK_DESENI.finditer(temiz):
            hedef = eslesme.group(1).strip()
            if not hedef or hedef.startswith(("#", "http://", "https://", "mailto:")):
                continue
            hedef_yol = unquote(hedef.split("#", 1)[0].split("?", 1)[0])
            if not hedef_yol:
                continue
            cozulmus = (dosya.parent / hedef_yol).resolve()
            if not cozulmus.exists():
                goreli = dosya.relative_to(KOK)
                hatalar.append(f"Kırık bağlantı/görsel ({goreli}): `{hedef}` bulunamadı.")

    return hatalar


def sema_dogrula() -> list[str]:
    if not SEMA_JSON.exists():
        return ["veri/alintilar.schema.json dosyası bulunamadı."]
    try:
        json.loads(SEMA_JSON.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        return [f"Şema JSON ayrıştırma hatası: {exc}"]
    return []


def ozet_yazdir(veri: dict) -> None:
    kayitlar = veri["kayitlar"]
    etiketler = Counter(k["etiket"] for k in kayitlar)
    kategoriler = Counter(k["kategori"] for k in kayitlar)
    kavramlar = Counter(kv for k in kayitlar for kv in k["kavramlar"])

    print(f"Âfet-i Lisân Veri Seti v{veri['surum']} — Toplam {len(kayitlar)} kayıt")
    print("  Etiket dağılımı :", ", ".join(f"{k}: {v}" for k, v in sorted(etiketler.items())))
    print("  Kategori        :", ", ".join(f"{k}: {v}" for k, v in sorted(kategoriler.items())))
    print(f"  Benzersiz kavram: {len(kavramlar)}")
    print("  En sık kavramlar:", ", ".join(f"{k} ({v})" for k, v in kavramlar.most_common(8)))


def main() -> int:
    parser = argparse.ArgumentParser(description="Âfet-i Lisân depo doğrulama aracı")
    parser.add_argument("--sync-js", action="store_true", help="veri/alintilar.js dosyasını üret/güncelle")
    parser.add_argument("--check-js", action="store_true", help="veri/alintilar.js güncelliğini doğrula")
    parser.add_argument("--format", action="store_true", help="veri/alintilar.json dosyasını 2 boşluk formatla")
    args = parser.parse_args()

    try:
        veri, _ = veri_yukle()
    except (OSError, json.JSONDecodeError) as exc:
        print(f"HATA: veri/alintilar.json okunamadı: {exc}", file=sys.stderr)
        return 1

    hatalar: list[str] = []
    hatalar.extend(sema_dogrula())
    v_hatalar, uyarilar = veri_dogrula(veri)
    hatalar.extend(v_hatalar)
    hatalar.extend(markdown_baglantilarini_dogrula())

    if args.format and not v_hatalar:
        VERI_JSON.write_text(
            json.dumps(veri, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
            newline="\n",
        )
        print("OK: veri/alintilar.json biçimlendirildi.")

    beklenen_js = js_icerigi_uret(veri)
    if args.sync_js and not v_hatalar:
        VERI_JS.write_text(beklenen_js, encoding="utf-8", newline="\n")
        print("OK: veri/alintilar.js güncellendi.")
    elif args.check_js:
        if not VERI_JS.exists():
            hatalar.append("veri/alintilar.js bulunamadı (`python araclar/dogrula.py --sync-js` çalıştırın).")
        else:
            mevcut_js = VERI_JS.read_text(encoding="utf-8").replace("\r\n", "\n")
            if mevcut_js != beklenen_js:
                hatalar.append(
                    "veri/alintilar.js güncel değil (`python araclar/dogrula.py --sync-js` çalıştırın)."
                )

    for u in uyarilar:
        print(f"UYARI: {u}")

    if hatalar:
        print(f"\n{len(hatalar)} hata bulundu:", file=sys.stderr)
        for h in hatalar:
            print(f"  - {h}", file=sys.stderr)
        return 1

    ozet_yazdir(veri)
    print("OK: Tüm doğrulamalar başarıyla geçti.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
