-- ============================================================================
-- Migration: 0004_detail_pages_polish.sql
-- Update FAQ answer for vendor prequalification package to reference the
-- 10-page 2026 Company Profile PDF, SK AHU, and Profil & Visi Misi navigation.
-- ============================================================================

UPDATE bsm_profile.faqs
SET answer = 'Buku Company Profile Edisi 2026 (10 halaman lengkap sesuai struktur 10 Bab Daftar Isi) dapat langsung diunduh dalam format PDF melalui Beranda maupun halaman Profil & Visi Misi. Untuk salinan dokumen prakualifikasi lengkap (Akta, SK AHU, NIB & lampiran 21 KBLI, NPWP/SPPKP, sertifikat ISO, SIUJPTL, dan e-CHSEMS), silakan hubungi tim admin tender kami.'
WHERE id = 'faq-06';
