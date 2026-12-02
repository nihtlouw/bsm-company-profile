-- ============================================================================
-- Migration: 0003_complete_daftar_isi.sql
-- Add Slide 27 RIG Transmission cluster & gallery item (Chapter 10 Daftar Isi)
-- and synchronize enriched company_info metadata.
-- ============================================================================

UPDATE bsm_profile.company_info SET content = '{"name":"PT Berjaya Sukses Makmur","shortName":"BSM","tagline":"General Contractor & Supplier","subTagline":"Mekanikal • Elektrikal • Kontraktor • General Supplier • Sipil & Trading","foundedYear":2014,"foundedDate":"15 September 2014","focus":"Elektrikal, Mekanikal, Sipil & General Supplier","summary":"PT Berjaya Sukses Makmur berdiri sejak tahun 2014 di Palembang sebagai perusahaan General Contractor & Supplier yang melayani kebutuhan konstruksi teknik, instalasi kelistrikan tegangan rendah hingga menengah, mekanikal-perpipaan, fabrikasi logam, serta pengadaan suku cadang bagi sektor migas, industri manufaktur, fasilitas kesehatan, swasta, dan instansi pemerintah.","operationalApproach":"Mengutamakan perencanaan, pelaksanaan, dan pengendalian proyek secara efektif serta efisien dengan kepatuhan ketat terhadap Keselamatan dan Kesehatan Kerja (K3), mutu teknis, serta ketepatan jadwal kerja.","strategicPartner":"Bekerja sama dengan PT Triguna Mandala (Jakarta) sebagai mitra pemasaran lokal wilayah Sumatera Selatan hingga Jambi untuk mempercepat dukungan suplai teknis."}'::jsonb, updated_at = now() WHERE key = 'identity';
UPDATE bsm_profile.company_info SET content = '{"deedEstablishment":"Akta Pendirian No. 33 — Tanggal 15 September 2014 (Notaris Juhaedi, SH.)","deedAmendment":"Akta Perubahan No. 24.- — Tanggal 09 Oktober 2020 (Notaris Bambang Ariawan, SH.)","nib":"0220104260475","taxStatus":"PKP & NPWP Perusahaan Terdaftar (verifikasi dokumen asli untuk prakualifikasi vendor)","kbliCodes":["46900","33122","33131","33141","46599","46693","46100","33121","33149","43120","43292","43901","42204","43299","41019","42101","42915","42916","43223","46620","35113"],"certificates":[{"code":"e-CHSEMS","name":"Sertifikat e-CHSEMS PT Pertamina EP","meta":"No. 9179/PEP/2026 • Berlaku s.d. 22 Des 2027","detail":"Penilaian 6 Maret 2026 — Lulus Kategori Risiko Sedang dan Tinggi untuk mitra kerja hulu migas."},{"code":"ISO 9001","name":"ISO 9001:2015 — Sistem Manajemen Mutu","meta":"KIS Registered • Manajemen Mutu","detail":"Standar pengelolaan mutu pekerjaan konstruksi, instalasi elektrikal-mekanikal, dan pengadaan."},{"code":"ISO 14001","name":"ISO 14001:2015 — Sistem Manajemen Lingkungan","meta":"KIS Registered • Manajemen Lingkungan","detail":"Komitmen pengendalian dampak lingkungan kerja pada proyek lapangan dan workshop."},{"code":"ISO 45001","name":"ISO 45001:2018 — Sistem Manajemen K3","meta":"KIS Registered • Keselamatan & Kesehatan Kerja","detail":"Standar keselamatan dan kesehatan kerja personel pada pekerjaan berisiko menengah hingga tinggi."},{"code":"SIUJPTL / IUJPTL","name":"Perizinan Jasa Penunjang Tenaga Listrik","meta":"Dokumen Perizinan & Rekomendasi Teknis ESDM","detail":"Izin usaha dan rekomendasi teknis resmi untuk pelaksanaan pekerjaan instalasi serta jasa penunjang tenaga listrik."},{"code":"SKTTK APEI","name":"4 Sertifikat Kompetensi Tenaga Teknik Kelistrikan","meta":"Personel Bersertifikat Kompetensi APEI","detail":"Dukungan tenaga teknik kelistrikan dengan unit kompetensi pelaksanaan dan pengawasan terdaftar."}]}'::jsonb, updated_at = now() WHERE key = 'legal_certifications';

INSERT INTO bsm_profile.portfolio (
  id, record_type, sort_order, title, category, work_type, client_or_location,
  date_label, year, source_ref, subtitle, summary, scope, solution, result_note,
  image_webp, image_jpg, is_featured
) VALUES (
  'rig-transmission-ramba', 'cluster', 9, 'Instalasi Transmisi RIG Pertamina EP Ramba Field', 'migas-energi',
  'Mekanikal & Perpipaan', 'PT Pertamina EP Ramba Field', 'Arsip Dokumentasi Lapangan', 2024,
  'Dokumentasi Mekanikal & Sistem Transmisi RIG Ramba Field', 'Perakitan, rekondisi & instalasi unit transmisi penggerak RIG beserta sistem hidromatik', 'Pekerjaan mekanikal pada fasilitas pemboran/workover rig di wilayah kerja PT Pertamina EP Ramba Field, mencakup pemeriksaan komponen transmisi di bengkel hingga instalasi pada sasis carrier RIG lapangan.', '["Pemeriksaan & rekondisi unit transmisi mekanis penggerak RIG","Instalasi mesin penggerak, jalur hidrolik & konektor sistem transmisi","Integrasi tangki pendukung (Hydraulic & Hydromatic Tank) pada unit carrier","Uji fungsi kesiapan mekanis unit RIG sebelum mobilisasi operasi lapangan"]'::jsonb,
  'Mengombinasikan pengerjaan pemeriksaan komponen transmisi berat di area workshop dengan pemasangan presisi pada unit mobile rig sesuai standar keselamatan operasi hulu migas.', 'Unit transmisi penggerak beserta sistem hidrolik dan tangki pendukung terpasang pada armada mobile RIG untuk mendukung keandalan operasi lapangan Ramba Field.', '/images/enhanced/proyek-transmisi-rig-ramba-enhanced.webp', '/images/enhanced/proyek-transmisi-rig-ramba-enhanced.jpg',
  false
)
ON CONFLICT (id) DO UPDATE SET
  sort_order = EXCLUDED.sort_order,
  title = EXCLUDED.title,
  category = EXCLUDED.category,
  work_type = EXCLUDED.work_type,
  client_or_location = EXCLUDED.client_or_location,
  date_label = EXCLUDED.date_label,
  year = EXCLUDED.year,
  source_ref = EXCLUDED.source_ref,
  subtitle = EXCLUDED.subtitle,
  summary = EXCLUDED.summary,
  scope = EXCLUDED.scope,
  solution = EXCLUDED.solution,
  result_note = EXCLUDED.result_note,
  image_webp = EXCLUDED.image_webp,
  image_jpg = EXCLUDED.image_jpg,
  is_featured = EXCLUDED.is_featured;

INSERT INTO bsm_profile.gallery (
  id, sort_order, category, title, caption, source_slide, image_webp, image_jpg, width, height, is_featured
) VALUES (
  'gal-25', 25, 'mekanikal-hydrant', 'Instalasi Transmisi & Sistem Hidromatik RIG Ramba Field',
  'Instalasi unit transmisi mekanis, jalur hidrolik, dan tangki hidromatik pada mobile RIG Pertamina EP Ramba Field.', 27, '/images/enhanced/proyek-transmisi-rig-ramba-enhanced.webp', '/images/enhanced/proyek-transmisi-rig-ramba-enhanced.jpg',
  1280, 557, false
)
ON CONFLICT (id) DO UPDATE SET
  sort_order = EXCLUDED.sort_order,
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  caption = EXCLUDED.caption,
  source_slide = EXCLUDED.source_slide,
  image_webp = EXCLUDED.image_webp,
  image_jpg = EXCLUDED.image_jpg,
  width = EXCLUDED.width,
  height = EXCLUDED.height,
  is_featured = EXCLUDED.is_featured;
