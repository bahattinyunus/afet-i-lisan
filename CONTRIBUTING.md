# Katkıda Bulunma Rehberi

**Âfet-i Lisân**'a katkı sunmak istediğiniz için teşekkürler. Bu depo; gıybet, dedikodu, iftira ve söz etiği üzerine disiplinlerarası, çoğulcu ve kaynak disiplinine sadık bir açık başvuru kaynağı olmayı amaçlar.

Gıybet ve söylenti üzerine hazırlanan bir arşivin kendisinin de kaynak kirliliği üretmemesi için tüm katkılarda aşağıdaki ilkeler uygulanır.

---

## 1. Epistemik Etiketleme Kuralları

Eklenen her alıntı, özet, hukuki hüküm veya araştırma bulgusu **zorunlu olarak** aşağıdaki dört etiketten biriyle işaretlenmelidir:

| Etiket | Ne Zaman Kullanılır? | Örnek |
| :--- | :--- | :--- |
| `[BİRİNCİL]` | Kutsal metin, kanun maddesi, felsefi/edebi eser veya tarihsel belgedeki doğrudan alıntı veya hüküm. Çeviri kullanılıyorsa bunun anlam çevirisi/yaygın çeviri olduğu belirtilmelidir. | *Kur'an-ı Kerim*, Hucurât 49:12; *TCK Md. 125*; *Epiktetos, Enchiridion* 33.9 |
| `[KAVRAMSAL]` | Kelimesi kelimesine alıntı yerine bir düşünürün, hukukçunun veya geleneğin yerleşik tezinin/argümanının özeti. | Gazâlî'nin gıybet sınıflandırması; Heidegger'in *Gerede* kavramı |
| `[ATIF]` | Yaygın biçimde belirli bir kişiye atfedilen, ancak birincil metinlerde kesin olarak doğrulanmayan (apokrif veya kaynağı tartışmalı) söz. | Sokrates'e atfedilen Üç Elek Testi; Mevlânâ'ya atfedilen "Yedi Öğüt" |
| `[AMPİRİK]` | Psikoloji, antropoloji, sosyoloji veya iletişim bilimlerinde yayımlanmış gözlemsel/deneysel araştırma bulgusu. | Robbins & Karan (2019); Feinberg & Willer (2012, 2014) |

> **Önemli:** İnternette dolaşan ama aslı doğrulanmayan bir sözü kesinlikle `[BİRİNCİL]` olarak eklemeyin. Emin değilseniz `[ATIF]` etiketini kullanın ve `not` alanında kaynak tartışmasına yer verin.

---

## 2. İçerik ve Çoğulculuk İlkeleri

* **Tek Yönlü Olmama:** Depo yalnızca ahlaki kınama metinlerinden oluşmaz; evrimsel, antropolojik, sosyolojik, stratejik, edebi, ironik ve hukuki perspektiflere de eşit özenle yer verilir.
* **Nesnel Dil:** Yazarların ve geleneklerin görüşleri kendi bağlamlarında, polemik üretmeden ve küçümsemeden aktarılır.
* **Bireylere Yönelik İhlal Yasağı:** Yaşayan gerçek kişilere yönelik hakaret, ifşa (*doxxing*), kişisel veri paylaşımı veya güncel polemik içerikli örnekler kabul edilmez.
* **Hukuki Şerh:** Hukuk başlığına eklenen metinler bilgilendirme amaçlıdır; hukuki tavsiye niteliği taşımaz.

---

## 3. Depo Yapısı ve Nereye Ne Eklenir?

* `README.md` — Projenin özeti, karşılaştırmalı matris, karar ağacı ve ana dizin.
* `docs/01-kavram-sozlugu.md` — Etimoloji, çok dilli karşılıklar ve sınır ayrımları.
* `docs/02-dini-gelenekler.md` — Teolojik, fıkhi ve kadim etik gelenekler.
* `docs/03-felsefi-ekoller.md` — Antik ve modern felsefe, edebiyat, atasözleri ve stratejik bakışlar.
* `docs/04-evrimsel-ve-sosyolojik.md` — Evrimsel psikoloji, antropoloji ve işlevselci araştırmalar.
* `docs/05-hukuk-ve-dijital-cag.md` — Ulusal/uluslararası hukuk, gizlilik, iptal kültürü ve *whistleblowing*.
* `docs/06-pratik-rehber-ve-karsilastirma.md` — Günlük tepkiler, *parrhesia* karşılaştırması, kurumsal iletişim ve onarım.
* `veri/alintilar.json` — Makine tarafından okunabilir, etiketli ve filtrelenebilir veri seti (doğrulama şeması: `veri/alintilar.schema.json`).

---

## 4. `veri/alintilar.json` Şeması

Veri setine yeni bir kayıt eklerken aşağıdaki JSON yapısını koruyun (dosya **UTF-8** kodlamalı ve **2 boşluk** girintili olmalıdır):

```json
{
  "id": "fel-012",
  "etiket": "KAVRAMSAL",
  "kategori": "felsefe",
  "alt_kategori": "modern",
  "yazar_veya_kaynak": "Yazar veya Kaynak Adı",
  "eser_veya_referans": "Eser, Bölüm veya Madde",
  "metin": "Alıntı veya kavramsal özet metni.",
  "kavramlar": ["gıybet", "epistemoloji"],
  "not": "İsteğe bağlı çeviri, bağlam veya kaynak şerhi (yoksa null)."
}
```

### Alan Kuralları

* `id`: Depo genelinde benzersiz kısa ön ek + 3 basamaklı numara (`isl-`, `yah-`, `hri-`, `bud-`, `hin-`, `kon-`, `fel-`, `edb-`, `evr-`, `str-`, `huk-`).
* `etiket`: Yalnızca `"BİRİNCİL"`, `"KAVRAMSAL"`, `"ATIF"` veya `"AMPİRİK"` değerlerinden biri.
* `kategori`: Küçük harf, tire ile ayrılmış ana kategori (`dini-gelenek`, `felsefe`, `edebiyat`, `evrimsel-sosyolojik`, `stratejik`, `hukuk`).
* `kavramlar`: Küçük harfli, tekil/standart anahtar kelimelerden oluşan dizi.
* `not`: Kısa bağlam veya şerh; gerekmiyorsa `null`.

---

## 5. Pull Request Süreci

1. Depoyu *fork* edin ve anlamlı bir dal (*branch*) açın (ör. `docs/yeni-kavram-ekle` veya `veri/yeni-alinti`).
2. Değişikliğinizi ilgili `docs/` dosyasına ve uygunsa `veri/alintilar.json` dosyasına ekleyin.
3. PR açmadan önce doğrulama aracını çalıştırın (`veri/alintilar.json` değiştiyse `--sync-js` ile `veri/alintilar.js` dosyasını da güncelleyin):
   ```bash
   python araclar/dogrula.py --sync-js
   python araclar/dogrula.py --check-js
   ```
   Bu komut JSON geçerliliğini, benzersiz `id` ve geçerli `etiket` değerlerini, UTF-8 kodlamasını ve tüm göreli Markdown bağlantıları ile görsellerini otomatik denetler.
4. Anlaşılır bir *commit* mesajı kullanın (ör. `docs: Japonca söz etiği kavramı eklendi`, `veri: Epiktetos kaydı güncellendi`).
5. PR açıklamasında eklediğiniz içeriğin **birincil kaynağını** ve **neden bu etiketi seçtiğinizi** kısaca belirtin.

---

## 6. Lisans

Bu depoya gönderilen tüm katkılar, deponun lisansı olan **[CC BY-SA 4.0](LICENSE)** kapsamında paylaşılmış sayılır.
