(() => {
  "use strict";

  const KATEGORI_ETIKET = {
    "dini-gelenek": "Dinî Gelenek",
    "felsefe": "Felsefe",
    "edebiyat": "Edebiyat",
    "evrimsel-sosyolojik": "Evrimsel & Sosyolojik",
    "stratejik": "Stratejik",
    "hukuk": "Hukuk & Dijital Çağ",
  };

  const ETIKET_SINIF = {
    "BİRİNCİL": "badge-birincil",
    "KAVRAMSAL": "badge-kavramsal",
    "ATIF": "badge-atif",
    "AMPİRİK": "badge-ampirik",
  };

  const KAVRAMLAR = [
    ["Gıybet (al-ghībah)", "Arapça / İslam Etiği", "Evet (doğru olsa bile gıybettir)", "Bir kimsenin yokluğunda, duysa hoşlanmayacağı kusurunu anlatmak."],
    ["İftira / Bühtan", "Arapça / İslam & Hukuk", "Hayır (uydurmadır)", "Bir kişide bulunmayan kötü bir fiil veya niteliği ona isnat etmek."],
    ["Nemime / Koğuculuk", "Arapça / İslam Etiği", "Fark etmez", "İnsanlar arasındaki bağı bozmak amacıyla birinden diğerine laf taşımak."],
    ["Tecessüs", "Arapça / İslam Etiği", "—", "Başkasının gizli ayıplarını, mahremiyetini merakla araştırmak ve gözetlemek."],
    ["Lashon Hara", "İbranice / Yahudi Etiği", "Evet (doğru olsa bile yasaktır)", "Kişiyi küçük düşüren, zarar veren veya utandıran doğru bilgiyi yaymak."],
    ["Rechilut", "İbranice / Yahudi Etiği", "Fark etmez", "Laf taşımacılık (nemime kavramının en yakın karşılığı)."],
    ["Gossip / Dedikodu", "Eski İngilizce (godsibb)", "Hayır (geniş spektrum)", "Yakın çevre içi üçüncü şahıs sohbetleri; nötr, olumlu veya yıkıcı olabilir."],
    ["Detraction", "Latince / Katolik Teolojisi", "Evet", "Gizli kalmış gerçek bir kusuru açığa vurarak kişinin itibarını zedelemek."],
    ["Calumny", "Latince / Katolik Teolojisi", "Hayır", "Yalan isnatla itibar suikastı (bühtan / iftira)."],
    ["Slander / Libel", "Common Law (Hukuk)", "Genellikle yanlış bilgi", "Sözlü (slander) veya yazılı/kalıcı (libel) hakaret ve itibar zedeleme."],
    ["Gerede (Boş Lakırdı)", "Almanca / Heidegger", "Önemsizleşir", "Kaynağına inilmemiş, 'herkes öyle diyor' yüzeyinde dolaşan epistemik sığlık."],
    ["Kageguchi (陰口)", "Japonca", "Fark etmez", "Kelime anlamı 'gölge ağız'; kişinin yokluğunda arkasından konuşma."],
    ["Parrhesia", "Antik Yunanca / Foucault", "Evet (ve yüz yüze)", "Hakikati üçüncü kişiye değil, kişisel risk alarak doğrudan muhatabın yüzüne söylemek."],
    ["Whistleblowing", "Modern Kurumsal Etik", "Evet (kamu yararı)", "Yolsuzluk, güvenlik açığı veya ağır ihlallerin meşru kanallarla ifşa edilmesi."],
  ];

  const MATRIS = [
    ["İslam", "Gıybet / Nemime / Bühtan", "Evet (gıybet)", "İnsan onurunu ve toplumsal güveni koruma", "6 meşru istisna (zulüm şikâyeti, istişare, kamu zararı vb.)", "yes"],
    ["Yahudilik", "Lashon Hara / Rechilut", "Evet", "Konuşan, dinleyen ve mağdur üçlüsüne zarar", "To'elet (yapıcı fayda ve zarardan koruma)", "yes"],
    ["Hristiyanlık", "Detraction / Calumny", "Evet (detraction)", "İtibarın maddi maldan bile kıymetli olması", "Meşru şahitlik ve ortak iyinin korunması", "yes"],
    ["Budizm", "Pisuṇā Vācā", "Evet (faydasız ise)", "Bölücü sözden arınma (Sammā Vācā)", "Doğru, faydalı ve doğru zamanlı söz", "yes"],
    ["Hinduizm", "Vāṅ-mayaṃ tapaḥ / Ahimsa", "Kısmen (inciticiyse)", "Doğruluk (satya) + incitmeme (ahimsa) dengesi", "İncitmeyen, faydalı hakikat", "mixed"],
    ["Konfüçyüsçülük", "Junzi vs. küçük insan", "Durumsal", "Başkasının iyiliğini tamamlama", "Öz-eleştiri ve toplumsal uyum", "mixed"],
    ["Stoacılık", "Öz-denetim / Sükûnet", "Uygulamada kaçınılır", "Başkasının kusuru yerine kendi karakterine odaklanma", "Zihinsel dinginliği koruma", "yes"],
    ["Heidegger", "Gerede (Boş Lakırdı)", "Konu dışı (epistemik)", "Kaynağından kopuk yüzeysel bilgi eleştirisi", "Birincil kaynaktan doğrulanan kavrayış", "mixed"],
    ["Dunbar / Harari", "Sosyal Tımarlama / Dedikodu Teorisi", "Hayır (işlevsel)", "Güven denetimi ve büyük grup iş birliği", "Prososyal bilgi akışı", "no"],
    ["Gluckman / Paine", "Grup normu vs. bilgi stratejisi", "Hayır (sosyolojik)", "Grup sınırları / bireysel çıkar yönetimi", "Topluluk bütünlüğü", "no"],
    ["Türk Hukuku", "Gıyapta Hakaret (TCK 125)", "İsnadın niteliğine göre", "Kişilik hakkı ve özel hayatın korunması", "En az 3 kişiyle ihtilat, haber verme, savunma hakkı", "mixed"],
    ["Common Law", "Slander / Libel", "Genellikle hayır", "Yasal hakikat ve itibar dengesi", "Kanıtlanmış gerçeklik, kamu yararı", "no"],
  ];

  const WIZARD = {
    start: {
      q: "Bu bilgi birinci elden mi ve güvenilir biçimde doğrulandı mı?",
      hint: "Söylenti, duyum, bağlamından kopuk ekran görüntüsü veya doğrulanmamış ses/video kayıtları için 'Hayır' seçin.",
      options: [
        { label: "Evet, doğruladım", next: "bother" },
        { label: "Hayır / Emin değilim", next: "stop_rumor" },
      ],
    },
    bother: {
      q: "Hakkında konuşacağınız kişi bunu duysa rahatsız olur veya incinir miydi?",
      hint: "Klasik gıybet, lashon hara ve detraction tanımlarının temel ölçütü budur.",
      options: [
        { label: "Hayır, nötr veya olumlu", next: "ok_neutral" },
        { label: "Evet, rahatsız olurdu", next: "harm" },
      ],
    },
    harm: {
      q: "Bu bilgiyi paylaşmanın somut bir zararı önleme veya kamu yararı amacı var mı?",
      hint: "Güvenlik riski, zulüm/ihlal, ticari/evlilik istişaresi veya başkasını gerçek tehlikeden koruma gibi.",
      options: [
        { label: "Evet, somut bir fayda/koruma var", next: "direct" },
        { label: "Hayır (merak, dertleşme, eğlence)", next: "stop_gossip" },
      ],
    },
    direct: {
      q: "Bu mesele önce kişinin kendisiyle veya doğrudan yetkili bir kanalla çözülebilir mi?",
      hint: "Parrhesia (yüz yüze açık sözlülük) ve gizli nasihat ilkesi her zaman üçüncü şahsa aktarmaktan önce gelir.",
      options: [
        { label: "Evet, çözülebilir", next: "warn_direct" },
        { label: "Hayır, üçüncü taraf gerekli", next: "audience" },
      ],
    },
    audience: {
      q: "Konuşmak üzere olduğunuz kişi, bu bilgiyi duyması gereken doğru muhatap mı?",
      hint: "Sorunu çözemeyecek veya risk altında olmayan kişilere aktarmak meşru istisnayı geçersiz kılar.",
      options: [
        { label: "Evet, doğru muhatap", next: "warn_legit" },
        { label: "Hayır, başka biri", next: "stop_gossip" },
      ],
    },
    stop_rumor: {
      verdict: true, tone: "verdict-stop", tag: "DUR — Zan / Gerede / İftira Riski",
      title: "Doğrulanmamış bilgiyi aktarmayın.",
      body: "Kaynaklanmamış bir iddiayı paylaşmak Heidegger'in 'Gerede' (boş lakırdı) uyarısına, Hucurât 49:12'deki zan yasağına ve yanlış çıkması hâlinde ağır iftira/bühtan sorumluluğuna girer.",
      concept: "iftira",
    },
    ok_neutral: {
      verdict: true, tone: "verdict-ok", tag: "SERBEST — Nötr Bilgi veya Övgü",
      title: "Paylaşmak etik olarak sorunsuzdur.",
      body: "Mahremiyet sınırını ve özel veri gizliliğini (ör. TCK 136 / KVKK) ihlal etmediğiniz sürece nötr bilgi paylaşımı veya samimi övgü sağlıklı sosyal bağları destekler.",
      concept: "söz-etiği",
    },
    stop_gossip: {
      verdict: true, tone: "verdict-stop", tag: "DUR — Gıybet / Lashon Hara",
      title: "Bu konuşmayı durdurun veya yönünü değiştirin.",
      body: "Bilgi doğru olsa bile somut bir koruma amacı veya doğru muhatap yoktur. İslam (gıybet), Yahudilik (lashon hara), Katolik etiği (detraction) ve Kant bu sınırda birleşir.",
      concept: "gıybet",
    },
    warn_direct: {
      verdict: true, tone: "verdict-warn", tag: "İLGİLİYLE / YETKİLİYLE ÇÖZ",
      title: "Doğrudan muhatabına veya resmi kanala başvurun.",
      body: "Arkasından konuşmak yerine yüz yüze, abartısız ve yapıcı geri bildirim (parrhesia / gizli nasihat) ya da ciddi ihlallerde yetkili bildirim kanalını kullanın.",
      concept: "parrhesia",
    },
    warn_legit: {
      verdict: true, tone: "verdict-ok", tag: "MEŞRU BİLDİRİM — Ölçülü Aktar",
      title: "Abartısız, öfkesiz ve yalnızca gerektiği kadar aktarın.",
      body: "Nevevî'nin 6 istisnası, Yahudi geleneğindeki To'elet (yapıcı fayda) ve modern whistleblowing ilkeleri uyarınca; niyetinizi temiz tutun, yalnızca zararı önlemeye yetecek bilgiyi paylaşın.",
      concept: "kamu-yararı",
    },
  };

  const TR_MAP = { "İ": "i", "I": "ı", "Ş": "ş", "Ğ": "ğ", "Ü": "ü", "Ö": "ö", "Ç": "ç", "Â": "a", "â": "a", "Î": "i", "î": "i", "Û": "u", "û": "u" };
  const norm = (s) => String(s || "").replace(/[İIŞĞÜÖÇÂâÎîÛû]/g, (c) => TR_MAP[c] || c).toLowerCase();
  const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let data = null;
  let spotlightRecord = null;
  const state = { q: "", tag: "", category: "", concept: "", sort: "default" };
  const wizardHistory = [];
  let wizardNode = "start";

  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => { t.hidden = true; }, 2200);
  }

  function formatCitation(r) {
    return `[${r.etiket}] "${r.metin}" — ${r.yazar_veya_kaynak}, ${r.eser_veya_referans} (Âfet-i Lisân, ${r.id})`;
  }

  function copyRecord(r) {
    const text = formatCitation(r);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast("Alıntı kopyalandı."));
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("Alıntı kopyalandı.");
    }
  }

  function initTheme() {
    const saved = localStorage.getItem("afet-theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
    }
    const updateIcon = () => {
      const cur = document.documentElement.getAttribute("data-theme");
      $("themeToggle").querySelector(".theme-icon").textContent = cur === "dark" ? "☀" : "☾";
    };
    updateIcon();
    $("themeToggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("afet-theme", next);
      updateIcon();
    });
  }

  function renderSpotlight(r) {
    spotlightRecord = r;
    const b = $("spotlightBadge");
    b.textContent = r.etiket;
    b.className = `badge ${ETIKET_SINIF[r.etiket] || ""}`;
    $("spotlightText").textContent = `“${r.metin}”`;
    $("spotlightMeta").textContent = `— ${r.yazar_veya_kaynak}, ${r.eser_veya_referans} (${r.id})`;
  }

  function pickDailyRecord(records) {
    const today = new Date().toISOString().slice(0, 10);
    let h = 2166136261;
    for (let i = 0; i < today.length; i++) {
      h ^= today.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return records[Math.abs(h) % records.length];
  }

  function getFiltered() {
    const q = norm(state.q.trim());
    let list = data.kayitlar.filter((r) => {
      if (state.tag && r.etiket !== state.tag) return false;
      if (state.category && r.kategori !== state.category) return false;
      if (state.concept && !r.kavramlar.includes(state.concept)) return false;
      if (q) {
        const hay = norm(`${r.metin} ${r.yazar_veya_kaynak} ${r.eser_veya_referans} ${r.not || ""} ${r.kavramlar.join(" ")} ${r.id}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (state.sort === "author") list = [...list].sort((a, b) => a.yazar_veya_kaynak.localeCompare(b.yazar_veya_kaynak, "tr"));
    else if (state.sort === "category") list = [...list].sort((a, b) => a.kategori.localeCompare(b.kategori, "tr"));
    else if (state.sort === "tag") list = [...list].sort((a, b) => a.etiket.localeCompare(b.etiket, "tr"));
    return list;
  }

  function renderArchive() {
    const list = getFiltered();
    $("resultCount").textContent = list.length;
    const hasFilter = Boolean(state.q || state.tag || state.category || state.concept);
    $("clearFiltersBtn").hidden = !hasFilter;
    $("activeConceptBar").hidden = !state.concept;
    if (state.concept) $("activeConceptLabel").textContent = `#${state.concept}`;

    const grid = $("archiveGrid");
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">Arama kriterlerinize uyan kayıt bulunamadı. Filtreleri gevşetmeyi deneyin.</div>`;
      return;
    }

    grid.innerHTML = list.map((r) => `
      <article class="quote-card">
        <div class="quote-card-head">
          <div>
            <span class="badge ${ETIKET_SINIF[r.etiket] || ""}">${esc(r.etiket)}</span>
            <span class="quote-cat">${esc(KATEGORI_ETIKET[r.kategori] || r.kategori)}</span>
          </div>
          <span class="quote-id">${esc(r.id)}</span>
        </div>
        <p class="quote-text ${r.etiket === "BİRİNCİL" ? "is-primary" : ""}">${esc(r.metin)}</p>
        <div class="quote-source">— ${esc(r.yazar_veya_kaynak)}, <em>${esc(r.eser_veya_referans)}</em></div>
        ${r.not ? `<p class="quote-note">${esc(r.not)}</p>` : ""}
        <div class="quote-card-foot">
          <div class="chip-list">
            ${r.kavramlar.map((c) => `<button class="chip" type="button" data-concept="${esc(c)}">#${esc(c)}</button>`).join("")}
          </div>
          <button class="copy-btn" type="button" data-copy="${esc(r.id)}">Kopyala</button>
        </div>
      </article>
    `).join("");
  }

  function jumpToFilter({ tag = "", category = "", concept = "" }) {
    state.tag = tag;
    state.category = category;
    state.concept = concept;
    state.q = "";
    $("searchInput").value = "";
    $("categorySelect").value = category;
    document.querySelectorAll(".tag-filter-row .pill").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.tag === tag);
    });
    renderArchive();
    $("arsiv").scrollIntoView({ behavior: "smooth" });
  }

  function renderWizard() {
    const node = WIZARD[wizardNode];
    $("wizardStepLabel").textContent = node.verdict ? "Sonuç" : `Adım ${wizardHistory.length + 1}`;
    $("wizardTrail").innerHTML = wizardHistory.map((h) => `<span class="trail-item">${esc(h.choice)}</span>`).join("");
    $("wizardBackBtn").hidden = wizardHistory.length === 0;
    $("wizardResetBtn").hidden = wizardHistory.length === 0 && !node.verdict;

    if (node.verdict) {
      $("wizardBody").innerHTML = `
        <div class="wizard-verdict ${node.tone}">
          <div class="verdict-tag">${esc(node.tag)}</div>
          <h3 class="wizard-q">${esc(node.title)}</h3>
          <p class="wizard-hint" style="margin-bottom:1rem">${esc(node.body)}</p>
          <button class="btn btn-sm btn-ghost" type="button" data-wconcept="${esc(node.concept)}">İlgili #${esc(node.concept)} kayıtlarını gör &rarr;</button>
        </div>
      `;
    } else {
      $("wizardBody").innerHTML = `
        <h3 class="wizard-q">${esc(node.q)}</h3>
        <p class="wizard-hint">${esc(node.hint)}</p>
        <div class="wizard-options">
          ${node.options.map((o, i) => `<button class="btn ${i === 0 ? "btn-primary" : "btn-ghost"}" type="button" data-wnext="${esc(o.next)}" data-wchoice="${esc(o.label)}">${esc(o.label)}</button>`).join("")}
        </div>
      `;
    }
  }

  function renderTables(matrixFilter = "") {
    $("conceptsTbody").innerHTML = KAVRAMLAR.map(([k, o, d, a]) =>
      `<tr><td><strong>${esc(k)}</strong></td><td>${esc(o)}</td><td>${esc(d)}</td><td>${esc(a)}</td></tr>`
    ).join("");

    const rows = matrixFilter ? MATRIS.filter((m) => m[5] === matrixFilter) : MATRIS;
    $("matrixTbody").innerHTML = rows.map(([g, k, d, p, i]) =>
      `<tr><td><strong>${esc(g)}</strong></td><td>${esc(k)}</td><td>${esc(d)}</td><td>${esc(p)}</td><td>${esc(i)}</td></tr>`
    ).join("");
  }

  function renderStats() {
    const records = data.kayitlar;
    const total = records.length;
    const tags = {};
    const cats = {};
    const concepts = {};
    for (const r of records) {
      tags[r.etiket] = (tags[r.etiket] || 0) + 1;
      cats[r.kategori] = (cats[r.kategori] || 0) + 1;
      for (const c of r.kavramlar) concepts[c] = (concepts[c] || 0) + 1;
    }

    $("statTotal").textContent = total;
    $("statConcepts").textContent = Object.keys(concepts).length;
    $("statVersion").textContent = `v${data.surum}`;

    const makeBars = (obj, labelFn, attr) =>
      Object.entries(obj)
        .sort((a, b) => b[1] - a[1])
        .map(([k, v]) => `
          <button class="bar-item" type="button" ${attr}="${esc(k)}">
            <div class="bar-meta"><span>${esc(labelFn(k))}</span><span>${v} (${Math.round((v / total) * 100)}%)</span></div>
            <div class="bar-track"><div class="bar-fill" style="width:${(v / total) * 100}%"></div></div>
          </button>
        `).join("");

    $("chartTags").innerHTML = makeBars(tags, (k) => k, "data-stag");
    $("chartCategories").innerHTML = makeBars(cats, (k) => KATEGORI_ETIKET[k] || k, "data-scat");
    $("chartConcepts").innerHTML = Object.entries(concepts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 18)
      .map(([c, v]) => `<button class="chip" type="button" data-sconcept="${esc(c)}">#${esc(c)} (${v})</button>`)
      .join("");
  }

  function bindEvents() {
    $("searchInput").addEventListener("input", (e) => { state.q = e.target.value; renderArchive(); });
    $("categorySelect").addEventListener("change", (e) => { state.category = e.target.value; renderArchive(); });
    $("sortSelect").addEventListener("change", (e) => { state.sort = e.target.value; renderArchive(); });

    document.querySelectorAll(".tag-filter-row .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tag = btn.dataset.tag;
        document.querySelectorAll(".tag-filter-row .pill").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderArchive();
      });
    });

    $("clearConceptBtn").addEventListener("click", () => { state.concept = ""; renderArchive(); });
    $("clearFiltersBtn").addEventListener("click", () => {
      state.q = ""; state.tag = ""; state.category = ""; state.concept = "";
      $("searchInput").value = ""; $("categorySelect").value = "";
      document.querySelectorAll(".tag-filter-row .pill").forEach((b) => b.classList.toggle("is-active", b.dataset.tag === ""));
      renderArchive();
    });

    $("archiveGrid").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-concept]");
      if (chip) { state.concept = chip.dataset.concept; renderArchive(); return; }
      const copy = e.target.closest("[data-copy]");
      if (copy) {
        const rec = data.kayitlar.find((r) => r.id === copy.dataset.copy);
        if (rec) copyRecord(rec);
      }
    });

    $("randomQuoteBtn").addEventListener("click", () => {
      const pool = data.kayitlar.filter((r) => !spotlightRecord || r.id !== spotlightRecord.id);
      renderSpotlight(pool[Math.floor(Math.random() * pool.length)]);
    });
    $("copySpotlightBtn").addEventListener("click", () => { if (spotlightRecord) copyRecord(spotlightRecord); });

    $("wizardBody").addEventListener("click", (e) => {
      const opt = e.target.closest("[data-wnext]");
      if (opt) {
        wizardHistory.push({ node: wizardNode, choice: opt.dataset.wchoice });
        wizardNode = opt.dataset.wnext;
        renderWizard();
        return;
      }
      const wc = e.target.closest("[data-wconcept]");
      if (wc) jumpToFilter({ concept: wc.dataset.wconcept });
    });
    $("wizardBackBtn").addEventListener("click", () => {
      const prev = wizardHistory.pop();
      if (prev) { wizardNode = prev.node; renderWizard(); }
    });
    $("wizardResetBtn").addEventListener("click", () => {
      wizardHistory.length = 0; wizardNode = "start"; renderWizard();
    });

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const isConcepts = btn.dataset.tab === "concepts";
        document.querySelectorAll(".tab-btn").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });
        $("conceptsPanel").hidden = !isConcepts;
        $("matrixPanel").hidden = isConcepts;
      });
    });

    document.querySelectorAll(".matrix-filters .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".matrix-filters .pill").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderTables(btn.dataset.mfilter);
      });
    });

    $("istatistikler").addEventListener("click", (e) => {
      const t = e.target.closest("[data-stag]");
      if (t) return jumpToFilter({ tag: t.dataset.stag });
      const c = e.target.closest("[data-scat]");
      if (c) return jumpToFilter({ category: c.dataset.scat });
      const kv = e.target.closest("[data-sconcept]");
      if (kv) return jumpToFilter({ concept: kv.dataset.sconcept });
    });
  }

  async function loadData() {
    if (location.protocol !== "file:") {
      try {
        const res = await fetch("veri/alintilar.json", { cache: "no-cache" });
        if (res.ok) return await res.json();
      } catch (_) { /* fallback below */ }
    }
    if (window.AFET_I_LISAN_DATA) return window.AFET_I_LISAN_DATA;
    throw new Error("Veri seti yüklenemedi.");
  }

  async function boot() {
    initTheme();
    try {
      data = await loadData();
    } catch (err) {
      $("archiveGrid").innerHTML = `<div class="empty-state">${esc(err.message)}</div>`;
      return;
    }
    renderStats();
    renderSpotlight(pickDailyRecord(data.kayitlar));
    renderArchive();
    renderWizard();
    renderTables();
    bindEvents();
    if (location.hostname.endsWith("github.io")) {
      document.querySelectorAll('a[href$=".md"]').forEach((a) => {
        const href = a.getAttribute("href");
        if (href && !href.startsWith("http")) {
          a.setAttribute("href", `https://github.com/bahattinyunus/afet-i-lisan/blob/main/${href}`);
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
