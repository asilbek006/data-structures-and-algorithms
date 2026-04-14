/**
 * ============================================================
 * CONTENT.JS — Barcha matnlar shu yerda (O'zbek tili)
 * Tarjima qilish yoki tahrirlash uchun faqat shu faylni o'zgartiring.
 * ============================================================
 */

const CONTENT = {

  /* ── App title ── */
  appTitle: "Algoritmlar",

  /* ── Nav section labels ── */
  nav: {
    intro:     "Kirish",
    searching: "Qidirish",
    whySort:   "Nima uchun saralash?",
    sorting:   "Saralash",
  },

  /* ── Slides ── */
  slides: [

    /* ────────────────────────────────
       0. KIRISH
    ──────────────────────────────── */
    {
      id: "intro",
      tag: "Kirish",
      navLabel: "Algoritmlar nima?",
      type: "intro",
      title: "Algoritmlar",
      titleAccent: "— asos",
      subtitle: "Qidirish va saralash algoritmlarini o'rganamiz: ular qanday ishlaydi, nima uchun muhim, va ularni Python'da qanday yozish kerak.",
      chips: ["Chiziqli qidiruv", "Ikkilik qidiruv", "Pufakcha", "Tanlash", "Kiritish", "Birlashtirish", "Tezkor"],
      points: [
        { icon: "→", text: "Algoritm — bu muammoni bosqichma-bosqich hal qilish yo'riqnomasi." },
        { icon: "⚡", text: "To'g'ri algoritm dasturni yuz baravar tezlashtirishi mumkin." },
        { icon: "🎯", text: "Qidiruv va saralash — dasturlashning eng asosiy operatsiyalari." },
      ],
    },

    /* ────────────────────────────────
       1. CHIZIQLI QIDIRUV
    ──────────────────────────────── */
    {
      id: "linear-search",
      tag: "Qidirish #1",
      navLabel: "Chiziqli qidiruv",
      type: "search",
      searchType: "linear",
      title: "Chiziqli qidiruv",
      subtitle: "Har bir elementni birma-bir tekshiramiz — boshidan oxirigacha.",
      explanation: [
        { icon: "1", text: "Massivning birinchi elementidan boshlanadi." },
        { icon: "2", text: "Joriy element maqsad bilan taqqoslanadi." },
        { icon: "3", text: "Mos kelsa — topildi! Aks holda keyingiga o'tiladi." },
        { icon: "4", text: "Oxirgi elementgacha yetib kelsa va topilmasa — mavjud emas." },
      ],
      complexity: { best: "O(1)", avg: "O(n)", worst: "O(n)" },
      complexityNote: "Eng yomon holat: element oxirida yoki umuman yo'q.",
      code: `<span class="kw">def</span> <span class="fn">chiziqli_qidiruv</span>(arr, maqsad):
    <span class="kw">for</span> i <span class="kw">in</span> <span class="fn">range</span>(<span class="fn">len</span>(arr)):
        <span class="kw">if</span> arr[i] <span class="op">==</span> maqsad:
            <span class="kw">return</span> i      <span class="cm"># indeksni qaytaradi</span>
    <span class="kw">return</span> <span class="op">-</span><span class="num">1</span>           <span class="cm"># topilmadi</span>

<span class="cm"># Misol:</span>
arr <span class="op">=</span> [<span class="num">3</span>, <span class="num">7</span>, <span class="num">12</span>, <span class="num">25</span>, <span class="num">41</span>, <span class="num">58</span>]
natija <span class="op">=</span> <span class="fn">chiziqli_qidiruv</span>(arr, <span class="num">25</span>)
<span class="fn">print</span>(<span class="str">f"Topildi: indeks {natija}"</span>)  <span class="cm"># 3</span>`,
      status: {
        ready:   "«Keyingi qadam» tugmasini bosing yoki «Auto» tanlang.",
        found:   (v, i, n) => `✓ ${v} topildi! Indeks: ${i}. ${n} ta element tekshirildi.`,
        notFound:(v, n)    => `✗ ${v} massivda yo'q. ${n} ta element tekshirildi.`,
        checking:(v, i)    => `Tekshirilmoqda: indeks ${i} → qiymat ${v}`,
      },
    },

    /* ────────────────────────────────
       2. IKKILIK QIDIRUV
    ──────────────────────────────── */
    {
      id: "binary-search",
      tag: "Qidirish #2",
      navLabel: "Ikkilik qidiruv",
      type: "search",
      searchType: "binary",
      title: "Ikkilik qidiruv",
      subtitle: "Saralangan massivda har qadam yarmi kesib tashlanadi. O(log n) — juda tez!",
      explanation: [
        { icon: "!", text: "Muhim: massiv avvaldan saralangan bo'lishi shart!" },
        { icon: "1", text: "O'rta element (mid) topiladi." },
        { icon: "2", text: "Maqsad mid dan katta bo'lsa — chap yarmi o'chiriladi." },
        { icon: "3", text: "Maqsad mid dan kichik bo'lsa — o'ng yarmi o'chiriladi." },
        { icon: "4", text: "Topilguncha yoki qidiruv maydoni tugaguncha davom etiladi." },
      ],
      complexity: { best: "O(1)", avg: "O(log n)", worst: "O(log n)" },
      complexityNote: "1 000 000 elementli massivda maksimal 20 qadam!",
      code: `<span class="kw">def</span> <span class="fn">ikkilik_qidiruv</span>(arr, maqsad):
    chap, ong <span class="op">=</span> <span class="num">0</span>, <span class="fn">len</span>(arr) <span class="op">-</span> <span class="num">1</span>

    <span class="kw">while</span> chap <span class="op">&lt;=</span> ong:
        o_rta <span class="op">=</span> (chap <span class="op">+</span> ong) <span class="op">//</span> <span class="num">2</span>

        <span class="kw">if</span> arr[o_rta] <span class="op">==</span> maqsad:
            <span class="kw">return</span> o_rta
        <span class="kw">elif</span> arr[o_rta] <span class="op">&lt;</span> maqsad:
            chap <span class="op">=</span> o_rta <span class="op">+</span> <span class="num">1</span>  <span class="cm"># o'ng yarmi</span>
        <span class="kw">else</span>:
            ong <span class="op">=</span> o_rta <span class="op">-</span> <span class="num">1</span>   <span class="cm"># chap yarmi</span>

    <span class="kw">return</span> <span class="op">-</span><span class="num">1</span>  <span class="cm"># topilmadi</span>`,
      status: {
        ready:   "Qidirish uchun son kiriting yoki «Keyingi qadam» bosing.",
        found:   (v, i, n) => `✓ ${v} topildi! Indeks: ${i}. Jami ${n} qadam.`,
        notFound:(v, n)    => `✗ ${v} massivda yo'q. ${n} qadam bilan isbotlandi.`,
        checking:(lo, hi, mid, mval, target) =>
          `lo=${lo}  hi=${hi}  mid=${mid} → qiymat ${mval} (maqsad: ${target})`,
      },
    },

    /* ────────────────────────────────
       3. NIMA UCHUN SARALASH?
    ──────────────────────────────── */
    {
      id: "why-sort",
      tag: "Saralash haqida",
      navLabel: "Nima uchun saralash?",
      type: "why-sort",
      title: "Nima uchun saralash kerak?",
      subtitle: "Saralash — ko'plab algoritmlarning asosi. U ma'lumotni ancha qulay qiladi.",
      reasons: [
        { icon: "⚡", title: "Tez qidiruv", text: "Saralangan massivda ikkilik qidiruv ishlaydi — bu O(n) o'rniga O(log n)." },
        { icon: "👁", title: "Ko'rinish",   text: "Saralangan ma'lumot odam uchun ham, dastur uchun ham ancha tushunarliroq." },
        { icon: "🔗", title: "Birlashtirish", text: "Ikki saralangan ro'yxatni birlashtirish juda oson — har birini boshlashidan taqqoslash kifoya." },
        { icon: "📊", title: "Hisobot",    text: "TOP-10, minimal, maksimal qiymatlar — saralangan ma'lumotda bir nazar bilan ko'rinadi." },
      ],
      analogy: {
        icon: "📚",
        title: "Kitobxona misoli",
        text: "Tasavvur qiling: kutubxonada kitoblar tartibsiz yig'ilgan. Siz bitta kitob izlayapsiz. Har bir kitobni ko'rib chiqishingizga to'g'ri keladi — bu O(n). Endi kitoblar alifbo tartibida saralangan bo'lsa — siz to'g'ridan-to'g'ri kerakli shkafga borasiz. Bu O(log n).",
      },
      comparison: {
        unsorted: { label: "Saralanmagan", time: "O(n)", note: "Faqat chiziqli qidiruv" },
        sorted:   { label: "Saralangan",   time: "O(log n)", note: "Ikkilik qidiruv ishlaydi" },
      },
    },

    /* ────────────────────────────────
       4. PUFAKCHA SARALASH
    ──────────────────────────────── */
    {
      id: "bubble-sort",
      tag: "Saralash #1",
      navLabel: "Pufakcha saralash",
      type: "sort",
      sortType: "bubble",
      title: "Pufakcha saralash",
      subtitle: "Qo'shni elementlar taqqoslanadi va tartibsiz bo'lsa almashtiriladi. Eng katta qiymat «pufakdek» o'ngga suzib chiqadi.",
      explanation: [
        { icon: "1", text: "Massivning boshidan boshlanadi." },
        { icon: "2", text: "arr[j] > arr[j+1] bo'lsa — ular almashtiriladi." },
        { icon: "3", text: "Har bir o'tishdan keyin eng katta element o'z o'rniga tushadi." },
        { icon: "4", text: "n-1 marta takrorlangandan so'ng massiv saralangan." },
      ],
      complexity: { best: "O(n)", avg: "O(n²)", worst: "O(n²)" },
      complexityNote: "Kichik massivlar uchun yaxshi, katta uchun sekin.",
      code: `<span class="kw">def</span> <span class="fn">pufakcha_saralash</span>(arr):
    n <span class="op">=</span> <span class="fn">len</span>(arr)
    <span class="kw">for</span> i <span class="kw">in</span> <span class="fn">range</span>(n):
        <span class="kw">for</span> j <span class="kw">in</span> <span class="fn">range</span>(<span class="num">0</span>, n <span class="op">-</span> i <span class="op">-</span> <span class="num">1</span>):
            <span class="kw">if</span> arr[j] <span class="op">&gt;</span> arr[j <span class="op">+</span> <span class="num">1</span>]:
                <span class="cm"># almashtirish (swap)</span>
                arr[j], arr[j<span class="op">+</span><span class="num">1</span>] <span class="op">=</span> arr[j<span class="op">+</span><span class="num">1</span>], arr[j]
    <span class="kw">return</span> arr`,
    },

    /* ────────────────────────────────
       5. TANLASH SARALASH
    ──────────────────────────────── */
    {
      id: "selection-sort",
      tag: "Saralash #2",
      navLabel: "Tanlash saralash",
      type: "sort",
      sortType: "selection",
      title: "Tanlash saralash",
      subtitle: "Har o'tishda saralanmagan qismdagi eng kichik elementni topib, uni boshiga qo'yamiz.",
      explanation: [
        { icon: "1", text: "Saralanmagan qismdan eng kichik element topiladi." },
        { icon: "2", text: "U saralanmagan qismning birinchi elementi bilan almashtiriladi." },
        { icon: "3", text: "Saralangan chegara bir o'ngga siljiydi." },
        { icon: "4", text: "n-1 marta takrorlanganda massiv to'liq saralangan." },
      ],
      complexity: { best: "O(n²)", avg: "O(n²)", worst: "O(n²)" },
      complexityNote: "Har doim O(n²) — lekin almashtirish soni minimal.",
      code: `<span class="kw">def</span> <span class="fn">tanlash_saralash</span>(arr):
    n <span class="op">=</span> <span class="fn">len</span>(arr)
    <span class="kw">for</span> i <span class="kw">in</span> <span class="fn">range</span>(n):
        min_idx <span class="op">=</span> i
        <span class="kw">for</span> j <span class="kw">in</span> <span class="fn">range</span>(i <span class="op">+</span> <span class="num">1</span>, n):
            <span class="kw">if</span> arr[j] <span class="op">&lt;</span> arr[min_idx]:
                min_idx <span class="op">=</span> j  <span class="cm"># yangi minimum</span>
        <span class="cm"># minimalni boshiga qo'y</span>
        arr[i], arr[min_idx] <span class="op">=</span> arr[min_idx], arr[i]
    <span class="kw">return</span> arr`,
    },

    /* ────────────────────────────────
       6. KIRITISH SARALASH
    ──────────────────────────────── */
    {
      id: "insertion-sort",
      tag: "Saralash #3",
      navLabel: "Kiritish saralash",
      type: "sort",
      sortType: "insertion",
      title: "Kiritish saralash",
      subtitle: "Har bir yangi element allaqachon saralangan qismga to'g'ri joyiga kiritiladi — xuddi qo'ldagi karta o'yinidek.",
      explanation: [
        { icon: "1", text: "i=1 dan boshlanadi. arr[0] allaqachon 'saralangan'." },
        { icon: "2", text: "Joriy element (kalit) oldingi bilan taqqoslanadi." },
        { icon: "3", text: "Kalit kichik bo'lsa — oldingi element o'ngga siljiydi." },
        { icon: "4", text: "Kalit to'g'ri joyiga kiritiladi." },
      ],
      complexity: { best: "O(n)", avg: "O(n²)", worst: "O(n²)" },
      complexityNote: "Deyarli saralangan massivlarda juda tez ishlaydi.",
      code: `<span class="kw">def</span> <span class="fn">kiritish_saralash</span>(arr):
    <span class="kw">for</span> i <span class="kw">in</span> <span class="fn">range</span>(<span class="num">1</span>, <span class="fn">len</span>(arr)):
        kalit <span class="op">=</span> arr[i]
        j <span class="op">=</span> i <span class="op">-</span> <span class="num">1</span>
        <span class="kw">while</span> j <span class="op">&gt;=</span> <span class="num">0</span> <span class="kw">and</span> arr[j] <span class="op">&gt;</span> kalit:
            arr[j <span class="op">+</span> <span class="num">1</span>] <span class="op">=</span> arr[j]  <span class="cm"># o'ngga siljit</span>
            j <span class="op">-=</span> <span class="num">1</span>
        arr[j <span class="op">+</span> <span class="num">1</span>] <span class="op">=</span> kalit      <span class="cm"># kiritish</span>
    <span class="kw">return</span> arr`,
    },

    /* ────────────────────────────────
       7. BIRLASHTIRISH SARALASH
    ──────────────────────────────── */
    {
      id: "merge-sort",
      tag: "Saralash #4",
      navLabel: "Birlashtirish saralash",
      type: "sort",
      sortType: "merge",
      title: "Birlashtirish saralash",
      subtitle: "\"Bo'l va zabt et\" strategiyasi: massiv yarmiga bo'linadi, har biri saralanadi, keyin birlashtiriladi.",
      explanation: [
        { icon: "1", text: "Massiv ikkiga bo'linadi (rekursiv)." },
        { icon: "2", text: "Har bir yarmi alohida saralanadi." },
        { icon: "3", text: "Ikkita saralangan massiv birlashtiriladi." },
        { icon: "↻", text: "Birlashtirish: har ikkisining boshidan kichigini olamiz." },
      ],
      complexity: { best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)" },
      complexityNote: "Har doim O(n log n) — eng ishonchli algoritmlardan biri.",
      code: `<span class="kw">def</span> <span class="fn">birlashtirish_saralash</span>(arr):
    <span class="kw">if</span> <span class="fn">len</span>(arr) <span class="op">&lt;=</span> <span class="num">1</span>:
        <span class="kw">return</span> arr
    o_rta <span class="op">=</span> <span class="fn">len</span>(arr) <span class="op">//</span> <span class="num">2</span>
    chap  <span class="op">=</span> <span class="fn">birlashtirish_saralash</span>(arr[:o_rta])
    ong   <span class="op">=</span> <span class="fn">birlashtirish_saralash</span>(arr[o_rta:])
    <span class="kw">return</span> <span class="fn">birlashtir</span>(chap, ong)

<span class="kw">def</span> <span class="fn">birlashtir</span>(chap, ong):
    natija <span class="op">=</span> []
    i <span class="op">=</span> j <span class="op">=</span> <span class="num">0</span>
    <span class="kw">while</span> i <span class="op">&lt;</span> <span class="fn">len</span>(chap) <span class="kw">and</span> j <span class="op">&lt;</span> <span class="fn">len</span>(ong):
        <span class="kw">if</span> chap[i] <span class="op">&lt;=</span> ong[j]:
            natija.<span class="fn">append</span>(chap[i]); i <span class="op">+=</span> <span class="num">1</span>
        <span class="kw">else</span>:
            natija.<span class="fn">append</span>(ong[j]);  j <span class="op">+=</span> <span class="num">1</span>
    <span class="kw">return</span> natija <span class="op">+</span> chap[i:] <span class="op">+</span> ong[j:]`,
    },

    /* ────────────────────────────────
       8. TEZKOR SARALASH
    ──────────────────────────────── */
    {
      id: "quick-sort",
      tag: "Saralash #5",
      navLabel: "Tezkor saralash",
      type: "sort",
      sortType: "quick",
      title: "Tezkor saralash",
      subtitle: "Tayanch (pivot) element tanlanadi. Undan kichiklar chapga, kattalar o'ngga joylashadi. Rekursiv davom etadi.",
      explanation: [
        { icon: "1", text: "Tayanch (pivot) element tanlanadi (odatda oxirgisi)." },
        { icon: "2", text: "Pivotdan kichik elementlar chapga, kattalar o'ngga suriladi." },
        { icon: "3", text: "Pivot o'z to'g'ri joyiga qo'yiladi." },
        { icon: "4", text: "Chap va o'ng qismlar uchun rekursiv takrorlanadi." },
      ],
      complexity: { best: "O(n log n)", avg: "O(n log n)", worst: "O(n²)" },
      complexityNote: "Amalda eng tezkor algoritmlardan biri. Python Timsort ham undan foydalanadi.",
      code: `<span class="kw">def</span> <span class="fn">tezkor_saralash</span>(arr):
    <span class="kw">if</span> <span class="fn">len</span>(arr) <span class="op">&lt;=</span> <span class="num">1</span>:
        <span class="kw">return</span> arr

    tayanch <span class="op">=</span> arr[<span class="op">-</span><span class="num">1</span>]           <span class="cm"># pivot</span>
    chap  <span class="op">=</span> [x <span class="kw">for</span> x <span class="kw">in</span> arr[:<span class="op">-</span><span class="num">1</span>]
              <span class="kw">if</span> x <span class="op">&lt;=</span> tayanch]
    ong   <span class="op">=</span> [x <span class="kw">for</span> x <span class="kw">in</span> arr[:<span class="op">-</span><span class="num">1</span>]
              <span class="kw">if</span> x <span class="op">&gt;</span> tayanch]

    <span class="kw">return</span> (<span class="fn">tezkor_saralash</span>(chap)
            <span class="op">+</span> [tayanch]
            <span class="op">+</span> <span class="fn">tezkor_saralash</span>(ong))`,
    },

  ], /* end slides */

  /* ── Legend labels ── */
  legend: {
    compare:  "Taqqoslanmoqda",
    swap:     "Almashtirilmoqda",
    sorted:   "Saralandi",
    pivot:    "Tayanch (pivot)",
    selected: "Tanlangan",
    min:      "Minimum",
    insert:   "Kiritilmoqda",
    lo:       "lo (chap)",
    hi:       "hi (o'ng)",
    mid:      "mid (o'rta)",
    found:    "Topildi",
    discard:  "O'chirildi",
  },

  /* ── Button labels ── */
  buttons: {
    next:     "Keyingi qadam",
    auto:     "Auto ijro",
    pause:    "To'xtat",
    reset:    "Qayta boshlash",
    apply:    "Qo'llash",
    speed:    "Tezlik:",
    search:   "Qidirish",
    array:    "Massiv:",
    target:   "Maqsad son:",
  },

  /* ── Nav buttons ── */
  navPrev: "← Oldingi",
  navNext: "Keyingi →",

};
