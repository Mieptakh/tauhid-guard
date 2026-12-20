# TauhidGuard v2

Platform edukasi berbasis web untuk literasi tauhid digital dengan pendekatan rasional, moderat, dan selaras dengan nilai Islam Berkemajuan.

## Cakupan Proyek (Scope)

### Fitur dalam Cakupan
- **Navigasi Single-Page (SPA):** Perpindahan antar halaman (`Beranda`, `Modul`, `Simulasi`, `Kuis`) menggunakan *hash routing* tanpa muat ulang halaman.
- **Modul Tauhid:** Daftar materi literasi (Tauhid Murni vs Syirik Modern, Kapitalisme Religius, dan Sekularisme Digital) dengan panel detail *in-page* dan penyimpanan status selesai menggunakan `localStorage`.
- **Simulasi Filter Konten Digital:** Studi kasus analisis konten digital (bertentangan, kapitalisme religius, dan selaras) yang ditampilkan melalui panel detail *in-page*.
- **Kuis Ketahanan Akidah:** Evaluasi pemahaman berbasis pilihan ganda dengan umpan balik langsung, pembahasan di dalam halaman, serta perhitungan skor akhir.
- **Sistem Desain (DESIGN.md):** Implementasi tema visual *Manuscript Modern* berbasis token eksplisit (warna, tipografi, *spacing*, *border* 1px tanpa *shadow* berlebihan, dan tanpa popup `alert()`).

### Di Luar Cakupan (Out of Scope)
- Integrasi *backend*, *database*, atau autentikasi pengguna (seluruh data bersifat statis di sisi klien).
- Fitur CMS atau panel admin untuk menambah/mengubah modul, simulasi, dan soal kuis.
- Penggunaan *framework* JavaScript/CSS eksternal (dibangun murni dengan HTML, CSS, dan JavaScript *native*).
- Fitur *dark mode* atau animasi dekoratif kompleks.