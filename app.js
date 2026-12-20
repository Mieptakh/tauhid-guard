// ===== DATA =====
const MODUL = [
  {
    id: "m1",
    judul: "Tauhid Murni vs Syirik Modern",
    ringkas: "Mengapa 'manifesting' dan ramalan algoritma bertentangan dengan tauhid.",
    isi: "Tauhid murni menempatkan Allah sebagai satu-satunya penentu. Algoritma media sosial sering dijadikan 'penentu nasib' — ini bentuk syirik modern yang halus. K.H. Ahmad Dahlan mengajarkan purifikasi tauhid secara edukatif, bukan menuduh.",
    rujukan: "Islam Berkemajuan · Purifikasi Tauhid",
  },
  {
    id: "m2",
    judul: "Mengenali Kapitalisme Religius",
    ringkas: "Cara mendeteksi komodifikasi agama di konten digital.",
    isi: "Kapitalisme religius terjadi ketika agama dijadikan alat komersial: iklan 'produk spiritual', paywall doa, manipulasi algoritma demi donasi. Islam Berkemajuan menekankan amal shaleh fungsional, bukan komersialisasi ritual.",
    rujukan: "Islam Berkemajuan · Amal Shaleh Fungsional",
  },
  {
    id: "m3",
    judul: "Sekularisme Digital & Generasi Muda",
    ringkas: "Mengapa agnostisisme digital menyebar dan bagaimana meresponsnya.",
    isi: "Sekularisme digital muncul saat nilai agama dipisahkan dari kehidupan online. Respons moderat: dialog rasional, bukan penghakiman. Muhammadiyah menawarkan Islam berkemajuan yang relevan dengan sains dan teknologi.",
    rujukan: "Islam Berkemajuan · Dialog Rasional",
  },
];

const SIMULASI = [
  {
    id: "s1",
    judul: "Konten 'Manifesting' TikTok",
    status: "warn",
    statusLabel: "Bertentangan",
    analisis: "Mengklaim alam semesta sebagai penentu — bertentangan dengan tauhid. Allah satu-satunya penentu. Konten ini menormalisasi ketergantungan pada kekuatan abstrak selain Allah.",
  },
  {
    id: "s2",
    judul: "Iklan 'Air Doa' Berbayar",
    status: "warn",
    statusLabel: "Kapitalisme Religius",
    analisis: "Ritual dikomersialkan. Amal shaleh tidak seharusnya berbayar. Ini contoh kapitalisme religius yang memanfaatkan kebutuhan spiritual untuk keuntungan materi.",
  },
  {
    id: "s3",
    judul: "Kajian 'Islam Sains' Kredibel",
    status: "ok",
    statusLabel: "Selaras",
    analisis: "Selaras Islam Berkemajuan: integrasi ilmu dan iman, verifikasi sumber. Pendekatan ini mengajak dialog rasional tanpa mengorbankan akidah.",
  },
];

const KUIS = [
  {
    soal: "Apa inti tauhid murni?",
    opsi: ["Mengandalkan algoritma untuk nasib", "Allah satu-satunya penentu", "Mengikuti tren spiritual", "Menyimpan jimat digital"],
    benar: 1,
    pembahasan: "Tauhid murni menempatkan Allah sebagai satu-satunya penentu segala sesuatu.",
  },
  {
    soal: "Ciri kapitalisme religius adalah...",
    opsi: ["Donasi sukarela", "Ritual dikomersialkan", "Kajian gratis", "Sedekah rutin"],
    benar: 1,
    pembahasan: "Kapitalisme religius terjadi saat ritual dan simbol agama dijadikan komoditas komersial.",
  },
  {
    soal: "Pendekatan Muhammadiyah terhadap isu digital?",
    opsi: ["Menuduh radikal", "Dialog rasional & moderat", "Menutup akses internet", "Mengabaikan"],
    benar: 1,
    pembahasan: "Muhammadiyah menekankan dialog rasional dan moderat, bukan penghakiman.",
  },
];

// ===== STATE =====
let progres = JSON.parse(localStorage.getItem("tauhidProgres") || "{}");
let indeksKuis = 0;
let skor = 0;
let modulTerbuka = null;
let simulasiTerbuka = null;

// ===== ROUTING HASH =====
function tampilkanHalaman() {
  const hash = location.hash.replace("#", "") || "beranda";
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  const target = document.getElementById(hash);
  if (target) target.classList.add("active");

  document.querySelectorAll(".topbar nav a").forEach(a => {
    const aktif = a.getAttribute("href") === "#" + hash;
    if (aktif) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

// ===== MODUL: render grid + panel detail =====
function renderModul() {
  const list = document.getElementById("modul-list");
  list.innerHTML = "";
  MODUL.forEach(m => {
    const sudah = progres[m.id];
    const card = document.createElement("button");
    card.className = "card";
    card.type = "button";
    card.innerHTML = `
      <h3>${m.judul}</h3>
      <p>${m.ringkas}</p>
      ${sudah ? '<span class="status">Selesai</span>' : ''}
    `;
    card.addEventListener("click", () => bukaModul(m.id));
    list.appendChild(card);
  });
}

function bukaModul(id) {
  const m = MODUL.find(x => x.id === id);
  if (!m) return;
  modulTerbuka = id;
  progres[id] = true;
  localStorage.setItem("tauhidProgres", JSON.stringify(progres));
  renderModul();

  const panel = document.getElementById("modul-detail");
  panel.hidden = false;
  panel.innerHTML = `
    <div class="detail-head">
      <h3>${m.judul}</h3>
      <button class="btn-ghost" type="button" id="tutup-modul">Tutup</button>
    </div>
    <p>${m.isi}</p>
    <p style="margin-top:16px;font-size:.8125rem;color:var(--color-secondary);">
      Rujukan: ${m.rujukan}
    </p>
  `;
  document.getElementById("tutup-modul").addEventListener("click", () => {
    panel.hidden = true;
    modulTerbuka = null;
  });
}

// ===== SIMULASI: render grid + panel detail =====
function renderSimulasi() {
  const list = document.getElementById("simulasi-list");
  list.innerHTML = "";
  SIMULASI.forEach(s => {
    const card = document.createElement("button");
    card.className = "card";
    card.type = "button";
    card.innerHTML = `
      <h3>${s.judul}</h3>
      <p>Klik untuk analisis</p>
      <span class="tag tag--${s.status}">${s.statusLabel}</span>
    `;
    card.addEventListener("click", () => bukaSimulasi(s.id));
    list.appendChild(card);
  });
}

function bukaSimulasi(id) {
  const s = SIMULASI.find(x => x.id === id);
  if (!s) return;
  simulasiTerbuka = id;

  const panel = document.getElementById("simulasi-detail");
  panel.hidden = false;
  panel.innerHTML = `
    <div class="detail-head">
      <h3>${s.judul}</h3>
      <button class="btn-ghost" type="button" id="tutup-simulasi">Tutup</button>
    </div>
    <p><span class="tag tag--${s.status}">${s.statusLabel}</span></p>
    <p style="margin-top:12px;">${s.analisis}</p>
  `;
  document.getElementById("tutup-simulasi").addEventListener("click", () => {
    panel.hidden = true;
    simulasiTerbuka = null;
  });
}

// ===== KUIS: render in-page, tanpa popup =====
function renderKuis() {
  const box = document.getElementById("kuis-box");

  if (indeksKuis >= KUIS.length) {
    box.innerHTML = `
      <div class="kuis-hasil">
        <p class="label-caps">Hasil</p>
        <strong>Skor ${skor} dari ${KUIS.length}</strong>
        <p style="margin-top:8px;color:var(--color-secondary);">
          ${skor === KUIS.length
            ? "Ketahanan akidah Anda baik. Lanjutkan literasi."
            : "Pelajari kembali modul untuk memperdalam pemahaman."}
        </p>
        <button class="btn-primary" type="button" id="ulang-kuis" style="margin-top:16px;">Ulangi Kuis</button>
      </div>
    `;
    document.getElementById("ulang-kuis").addEventListener("click", resetKuis);
    return;
  }

  const q = KUIS[indeksKuis];
  box.innerHTML = `
    <p class="kuis-meta">Soal ${indeksKuis + 1} dari ${KUIS.length}</p>
    <h3>${q.soal}</h3>
    <div id="opsi-box"></div>
    <div id="pembahasan" hidden></div>
  `;

  const opsiBox = document.getElementById("opsi-box");
  q.opsi.forEach((o, i) => {
    const btn = document.createElement("button");
    btn.className = "opsi";
    btn.type = "button";
    btn.textContent = o;
    btn.addEventListener("click", () => jawab(i, btn));
    opsiBox.appendChild(btn);
  });
}

function jawab(i, btn) {
  const q = KUIS[indeksKuis];
  const semua = document.querySelectorAll(".opsi");
  semua.forEach(b => b.disabled = true);

  if (i === q.benar) {
    btn.classList.add("benar");
    skor++;
  } else {
    btn.classList.add("salah");
    semua[q.benar].classList.add("benar");
  }

  const pembahasan = document.getElementById("pembahasan");
  pembahasan.hidden = false;
  pembahasan.innerHTML = `
    <p style="margin-top:16px;font-size:.875rem;color:var(--color-secondary);">
      ${q.pembahasan}
    </p>
    <button class="btn-primary" type="button" id="lanjut-kuis" style="margin-top:16px;">
      ${indeksKuis + 1 < KUIS.length ? "Soal Berikutnya" : "Lihat Hasil"}
    </button>
  `;
  document.getElementById("lanjut-kuis").addEventListener("click", () => {
    indeksKuis++;
    renderKuis();
  });
}

function resetKuis() {
  indeksKuis = 0;
  skor = 0;
  renderKuis();
}

// ===== INISIALISASI =====
document.addEventListener("DOMContentLoaded", () => {
  renderModul();
  renderSimulasi();
  renderKuis();
  tampilkanHalaman();
});

window.addEventListener("hashchange", tampilkanHalaman);