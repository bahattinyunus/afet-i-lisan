<p align="center">
  <img src="gorseller/hero-banner.jpg" alt="Âfet-i Lisân — Küresel Söz Etiği ve Gıybet Arşivi" width="100%">
</p>

# Âfet-i Lisân

> *“İnsan bu dünyaya ilim ve dua vasıtasıyla tekemmül etmek için gelmiştir.”*  
> — **Bediüzzaman Said Nursî**

**Farklı dinî, felsefi, edebi, antropolojik, evrimsel, stratejik ve hukuki geleneklerde "gıybet", "dedikodu", "iftira" ve "söz etiği" üzerine küresel kaynak, etkileşimli web arşivi ve analiz deposu.**

[![Lisans: CC BY-SA 4.0](https://img.shields.io/badge/Lisans-CC%20BY--SA%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-sa/4.0/deed.tr)
[![Veri Seti: 78 Kayıt](https://img.shields.io/badge/Veri%20Seti-78%20Kay%C4%B1t-c8a253.svg)](veri/alintilar.json)
[![Doğrulama CI](https://github.com/bahattinyunus/afet-i-lisan/actions/workflows/dogrulama.yml/badge.svg)](https://github.com/bahattinyunus/afet-i-lisan/actions/workflows/dogrulama.yml)
[![Dil: Türkçe](https://img.shields.io/badge/Dil-T%C3%BCrk%C3%A7e-blue.svg)](#)
[![Kapsam: Küresel](https://img.shields.io/badge/Kapsam-K%C3%BCresel%20%26%20Disiplinleraras%C4%B1-emerald.svg)](#)
[![Katkıya Açık](https://img.shields.io/badge/PR-A%C3%A7%C4%B1k-orange.svg)](#katkıda-bulunma)

> **Projenin Amacı:** İsim ilhamını klasik literatürdeki "dilin afetleri" (*âfetü'l-lisân*) kavramından alsa da bu depo tek bir geleneğe veya tek yönlü ahlak yargısına yaslanmaz. Gıybeti; **neden var olduğu, ne zaman bilgi/güvenlik mekanizmasına, ne zaman sosyal zehre dönüştüğü, hangi kültürde nasıl adlandırıldığı ve dijital çağda hukuki/epistemik karşılığının ne olduğu** sorularıyla bütünlüklü olarak açıklığa kavuşturmayı hedefler.

---

## Etkileşimli Web Arşivi ve Komut Satırı (CLI)

Depoyu yalnızca Markdown olarak okumak yerine doğrudan **etkileşimli web arayüzü** (`index.html`, bağımlılıksız, GitHub Pages hazır, açık/koyu temalı) veya **Python CLI** araçlarıyla keşfedebilirsiniz:

* **Web Arayüzü (`index.html`):** Türkçe uyumlu anlık arama, epistemik etiket/kavram filtreleme, **etkileşimli Söz Filtresi** karar sihirbazı, karşılaştırmalı matris, günün kaydı ve veri seti dağılım grafikleri. Dosyayı tarayıcıda doğrudan açabilir veya yerel sunucuyla çalıştırabilirsiniz.
* **Canlı Site (GitHub Pages):** Depo ayarlarında *Pages → Source: GitHub Actions* etkinleştirildiğinde `https://bahattinyunus.github.io/afet-i-lisan/` adresinde otomatik yayınlanır.
* **Komut Satırı Araçları (yalnızca Python 3 standart kütüphanesi):**
  ```bash
  python araclar/ara.py --gunun-sozu
  python araclar/ara.py "itibar" --etiket KAVRAMSAL
  python araclar/ara.py --kavram parrhesia
  python araclar/ara.py --istatistik
  python araclar/dogrula.py --check-js
  ```

---

## İçindekiler

1. [Epistemik Etiketleme Politikası](#epistemik-etiketleme-politikası)
2. [Kavram Sözlüğü: Gıybet, Dedikodu, İftira ve İkiz Kavramlar](#kavram-sözlüğü-gıybet-dedikodu-iftira-ve-ikiz-kavramlar)
3. [Büyük Dinî ve Kadim Geleneklerden Alıntılar](#büyük-dinî-ve-kadim-geleneklerden-alıntılar)
   - [İslam](#islam)
   - [Yahudilik (*Lashon Hara*)](#yahudilik-lashon-hara)
   - [Hristiyanlık (*Detractio*)](#hristiyanlık-detractio)
   - [Budizm (*Sammā Vācā*)](#budizm-sammā-vācā)
   - [Hinduizm ve Tamil Geleneği](#hinduizm-ve-tamil-geleneği)
   - [Konfüçyüsçülük ve Taoculuk](#konfüçyüsçülük-ve-taoculuk)
4. [Antik Felsefe ve Stoacılık](#antik-felsefe-ve-stoacılık)
5. [Modern Felsefe, Epistemoloji ve Eleştirel Kuram](#modern-felsefe-epistemoloji-ve-eleştirel-kuram)
6. [Edebiyat, Türk-İslam Klasikleri ve Atasözleri](#edebiyat-türk-islam-klasikleri-ve-atasözleri)
7. [Evrimsel Psikoloji, Antropoloji ve İşlevselci Görüşler](#evrimsel-psikoloji-antropoloji-ve-işlevselci-görüşler)
8. [Stratejik, Realist ve İronik Perspektifler](#stratejik-realist-ve-ironik-perspektifler)
9. [Hukuk ve Dijital Çağ: *Slander*, *TCK 125*, İptal Kültürü ve *Whistleblowing*](#hukuk-ve-dijital-çağ-slander-tck-125-iptal-kültürü-ve-whistleblowing)
10. [Karşılaştırmalı Küresel Matris](#karşılaştırmalı-küresel-matris)
11. [Söz Filtresi: Gıybet mi, Meşru Bilgi mi? (Karar Ağacı)](#söz-filtresi-gıybet-mi-meşru-bilgi-mi-karar-ağacı)
12. [Depo Yapısı](#depo-yapısı)
13. [Katkıda Bulunma](#katkıda-bulunma)
14. [Lisans ve İletişim](#lisans-ve-iletişim)

---

## Epistemik Etiketleme Politikası

Gıybet üzerine hazırlanan bir metnin kendisinin de kaynak kirliliği üretmemesi için bu depodaki her alıntı ve bulgu şeffaf biçimde etiketlenir:

| Etiket | Anlamı |
| :--- | :--- |
| `[BİRİNCİL]` | Kutsal metin, kanun maddesi, felsefi eser veya doğrudan tarihsel kaynakta yer alan alıntı/hüküm. |
| `[KAVRAMSAL]` | Kelimesi kelimesine alıntı yerine yazarın veya geleneğin yerleşik tezinin/argümanının özeti. |
| `[ATIF]` | Halk arasında veya internette belirli bir kişiye atfedilen, ancak birincil metinlerde kesin olarak doğrulanmayan (apokrif veya kaynağı tartışmalı) söz. |
| `[AMPİRİK]` | Modern psikoloji, antropoloji veya sosyoloji alanında yayımlanmış gözlemsel/deneysel araştırma bulgusu. |

---

## Kavram Sözlüğü: Gıybet, Dedikodu, İftira ve İkiz Kavramlar

Günlük dilde çoğu zaman birbirine karıştırılan bu kavramlar, ahlak ve hukukta birbirinden keskin sınırlarla ayrılır:

| Kavram | Köken / Gelenek | Doğru Olması Şart mı? | Temel Özelliği |
| :--- | :--- | :--- | :--- |
| **Gıybet** (*al-ghībah*) | Arapça / İslam Etiği | Evet (doğru olsa bile gıybettir) | Bir kimsenin yokluğunda, duysa hoşlanmayacağı kusurunu anlatmak. |
| **İftira / Bühtan** | Arapça / İslam & Hukuk | Hayır (uydurmadır) | Bir kişide bulunmayan kötü bir fiil veya niteliği ona isnat etmek. |
| **Nemime / Koğuculuk** | Arapça / İslam Etiği | Fark etmez | İnsanlar arasındaki bağı bozmak amacıyla birinden diğerine laf taşımak. |
| **Tecessüs** | Arapça / İslam Etiği | — | Başkasının gizli ayıplarını, mahremiyetini merakla araştırmak ve gözetlemek. |
| **Lashon Hara** ("Kötü Dil") | İbranice / Yahudi Etiği | Evet (doğru olsa bile yasaktır) | Kişiyi küçük düşüren, zarar veren veya utandıran doğru bilgiyi yaymak. |
| **Rechilut** | İbranice / Yahudi Etiği | Fark etmez | Laf taşımacılık (*nemime* kavramının en yakın karşılığı). |
| **Gossip / Dedikodu** | Eski İngilizce *godsibb* | Hayır (geniş spektrum) | Başlangıçta "vaftiz akrabası/yakın dost" anlamına gelen, zamanla yakın çevre içi üçüncü şahıs sohbetlerine dönüşen olgu. Nötr, olumlu veya yıkıcı olabilir. |
| **Detraction** | Latince / Katolik Teolojisi | Evet | Gizli kalmış gerçek bir kusuru açığa vurarak kişinin itibarını zedelemek. |
| **Calumny** | Latince / Katolik Teolojisi | Hayır | Yalan isnatla itibar suikastı (*bühtan/iftira*). |
| **Slander / Libel** | Common Law (Hukuk) | Genellikle yanlış bilgi | Sözlü (*slander*) veya yazılı/kalıcı (*libel*) hakaret ve itibar zedeleme. |
| **Gerede** ("Boş Lakırdı") | Almanca / Heidegger | Önemsizleşir | Kaynağına inilmemiş, "herkes öyle diyor" yüzeyinde dolaşan epistemik sığlık. |
| **Whistleblowing** | Modern Kurumsal Etik | Evet (kamu yararı) | Yolsuzluk, güvenlik açığı veya ağır ihlallerin meşru kanallarla ifşa edilmesi. |

---

## Büyük Dinî ve Kadim Geleneklerden Alıntılar

### İslam

> `[BİRİNCİL]` **"Ey iman edenler! Zannın çoğundan sakının; çünkü zannın bir kısmı günahtır. Birbirinizin kusurlarını araştırmayın. Biriniz diğerinizi arkasından çekiştirmesin. Biriniz, ölmüş kardeşinin etini yemekten hoşlanır mı? İşte bundan tiksindiniz. Allah'tan korkun; şüphesiz Allah tevbeleri çok kabul edendir, çok merhamet edendir."**
> — *Kur'an-ı Kerim*, Hucurât Suresi, 49:12

> `[BİRİNCİL]` **"Arkadan çekiştirmeyi, yüze karşı eğlenmeyi âdet edinen herkesin vay hâline!"**
> — *Kur'an-ı Kerim*, Hümeze Suresi, 104:1

> `[BİRİNCİL]` **"Yemin edip duran aşağılık kimselere... alabildiğine ayıplayıp kınayan, söz getirip götürenlere (nemime yapanlara) uyma."**
> — *Kur'an-ı Kerim*, Kalem Suresi, 68:10-11

> `[BİRİNCİL]` Hz. Muhammed (s.a.v.) ashabına *"Gıybetin ne olduğunu bilir misiniz?"* diye sorar. *"Allah ve Resulü daha iyi bilir"* cevabı üzerine şöyle buyurur: **"Kardeşini hoşlanmayacağı bir şeyle anmandır."** *"Peki söylediğim şey onda gerçekten varsa?"* diye sorulunca: **"Eğer söylediğin onda varsa gıybetini yapmış olursun; yoksa ona iftira (bühtan) etmiş olursun."**
> — *Sahîh-i Müslim*, Birr 70

* `[KAVRAMSAL]` **İmam Gazâlî (*İhyâu Ulûmi'd-Dîn*):** Bu depoya da adını veren *âfetü'l-lisân* (dilin afetleri) bahsinde gıybeti ayrıntıyla çözümler. Yalnızca dille değil; ima, göz kırpma, taklit ve yazıyla da yapılabileceğini vurgular. Temel psikolojik kaynaklarını öfke, arkadaş çevresine uyma, kendini yüceltme, haset ve alay/eğlence arayışı olarak sınıflandırır; gıybete sessizce onay verip dinleyeni de konuşanın ortağı kabul eder.
* `[KAVRAMSAL]` **İmam Nevevî (*el-Ezkâr* / *Riyâzü's-Sâlihîn*) — 6 Meşru İstisna:** İslam hukuk ve ahlak geleneğinde gıybet mutlak bir suskunluk emri değildir; meşru bir amaç ve zaruret sınırıyla şu durumlarda caiz görülür:
  1. Zulme uğrayanın hakkını aramak için yetkiliye şikâyette bulunması,
  2. Kötülüğü düzeltmek amacıyla ıslah edici birinden yardım istemesi,
  3. Fetva veya hukuki danışma için olayı isim vererek/vermeden anlatması,
  4. Toplumu ve bireyleri gerçek bir zarardan korumak (şahitlik, ticari/evlilik istişaresi, güvenilirlik uyarısı),
  5. Günahı veya ihlali alenen, gizleme gereği duymadan işleyenin bu aleni fiilini anması,
  6. Kişiyi kötülemek değil, yalnızca tanımak/ayırt etmek amacıyla yerleşik bir lakabını veya fiziksel özelliğini söylemesi.

---

### Yahudilik (*Lashon Hara*)

> `[BİRİNCİL]` **"Halkının arasında laf taşıyan olarak dolaşma; komşunun kanına karşı sessiz durma."**
> — *Tevrat / Levililer (Vayikra)*, 19:16

> `[BİRİNCİL]` **"Ölüm de yaşam da dilin elindedir; onu seven meyvesini yer."**
> — *Süleyman'ın Özdeyişleri (Mişley)*, 18:21

> `[BİRİNCİL]` **"Odun olmayınca ateş söner; dedikoducu olmayınca kavga diner."**
> — *Süleyman'ın Özdeyişleri (Mişley)*, 26:20

> `[BİRİNCİL]` **"Kötü dil (*lashon hara*) üç kişiyi öldürür: konuşanı, dinleyeni ve hakkında konuşulanı."**
> — *Babil Talmudu*, Arakhin 15b

* `[KAVRAMSAL]` **Haham Israel Meir Kagan (*Chafetz Chaim*, 1873):** *Lashon Hara* hukukunu modern dönemde en sistematik biçimde derleyen eser olan *Sefer Chafetz Chaim*'de, bir bilginin doğru olmasının onu yaymak için yeterli olmadığını; yalnızca **yapıcı fayda ve zarardan koruma (*to'elet*)** koşulu bulunduğunda (ve öfke/nefret gütmeden, olayı abartmadan) konuşmanın meşruiyet kazanabileceğini belirtir.

---

### Hristiyanlık (*Detractio*)

> `[BİRİNCİL]` **"Yargılamayın ki, siz de yargılanmayasınız... Kardeşinin gözündeki çöpü görürsün de, kendi gözündeki merteği neden fark etmezsin?"**
> — *Matta İncili*, 7:1-3

> `[BİRİNCİL]` **"Dil de küçücük bir organdır ama büyük işlerle övünür. Bakın, küçücük bir kıvılcım koca bir ormanı tutuşturur! Dil de bir ateştir..."**
> — *Yakup'un Mektubu*, 3:5-6

> `[BİRİNCİL]` **"Ağzınızdan hiç kötü söz çıkmasın. İşitenler lütuf bulsun diye, ihtiyaca göre yapıcı sözler söyleyin."**
> — *Efesliler*, 4:29

* `[KAVRAMSAL]` **Thomas Aquinas (*Summa Theologiae*, II-II, Soru 73 — *De Detractione*):** Gizli bir gerçeği ifşa ederek başkasının itibarını zedelemeyi (*detraction*), yalan isnatla yapılan iftiradan (*calumny*) ayırır. Aquinas, iyi adı maddi servetten daha ağır bir varlık olarak değerlendirir; çünkü çalınan para veya mal geri verilebilirken, kırılan itibarın tamiri çoğu zaman imkânsızdır.

---

### Budizm (*Sammā Vācā*)

> `[BİRİNCİL]` **"Başkalarının kusurlarına, yaptıklarına veya yapmadıklarına bakma; kendi yaptıklarına ve yapmadıklarına bak."**
> — *Dhammapada*, 50

* `[KAVRAMSAL]` **Doğru Söz (*Sammā Vācā*):** Sekiz Aşamalı Asil Yol'un etik ayaklarından biridir ve dört konuşma biçimini terk etmeyi gerektirir:
  1. Yalan söylemek (*musāvādā*)
  2. **Bölücü ve dedikoducu konuşma (*pisuṇā vācā*)**
  3. Kırıcı, sert ve aşağılayıcı söz (*pharusā vācā*)
  4. Boş ve anlamsız lakırdı (*samphappalāpā*)
* `[KAVRAMSAL]` ***Abhaya Sutta* (Majjhima Nikāya 58):** Buda, bir sözü dile getirip getirmemek için şu ölçüyü koyar: **Yanlış ve zararlı** olan söylenmez; **doğru ama faydasız** olan da söylenmez; yalnızca **doğru ve faydalı** olan — muhatabın hoşuna gitmeyecek olsa bile — doğru zaman gözetilerek söylenir.

---

### Hinduizm ve Tamil Geleneği

> `[BİRİNCİL]` **"Kimseyi incitmeyen, doğru, hoş ve faydalı olan söz... konuşmanın disiplinidir (*vāṅ-mayaṃ tapaḥ*)."**
> — *Bhagavad Gita*, 17.15

> `[BİRİNCİL]` **"Gerçeği söyle, hoşa gideni söyle; hoşa gitmeyen gerçeği söyleme; hoşa giden yalanı da söyleme — bu ebedî yasadır."**
> — *Manusmriti*, 4.138 (*Satyam brūyāt priyam brūyāt*)

* `[KAVRAMSAL]` **Tiruvalluvar (*Tirukkural*, Bölüm 19 — *Puran-Kooraamai* / Arkadan Konuşmama):** Klasik Tamil felsefesi eseri *Tirukkural*'da bütünüyle gıybete ayrılmış on beyitlik müstakil bir bölüm bulunur. Bu bölümün ana vurgusu şudur: *Başka zaafları olan bir insan bile arkadan konuşmuyorsa görece erdemlidir; yüzüne gülüp arkasından konuşmak ise açık bir düşmanlıktan ve ağır kabahatlerden bile daha yıkıcıdır.*

---

### Konfüçyüsçülük ve Taoculuk

> `[BİRİNCİL]` **"Soylu kişi (*Junzi*) başkalarının iyiliğini tamamlar, kötülüğünü değil; küçük insan ise bunun tersini yapar."**
> — *Konfüçyüs, Konuşmalar (Lunyu)*, 12.16

> `[BİRİNCİL]` **"Kendinden ağır hesap soran, başkalarından ise hafif talepte bulunan kişi, kin ve garezden uzak kalır."**
> — *Konfüçyüs, Konuşmalar (Lunyu)*, 15.15

> `[BİRİNCİL]` **"Doğru sözler süslü değildir; süslü sözler doğru değildir. İyi insan tartışmaya girmez; tartışan insan iyi değildir."**
> — *Lao Tzu, Tao Te Ching*, 81

---

## Antik Felsefe ve Stoacılık

> `[BİRİNCİL]` **"Eğer biri sana falancanın senin hakkında kötü konuştuğunu söylerse, söylenenlere karşı savunmaya geçme; şöyle yanıt ver: 'Demek ki o benim diğer kusurlarımı bilmiyormuş; yoksa sadece bunları söylemekle kalmazdı.'"**
> — *Epiktetos, Enchiridion (El Kitabı)*, 33.9

* `[KAVRAMSAL]` **Marcus Aurelius (*Kendime Düşünceler*, IV.18):** Zihnini yormayı bırakıp yalnızca kendi eylemlerinin adaletine ve doğruluğuna odaklanan kişi, komşusunun ne söylediğine, ne yaptığına veya ne düşündüğüne bakmadığı için muazzam bir zaman ve dinginlik kazanır.
* `[KAVRAMSAL]` **Plutarkhos (*De Garrulitate* — *Gevezelik Üzerine*):** Gevezeliği sadece konuşma bolluğu değil, sır saklama ve zihin kontrolü zafiyeti olarak inceler; gıybetin çoğu kez dinleme yetersizliğinden ve başkasının mahremiyetini tutamama dürtüsünden doğduğunu savunur.
* `[KAVRAMSAL]` **Seneca (*Ahlak Mektupları*, 105):** Dedikoduya ve kıskançlık kışkırtmasına girmemeyi, toplumsal huzur (*tranquillitas*) ve kişisel güvenlik açısından rasyonel bir kendini koruma stratejisi olarak konumlandırır.

> `[ATIF]` **Üç Elek Testi (Sokrates'e atfedilen apokrif gelenek):** Antik Yunan metinlerinde (Platon veya Ksenophon) birebir yer almasa da modern etik literatüründe Sokrates'e atfedilerek yaygınlaşan pratik süzgeçtir. Birisi başkası hakkında bir şey anlatmak istediğinde üç soru sorulur:
> 1. **Doğruluk:** *Bunun tamamen gerçek olduğundan emin misin?*
> 2. **İyilik:** *Bana anlatacağın şey iyi bir şey mi?*
> 3. **Fayda:** *Bunu bilmemin bana veya ilgiliye bir faydası var mı?*
> *(Cevap üçüne de "hayır" ise anlatmanın hiçbir anlamı yoktur.)*

---

## Modern Felsefe, Epistemoloji ve Eleştirel Kuram

> `[BİRİNCİL]` **"İnsan eylemleriyle alay etmemek, ağlamamak, onlardan nefret etmemek; yalnızca onları anlamak için çaba gösterdim."**
> — *Baruch Spinoza, Tractatus Politicus*, I.4

* `[KAVRAMSAL]` **Immanuel Kant (*Ahlak Metafiziği — Tugendlehre*):** Kişinin itibarını arkadan aşındırmayı (*Nachrede*), hukuken suç oluşturmasa dahi **insanı bir "amaç" yerine merak/eğlence tüketim "aracı" hâline getirdiği** için kategorik olarak ahlak dışı sayar. Önemli olan yalnızca aktarılanın doğruluğu değil, konuşanın bunu insan onuruna saygılı bir niyetle yapıp yapmadığıdır.
* `[KAVRAMSAL]` **Søren Kierkegaard (*Şimdiki Çağ*, 1846):** Modern çağın hastalığını **"boş lakırdı" (*snak*)** kavramıyla tanımlar. Eylemin, risk almanın ve kişisel sorumluluğun yerini alan kamuoyu gevezeliği; özel ile kamusal arasındaki sınırı bulanıklaştırır ve herkesi "hiçbir şeyi derinlemesine üstlenmeden her şey hakkında konuşan" bir kitleye dönüştürür.
* `[KAVRAMSAL]` **Friedrich Nietzsche (*Ahlakın Soykütüğü Üzerine*):** Gizli kötüleme ve ahlaki kınamanın altında çoğu zaman ***ressentiment*** (hınç ve bastırılmış kıskançlık) mekanizmasının yattığını çözümler; doğrudan yüzleşemeyen veya rekabet edemeyen özne, rakibini arkadan küçülterek sahte bir üstünlük hazzı üretir.
* `[KAVRAMSAL]` **Martin Heidegger (*Varlık ve Zaman*, §35 — *Gerede*):** Dedikoduyu ahlakçılığın dışına çıkararak **epistemolojik ve ontolojik bir sorun** olarak ele alır. *Gerede* (boş laf/dedikodu), bir olguyu kaynağından araştırma zahmetini ortadan kaldırır; "öyle söyleniyor" (*das Man*) düzeyinde herkesin bildiğini sandığı, gerçekte ise derinlikten ve sorumlu doğrulamadan kopuk bir yüzeysel anlama yanılsaması yaratır.
* `[KAVRAMSAL]` **Arthur Schopenhauer (*Parerga ve Paralipomena*):** Başkasının talihsizliğinden veya ayıbından duyulan gizli sevinci (*Schadenfreude*) ve zihinsel can sıkıntısını, insanları başkalarının hayatlarını didiklemeye iten başlıca psikolojik yakıtlar arasında görür.

> `[ATIF]` **"Büyük zihinler fikirleri tartışır; orta zihinler olayları tartışır; küçük zihinler insanları tartışır."**
> — *Yaygın olarak Eleanor Roosevelt'e atfedilir; ancak benzer kalıpların 19. yüzyıl sonu ve 20. yüzyıl başı metinlerine (ör. Charles Edward Jefferson, Henry Thomas Buckle geleneği) dayandığına dair kaynak tartışmaları vardır.*

---

## Edebiyat, Türk-İslam Klasikleri ve Atasözleri

> `[BİRİNCİL]` **"İyi bir isim, erkek olsun kadın olsun, ruhlarının en yakın mücevheridir: Paramı çalan çerçöp çalmış olur... Ama iyi adımı benden çalan, kendisini zenginleştirmeyen ama beni gerçekten yoksullaştıran bir şeyi çalmış olur."**
> — *William Shakespeare, Othello*, 3. Perde, 3. Sahne *(anlam çevirisi)*

> `[BİRİNCİL]` **"Söz ola kese savaşı / Söz ola bitire başı / Söz ola ağulu aşı / Bal ile yağ ede bir söz."**
> — *Yunus Emre*

> `[BİRİNCİL]` **"Kardeşim sen düşünceden ibaretsin; geriye kalan et ve kemiksin. Gül düşünürsen gülistan olursun, diken düşünürsen dikenlik olursun."**
> — *Mevlânâ Celâleddîn-i Rûmî, Mesnevî*, II. Cilt *(yaygın Türkçe çeviri)*

> `[ATIF]` **"Başkalarının kusurunu örtmede gece gibi ol."**
> — *Mevlânâ'ya atfedilen "Yedi Öğüt" geleneği (birincil Mesnevî metninde bu şekliyle birebir doğrulanmamıştır).*

* `[KAVRAMSAL]` **Yusuf Has Hâcib (*Kutadgu Bilig*):** Dili, kişinin kapısında yatan bir aslan olarak betimler; sahibi dikkatsiz ve ölçüsüz davranırsa ilk parçalayacağı kişi kendisidir.
* **Türk Atasözleri ve Epistemik Yorumu:**
  * *"Söz gümüşse sükût altındır."* — İhtiyat ve ölçü ilkesi.
  * *"Ağzından çıkanı kulağın duysun."* — Öz-denetim uyarısı.
  * *"El âlemin ağzı torba değil ki büzesin."* — Dedikodu evreninin kontrol edilemezliği ve stoik kabulleniş.
  * *"Çamur at, izi kalsın."* — İftira asimetrisi: Yalan çürütülse bile itibar lekesinin tam silinmemesi.
  * *"Ateş olmayan yerden duman çıkmaz."* — **Epistemik tuzak:** Gıybeti ve söylentiyi meşrulaştırmak için sıkça kullanılan ama kasıtlı dezenformasyon ve önyargı çağında yanlış pozitif (*false positive*) üreten kestirme yargı (*heuristic*).

---

## Evrimsel Psikoloji, Antropoloji ve İşlevselci Görüşler

Gıybet yalnızca "ahlaki bir arıza" olsaydı, insanlık tarihi boyunca bu kadar yaygın kalamayabilirdi. Bilim insanları olguya yargılamadan, işlevi ve evrimsel kökeni açısından da bakar:

* `[AMPİRİK]` **Robin Dunbar (*Grooming, Gossip, and the Evolution of Language*, 1996) — Sosyal Tımarlama Hipotezi:**
  * Primatlar küçük gruplarda fiziksel olarak birbirini temizleyerek (*grooming*) bağ kurarken, insan grupları büyüdükçe (ünlü **Dunbar Sayısı: yaklaşık 150 kişi**) fiziksel temas yetersiz kaldı.
  * Dunbar'a göre **dil, felsefi analizlerden önce "sesli tımarlama" — yani dedikodu — aracı olarak evrildi**. Günlük insan konuşmalarının **yaklaşık üçte ikisinin (~%65)** sosyal ilişkiler, kimin kiminle olduğu ve güvenilirlik değerlendirmeleri etrafında döndüğünü öne sürer.
* `[KAVRAMSAL]` **Yuval Noah Harari (*Sapiens*, 2014) — Dedikodu Teorisi:**
  * Bilişsel Devrim'de Homo sapiens'i diğer insan türlerinden ayıran temel avantajlardan birinin **karmaşık sosyal bilgi paylaşımı** olduğunu vurgular. Kimin yalancı, kimin hilekâr, kimin güvenilir olduğunu üçüncü kişilerden öğrenebilen topluluklar çok daha geniş ölçekte iş birliği kurabilmiştir.
* `[KAVRAMSAL]` **Max Gluckman (1963, *Gossip and Scandal*) — İşlevselci / Toplulukçu Bakış:**
  * Dedikoduyu bütünüyle zararlı değil, **topluluğun normlarını koruyan ve sınırlarını çizen bir tutkal** olarak görür. Gluckman'ın temel tezi: *Bir grubun dedikodusuna dahil olabilmek, o gruba ait olmanın en belirgin kültürel işaretlerinden biridir.*
* `[KAVRAMSAL]` **Robert Paine (1967, *What is Gossip About?*) — Bireyci / Çıkar Odaklı Bakış:**
  * Gluckman'a itiraz ederek dedikodunun her zaman "grup iyiliğine" çalışmadığını savunur. Ona göre dedikodu, **bireyin kendi çıkarını korumak, sosyal sermaye toplamak ve rakiplerini zayıflatmak için bilgiyi seçici olarak yönetmesidir.**
* `[AMPİRİK]` **Matthew Feinberg & Robb Willer (2012, 2014) — Prososyal Dedikodu (*Prosocial Gossip*):**
  * Sosyal psikoloji deneyleri, gruptaki bencil ve hilekâr davranışları paylaşmaya yönelik "prososyal dedikodu"nun, doğrudan ceza mekanizmaları olmadan bile iş birliğini artırabildiğini ve bedavacılığı (*free-riding*) caydırabildiğini göstermiştir.
* `[AMPİRİK]` **Megan Robbins & Alexander Karan (2019, *Social Psychological and Personality Science*):**
  * Doğal ortamlarda gün içi ses kaydı (EAR yöntemi) kullanan bu saha çalışmasında, katılımcıların günde **yaklaşık 52 dakika** başkaları hakkında konuştuğu saptandı.
  * Kritik bulgu: Bu konuşmaların **büyük çoğunluğu nötr bilgi paylaşımıydı** (yaklaşık dörtte üçü civarı); **görece küçük bir kısmı olumsuz** (kötüleyici/eleştirel), daha da küçük bir kısmı ise **olumlu** nitelikteydi.

---

## Stratejik, Realist ve İronik Perspektifler

> `[BİRİNCİL]` **"Dünyada hakkında konuşulmaktan daha kötü tek bir şey vardır; o da hakkında hiç konuşulmamaktır."**
> — *Oscar Wilde, Dorian Gray'in Portresi* *(ironik / ters açı)*

* `[KAVRAMSAL]` **Baltasar Gracián (*Akıllılık Sanatı / Oráculo Manual*):** Sırrı elde tutma ve bilgi asimetrisi üzerine realist öğütler verir; başkasının açığını bilmek stratejik farkındalık sağlar, ancak dedikodu yapıp konuşmayı uzatmak kişinin kendi zaafını açığa çıkarır.
* `[KAVRAMSAL]` **Niccolò Machiavelli (*Prens*):** Siyasal gerçeklikte yöneticinin *gerçekte kim olduğundan ziyade* **halkın dilinde ve gözünde nasıl göründüğünün** (itibar algısı) güç mücadelesini belirlediğine işaret eder.

---

## Hukuk ve Dijital Çağ: *Slander*, *TCK 125*, İptal Kültürü ve *Whistleblowing*

![Hukuk ve Dijital Çağ — Geçici Fısıltıdan Kalıcı Kayda](gorseller/hukuk-ve-dijital-cag.jpg)

Tarihte gıybet "kulaktan kulağa yayılıp unutulan geçici bir söz" iken, dijital çağda **kayıtlı, aranabilir, bağlamdan kopuk ve ölçeklenebilir bir veriye** dönüşmüştür (**Daniel Solove, *The Future of Reputation*, 2007**).

### 1. Türk Hukukunda Gıybetin Karşılığı
* `[BİRİNCİL]` **TCK Madde 125 (Hakaret — Gıyapta Hakaret):** Bir kimseye onur, şeref ve saygınlığını rencide edebilecek nitelikte somut bir fiil veya olgu isnat etmek veya sövmek suçtur. Mağdurun **yokluğunda (gıyabında)** işlenen hakaretin suç oluşturması için fiilin **en az üç kişiyle ihtilat ederek** (iletişim kurarak / paylaşarak) gerçekleştirilmesi şarttır. *(Not: "Sadece iki kişi kendi aramızda konuştuk" durumu etik olarak gıybet olsa da tek başına bu ihtilat şartını sağlamayabilir.)*
* `[BİRİNCİL]` **TCK Madde 132 & 134 (Haberleşme / Özel Hayatın Gizliliği) ve Madde 136 (Kişisel Verileri Hukuka Aykırı Yayma):** Özel mesaj ekran görüntülerini, ses kayıtlarını veya gizli bilgileri mesajlaşma gruplarında veya sosyal medyada dolaşıma sokmak ağır cezai yaptırımlar doğurabilir.
* `[BİRİNCİL]` **TCK Madde 267 (İftira):** Yetkili makamlara, işlemediğini bildiği halde bir kimse hakkında hukuka aykırı fiil isnat etmek.

### 2. Küresel Hukuk ile Etik Gelenekler Arasındaki Büyük Ayrım
* **Anglo-Sakson Hukuku (*Common Law — Defamation*):** Sözlü hakaret (*slander*) ve yazılı/dijital hakaret (*libel*) davalarında **iddianın doğru olması (*truth*)** çoğu zaman güçlü bir hukuki savunmadır.
* **İslam (*Gıybet*) ve Yahudilik (*Lashon Hara*) Etiği:** Bir sözün **doğru olması**, onu yaymayı otomatik olarak ahlaki kılmaz; tam tersine gizli bir kusur gerçek olduğu için onu yaymak "gıybet / *lashon hara*" kapsamına girer.

### 3. Dijital Çağ Dinamikleri
* **AB — GDPR Madde 17 (Unutulma Hakkı / *Right to be Forgotten*):** Geçmişteki söylentilerin, bağlamını yitirmiş haberlerin ve küçük düşürücü dijital izlerin ömür boyu damgaya dönüşmesine karşı hukuki denge arayışı.
* **İptal Kültürü (*Cancel Culture*) ve Siber Linç:** Yargı süreci ve savunma hakkı işletilmeden, parçalı ekran görüntüleriyle kitlesel itibar infazı — *Gerede*'nin (Heidegger) algoritmik olarak büyütülmüş hâli.
* ***Whistleblowing* (Kamu Yararına İfşa — ör. AB Direktifi 2019/1937):** Yolsuzluk, iş güvenliği riski, taciz veya kamu zararı oluşturan eylemlerin yetkili ve koruma altındaki kanallara bildirilmesi **gıybet değil, toplumsal sorumluluk ve hukuki haktır.**

---

## Karşılaştırmalı Küresel Matris

*(Hukuki sınırlar ve meşru istisnalar, somut olayın şartlarına ve yargı çevresine göre değişiklik gösterebilir.)*

| Gelenek / Disiplin | Temel Kavram | Doğru Bilgi de Yasak mı? | Temel Perspektif | Meşru İstisna / Sınır |
| :--- | :--- | :--- | :--- | :--- |
| **İslam** | Gıybet / Nemime / Bühtan | **Evet** (gıybet) | İnsanın onurunu ve toplumsal güveni koruma | 6 meşru istisna (zulüm şikâyeti, istişare, kamu zararı vb.) |
| **Yahudilik** | *Lashon Hara* / *Rechilut* | **Evet** | Konuşan, dinleyen ve mağdur üçlüsüne zarar | *To'elet* (yapıcı fayda ve zarardan koruma) |
| **Hristiyanlık** | *Detraction* / *Calumny* | **Evet** (*detraction*) | İtibarın maddi maldan bile kıymetli olması | Meşru şahitlik ve ortak iyinin korunması |
| **Budizm** | *Pisuṇā Vācā* | **Evet** (faydasız ise) | Bölücü sözden arınma (*Sammā Vācā*) | Doğru, faydalı ve doğru zamanlı söz |
| **Hinduizm** | *Vāṅ-mayaṃ tapaḥ* / *Ahimsa* | **Kısmen** (inciticiyse) | Doğruluk (*satya*) + incitmeme (*ahimsa*) dengesi | İncitmeyen, faydalı hakikat |
| **Konfüçyüsçülük** | *Junzi* vs. küçük insan | Durumsal | Başkasının iyiliğini tamamlama | Öz-eleştiri ve toplumsal uyum |
| **Stoacılık** | Öz-denetim / Sükûnet | Uygulamada kaçınılır | Başkasının kusuru yerine kendi karakterine odaklanma | Zihinsel dinginliği koruma |
| **Heidegger** | *Gerede* (Boş Lakırdı) | Konu dışı (epistemik) | Kaynağından kopuk yüzeysel bilgi eleştirisi | Birincil kaynaktan doğrulanan kavrayış |
| **Dunbar / Harari** | Sosyal Tımarlama / Dedikodu Teorisi | Hayır (işlevsel) | Güven denetimi ve büyük grup iş birliği | Prososyal bilgi akışı |
| **Gluckman / Paine** | Grup normu vs. bilgi stratejisi | Hayır (sosyolojik) | Grup sınırları / bireysel çıkar yönetimi | Topluluk bütünlüğü |
| **Türk Hukuku** | Gıyapta Hakaret (TCK 125) | İsnadın niteliğine göre | Kişilik hakkı ve özel hayatın korunması | En az 3 kişiyle ihtilat, haber verme, savunma hakkı |
| **Common Law** | *Slander* / *Libel* | **Genellikle hayır** | Yasal hakikat ve itibar dengesi | İddianın kanıtlanmış gerçek olması, kamu yararı |

---

## Söz Filtresi: Gıybet mi, Meşru Bilgi mi? (Karar Ağacı)

Bu akış diyagramı; **Üç Elek Testi**, ***Lashon Hara (To'elet)***, **İslami zaruret şartları**, **epistemik doğrulama** ve **modern *whistleblowing* etik ilkelerinin** sentezidir:

```mermaid
flowchart TD
    A[Üçüncü bir kişi hakkında konuşma isteği] --> B{Bilgi birinci elden mi ve doğrulandı mı?}
    B -- Hayır --> C[DUR: Zan / Gerede / İftira riski]
    B -- Evet --> D{Muhatap konuşmadan rahatsız olur muydu?}
    D -- Hayır / Olumlu --> E[SERBEST: Nötr bilgi veya övgü]
    D -- Evet --> F{Somut bir zararı önleme veya kamu yararı var mı?}
    F -- Hayır --> G[DUR: Merak, eğlence veya hınç kaynaklı gıybet]
    F -- Evet --> H{Önce kişinin kendisiyle veya yetkili kanalla çözülebilir mi?}
    H -- Evet --> I[İLGİLİYLE / YETKİLİYLE ÇÖZ]
    H -- Hayır --> J{Konuşulan kişi bu bilgiyi duyması gereken doğru muhatap mı?}
    J -- Hayır --> G
    J -- Evet --> K[MEŞRU BİLDİRİM: Abartısız, öfkesiz, gerektiği kadar aktar]
```

---

## Depo Yapısı

Bu depo, ana başvuru metnine ek olarak tematik inceleme belgeleri ve filtrelenebilir JSON veri setiyle modüler biçimde yapılandırılmıştır:

```text
afet-i-lisan/
├── README.md
├── index.html                                # Etkileşimli web arşivi ve Söz Filtresi (GitHub Pages)
├── LICENSE                                   # CC BY-SA 4.0
├── CONTRIBUTING.md                           # Atıf ve doğrulama kuralları
├── .github/
│   ├── workflows/
│   │   ├── dogrulama.yml                     # Otomatik şema, UTF-8 ve bağlantı kontrolü
│   │   └── pages.yml                         # GitHub Pages dağıtım akışı
│   ├── ISSUE_TEMPLATE/yeni-alinti.yml        # Yeni kayıt öneri formu
│   └── PULL_REQUEST_TEMPLATE.md              # PR kontrol listesi
├── assets/
│   ├── styles.css                            # Açık/koyu tema destekli editoryal stil
│   └── app.js                                # Arama, filtreleme, Söz Filtresi ve istatistikler
├── araclar/
│   ├── dogrula.py                            # JSON/şema/bağlantı doğrulayıcı ve --sync-js
│   └── ara.py                                # Komut satırı arama, rastgele ve günün sözü aracı
├── gorseller/
│   ├── hero-banner.jpg                       # Ana kapak illüstrasyonu (Nano Banana)
│   ├── hukuk-ve-dijital-cag.jpg              # Bölüm 05 illüstrasyonu (Nano Banana)
│   ├── kavram-sozlugu.svg                    # Bölüm 01 vektör kapak
│   ├── dini-gelenekler.svg                   # Bölüm 02 vektör kapak
│   ├── felsefi-ekoller.svg                   # Bölüm 03 vektör kapak
│   ├── evrimsel-sosyolojik.svg               # Bölüm 04 vektör kapak
│   ├── pratik-rehber.svg                     # Bölüm 06 vektör kapak
│   └── favicon.svg                           # Web arayüzü simgesi
├── docs/
│   ├── 01-kavram-sozlugu.md                  # Etimoloji ve çok dilli karşılıklar
│   ├── 02-dini-gelenekler.md                 # Genişletilmiş teolojik ve fıkhi/etik analiz
│   ├── 03-felsefi-ekoller.md                 # Antik çağdan Heidegger ve Foucault'ya
│   ├── 04-evrimsel-ve-sosyolojik.md          # Dunbar, Gluckman, Paine, Elias & Scotson
│   ├── 05-hukuk-ve-dijital-cag.md            # TCK, AİHS, Common Law, GDPR, whistleblowing
│   └── 06-pratik-rehber-ve-karsilastirma.md  # Günlük tepkiler, parrhesia ve onarım rehberi
└── veri/
    ├── alintilar.json                        # 78 kayıtlı, etiketli JSON veri seti (v1.1.0)
    ├── alintilar.js                          # Çevrimdışı web arayüzü için otomatik üretim
    └── alintilar.schema.json                 # JSON Schema (Draft 2020-12) doğrulama şeması
```

### Hızlı Erişim

* [Etkileşimli Web Arayüzü (`index.html`)](index.html): Arama, filtreleme, Söz Filtresi ve dağılım grafikleri
* [01 — Kavram Sözlüğü](docs/01-kavram-sozlugu.md): Etimoloji, çok dilli karşılıklar ve sınır ayrımları
* [02 — Dinî Gelenekler](docs/02-dini-gelenekler.md): Genişletilmiş teolojik, fıkhi ve etik analiz
* [03 — Felsefi Ekoller](docs/03-felsefi-ekoller.md): Antik felsefeden modern epistemolojiye ve edebiyata
* [04 — Evrimsel ve Sosyolojik Yaklaşımlar](docs/04-evrimsel-ve-sosyolojik.md): Dunbar, Harari, Gluckman, Paine, Elias & Scotson, Feinberg & Willer, Robbins & Karan
* [05 — Hukuk ve Dijital Çağ](docs/05-hukuk-ve-dijital-cag.md): TCK, AİHS, Common Law, GDPR, iptal kültürü ve *whistleblowing*
* [06 — Pratik Rehber](docs/06-pratik-rehber-ve-karsilastirma.md): Gıybet anında 7 somut tepki, *parrhesia* farkı, iş yeri iletişimi ve onarım adımları
* [Alıntılar Veri Seti (`veri/alintilar.json`)](veri/alintilar.json) & [JSON Şeması](veri/alintilar.schema.json): Etiketli, kaynaklı ve doğrulanabilir arşiv
* [Katkıda Bulunma Rehberi (`CONTRIBUTING.md`)](CONTRIBUTING.md): Atıf, doğrulama ve PR kuralları

---

## Katkıda Bulunma

Yeni bir kültür, yazar, atasözü veya yasal düzenleme eklemek için *Pull Request* gönderebilirsiniz. Ayrıntılı atıf, doğrulama ve JSON veri seti kuralları için [CONTRIBUTING.md](CONTRIBUTING.md) dosyasına bakın. Her katkı şu üç temel şartı sağlamalıdır:

1. **Kaynak Türü Belirtimi:** Eklenen her alıntı `[BİRİNCİL]`, `[KAVRAMSAL]`, `[ATIF]` veya `[AMPİRİK]` etiketlerinden birini taşımalıdır.
2. **İkincil Kaynak Disiplini:** İnternette dolaşan ancak aslı kanıtlanmamış sözler doğrudan yazarın kesin sözü gibi yazılamaz; tartışmalıysa `[ATIF]` etiketiyle şerh düşülmelidir.
3. **Çoğulculuk:** Yalnızca kınayıcı değil; sosyolojik, antropolojik, edebi ve karşıt/işlevsel görüşlere de yer verilir.

---

## Lisans ve İletişim

Bu içerik **[CC BY-SA 4.0](LICENSE)** ([Creative Commons özet sayfası](https://creativecommons.org/licenses/by-sa/4.0/deed.tr)) lisansı ile paylaşılmıştır; kaynak göstererek ve aynı lisansla paylaşarak özgürce kullanabilir, çevirebilir ve geliştirebilirsiniz.

* **Sürdürücü:** `@bahattinyunus`
* **Kurulum:**
  ```bash
  git clone https://github.com/bahattinyunus/afet-i-lisan.git
  cd afet-i-lisan
  ```

---

<p align="center">
  <em>“İnsan bu dünyaya ilim ve dua vasıtasıyla tekemmül etmek için gelmiştir.”</em><br>
  <sub>— Bediüzzaman Said Nursî</sub>
</p>
