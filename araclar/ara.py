#!/usr/bin/env python3
"""Âfet-i Lisân komut satırı arama ve alıntı aracı.

Standart kütüphane dışında bağımlılık gerektirmez.

Örnekler:
    python araclar/ara.py "itibar"
    python araclar/ara.py --etiket BİRİNCİL --kategori hukuk
    python araclar/ara.py --kavram parrhesia
    python araclar/ara.py --rastgele
    python araclar/ara.py --gunun-sozu
    python araclar/ara.py --istatistik
"""

from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import random
import sys
import textwrap
from collections import Counter
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

VERI_JSON = Path(__file__).resolve().parent.parent / "veri" / "alintilar.json"

TR_TABLO = str.maketrans({
    "İ": "i",
    "I": "ı",
    "Ş": "ş",
    "Ğ": "ğ",
    "Ü": "ü",
    "Ö": "ö",
    "Ç": "ç",
    "Â": "a",
    "â": "a",
    "Î": "i",
    "î": "i",
    "Û": "u",
    "û": "u",
})


def norm(metin: str) -> str:
    return metin.translate(TR_TABLO).lower()


def kayit_yazdir(k: dict) -> None:
    baslik = f"[{k['id']}] [{k['etiket']}] {k['kategori']} / {k['alt_kategori']}"
    print("=" * min(78, max(len(baslik), 48)))
    print(baslik)
    print("-" * min(78, max(len(baslik), 48)))
    for satir in textwrap.wrap(k["metin"], width=76):
        print(f"  {satir}")
    print()
    print(f"  — {k['yazar_veya_kaynak']}, {k['eser_veya_referans']}")
    print(f"  Kavramlar: {', '.join(k['kavramlar'])}")
    if k.get("not"):
        print(f"  Not: {k['not']}")
    print()


def main() -> int:
    parser = argparse.ArgumentParser(description="Âfet-i Lisân veri setinde arama yapın.")
    parser.add_argument("sorgu", nargs="?", default="", help="Aranacak kelime veya ifade")
    parser.add_argument("-e", "--etiket", help="Epistemik etiket (BİRİNCİL, KAVRAMSAL, ATIF, AMPİRİK)")
    parser.add_argument("-k", "--kategori", help="Ana kategori (dini-gelenek, felsefe, ...)")
    parser.add_argument("-c", "--kavram", help="Kavram etiketi (ör. gıybet, parrhesia, itibar)")
    parser.add_argument("-r", "--rastgele", action="store_true", help="Rastgele bir kayıt göster")
    parser.add_argument("-g", "--gunun-sozu", action="store_true", help="Bugünün sabit kaydını göster")
    parser.add_argument("-i", "--istatistik", action="store_true", help="Veri seti özet istatistikleri")
    parser.add_argument("--json", action="store_true", help="Sonuçları JSON olarak yazdır")
    parser.add_argument("--limit", type=int, default=0, help="Gösterilecek en fazla kayıt sayısı")
    args = parser.parse_args()

    veri = json.loads(VERI_JSON.read_text(encoding="utf-8"))
    kayitlar: list[dict] = veri["kayitlar"]

    if args.istatistik:
        ozet = {
            "surum": veri["surum"],
            "toplam_kayit": len(kayitlar),
            "etiketler": dict(sorted(Counter(k["etiket"] for k in kayitlar).items())),
            "kategoriler": dict(sorted(Counter(k["kategori"] for k in kayitlar).items())),
            "en_sik_kavramlar": Counter(kv for k in kayitlar for kv in k["kavramlar"]).most_common(12),
        }
        if args.json:
            print(json.dumps(ozet, ensure_ascii=False, indent=2))
        else:
            print(f"Âfet-i Lisân v{ozet['surum']} — {ozet['toplam_kayit']} kayıt")
            print("\nEtiketler:")
            for k, v in ozet["etiketler"].items():
                print(f"  {k:<12} {v}")
            print("\nKategoriler:")
            for k, v in ozet["kategoriler"].items():
                print(f"  {k:<22} {v}")
            print("\nEn sık 12 kavram:")
            for k, v in ozet["en_sik_kavramlar"]:
                print(f"  {k:<22} {v}")
        return 0

    if args.gunun_sozu:
        bugun = dt.date.today().isoformat().encode("utf-8")
        indeks = int(hashlib.sha256(bugun).hexdigest(), 16) % len(kayitlar)
        secilen = [kayitlar[indeks]]
    else:
        sonuclar = kayitlar
        if args.etiket:
            hedef_e = norm(args.etiket)
            sonuclar = [k for k in sonuclar if norm(k["etiket"]) == hedef_e]
        if args.kategori:
            hedef_k = norm(args.kategori)
            sonuclar = [k for k in sonuclar if norm(k["kategori"]) == hedef_k]
        if args.kavram:
            hedef_c = norm(args.kavram)
            sonuclar = [k for k in sonuclar if any(hedef_c in norm(kv) for kv in k["kavramlar"])]
        if args.sorgu:
            q = norm(args.sorgu)
            sonuclar = [
                k
                for k in sonuclar
                if q in norm(k["metin"])
                or q in norm(k["yazar_veya_kaynak"])
                or q in norm(k["eser_veya_referans"])
                or q in norm(k.get("not") or "")
                or any(q in norm(kv) for kv in k["kavramlar"])
            ]

        if args.rastgele and sonuclar:
            secilen = [random.choice(sonuclar)]
        else:
            secilen = sonuclar[: args.limit] if args.limit > 0 else sonuclar

    if args.json:
        print(json.dumps(secilen, ensure_ascii=False, indent=2))
        return 0

    if not secilen:
        print("Eşleşen kayıt bulunamadı.")
        return 0

    for k in secilen:
        kayit_yazdir(k)
    print(f"Gösterilen kayıt: {len(secilen)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
