import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import type { ExperienceRecord } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const WORK_TYPES = [
  "Semua",
  "Jasa Elektrikal MV",
  "Jasa Elektrikal",
  "Panel & Transformator",
  "Mekanikal & Perpipaan",
  "Pemeliharaan",
  "Pengadaan Material",
] as const;

export function ExperienceTable({
  records,
  initialLimit = 12,
}: {
  records: ExperienceRecord[];
  initialLimit?: number;
}) {
  const [query, setQuery] = useState("");
  const [workType, setWorkType] = useState<string>("Semua");
  const [yearFilter, setYearFilter] = useState<string>("Semua");
  const [showAll, setShowAll] = useState(false);

  const years = useMemo(() => {
    const uniq = Array.from(new Set(records.map((r) => r.year))).sort((a, b) => b - a);
    return ["Semua", ...uniq.map(String)];
  }, [records]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return records.filter((item) => {
      if (workType !== "Semua" && item.workType !== workType) return false;
      if (yearFilter !== "Semua" && String(item.year) !== yearFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.clientOrLocation.toLowerCase().includes(q) ||
        item.workType.toLowerCase().includes(q)
      );
    });
  }, [records, query, workType, yearFilter]);

  const visible = showAll ? filtered : filtered.slice(0, initialLimit);

  return (
    <div className="border border-line bg-card shadow-card">
      {/* Filter Toolbar */}
      <div className="border-b border-line bg-page-warm p-4 md:p-6">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama pekerjaan, trafo, kVA, SLO, RMU, valve, atau lokasi/klien…"
              aria-label="Cari daftar pengalaman kerja"
              className="w-full border border-line-strong bg-paper py-2.5 pr-4 pl-10 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-muted uppercase">
              <SlidersHorizontal className="size-3.5 text-brand" aria-hidden="true" />
              Tahun:
            </span>
            <select
              aria-label="Filter tahun pekerjaan"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="border border-line-strong bg-paper px-3 py-2 text-xs font-bold text-ink focus:border-brand focus:outline-none"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y === "Semua" ? "Semua Tahun (2017–2026)" : y}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Filter kategori pekerjaan">
          {WORK_TYPES.map((t) => {
            const active = workType === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setWorkType(t)}
                className={cn(
                  "px-3 py-1.5 text-xs font-bold transition-colors",
                  active
                    ? "bg-navy text-paper"
                    : "border border-line-strong bg-paper text-ink-soft hover:border-navy hover:text-ink",
                )}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* Summary bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-paper px-4 py-2.5 text-xs text-muted md:px-6">
        <span>
          Menampilkan <strong className="text-ink tabular">{visible.length}</strong> dari{" "}
          <strong className="text-ink tabular">{filtered.length}</strong> catatan kontrak kerja
          terverifikasi (2017–2026)
        </span>
        {(query || workType !== "Semua" || yearFilter !== "Semua") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setWorkType("Semua");
              setYearFilter("Semua");
            }}
            className="font-bold text-brand hover:underline"
          >
            Reset filter
          </button>
        )}
      </div>

      {/* Desktop Table & Mobile Stacked Cards */}
      {visible.length === 0 ? (
        <div className="p-10 text-center text-sm text-muted">
          Tidak ada entri pengalaman kerja yang cocok dengan kata kunci atau filter tersebut.
        </div>
      ) : (
        <>
          {/* Mobile Stacked Contract Cards (< md) */}
          <div className="divide-y divide-line md:hidden">
            {visible.map((row) => (
              <article key={row.id} className="space-y-2.5 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-muted tabular">
                    #{String(row.no).padStart(2, "0")} • {row.dateLabel}
                  </span>
                  <span
                    className={cn(
                      "inline-block px-2 py-0.5 text-[0.68rem] font-bold tracking-wide uppercase",
                      row.workType === "Pengadaan Material"
                        ? "bg-page text-ink-soft"
                        : "bg-brand-soft text-brand-deep",
                    )}
                  >
                    {row.workType}
                  </span>
                </div>
                <h3 className="text-sm font-bold leading-snug text-ink">{row.title}</h3>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-xs">
                  <span className="font-extrabold text-navy">{row.clientOrLocation}</span>
                  <span className="text-[0.7rem] text-muted tabular">{row.sourceRef}</span>
                </div>
              </article>
            ))}
          </div>

          {/* Desktop 5-Column Table (>= md) */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-navy text-xs tracking-wider text-paper uppercase">
                  <th className="w-14 px-4 py-3.5 font-bold">No</th>
                  <th className="w-32 px-4 py-3.5 font-bold">Tanggal</th>
                  <th className="px-4 py-3.5 font-bold">Uraian Lingkup Pekerjaan / Pengadaan</th>
                  <th className="w-48 px-4 py-3.5 font-bold">Kategori</th>
                  <th className="w-60 px-4 py-3.5 font-bold">Lokasi / Pemberi Kerja</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {visible.map((row) => (
                  <tr key={row.id} className="transition-colors hover:bg-page-warm/80">
                    <td className="px-4 py-3.5 font-bold text-muted tabular">
                      {String(row.no).padStart(2, "0")}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap text-xs font-semibold text-ink-soft tabular">
                      {row.dateLabel}
                    </td>
                    <td className="px-4 py-3.5 font-semibold leading-snug text-ink">
                      {row.title}
                      <span className="mt-1 block text-[0.7rem] font-normal text-muted">
                        Arsip: {row.sourceRef}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={cn(
                          "inline-block px-2.5 py-1 text-[0.7rem] font-bold tracking-wide uppercase",
                          row.workType === "Pengadaan Material"
                            ? "bg-page text-ink-soft"
                            : "bg-brand-soft text-brand-deep",
                        )}
                      >
                        {row.workType}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs font-bold text-navy">
                      {row.clientOrLocation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {filtered.length > initialLimit ? (
        <div className="border-t border-line bg-page-warm px-4 py-4 text-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex items-center gap-2 border border-navy bg-paper px-5 py-2.5 text-xs font-extrabold tracking-wider text-navy uppercase transition-colors hover:bg-navy hover:text-paper"
          >
            {showAll
              ? `Ringkas tampilan (${initialLimit} terbaru)`
              : `Tampilkan seluruh ${filtered.length} riwayat pekerjaan (2017–2026)`}
          </button>
        </div>
      ) : null}
    </div>
  );
}
