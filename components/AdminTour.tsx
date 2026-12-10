"use client";

import React, { useCallback, useEffect, useLayoutEffect, useState } from "react";
import type { NavTab } from "./AdminShell";
import {
  IconAlert,
  IconBed,
  IconBell,
  IconBuilding,
  IconCalendar,
  IconChevronLeft,
  IconChevronRight,
  IconHome,
  IconSearch,
  IconSettings,
  IconUsers,
  IconWallet,
  IconX,
} from "./Icons";

export interface TourStep {
  id: string;
  tab: NavTab;
  target: string;
  mobileTarget?: string;
  needsMobileDrawer?: boolean;
  badge: string;
  title: string;
  summary: string;
  details: string[];
  tip: string;
  accent: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

export const ADMIN_TOUR_STORAGE_KEY = "kostdigital_admin_tour_v1_done";

export const ADMIN_TOUR_STEPS: TourStep[] = [
  {
    id: "dashboard",
    tab: "dashboard",
    target: '[data-tour="nav-dashboard"]',
    mobileTarget: '[data-tour-mobile="nav-dashboard"]',
    badge: "01 / Dashboard",
    title: "Menu Dashboard — Ringkasan Kos Real-Time",
    summary:
      "Halaman utama yang menampilkan kondisi hunian, tingkat okupansi kamar, arus kas bulan ini, dan daftar penghuni yang mendekati jatuh tempo.",
    details: [
      "Urutan setup awal yang disarankan: Properti → Kamar → Penghuni.",
      "Pantau total kamar terisi vs kosong serta ringkasan pemasukan & pengeluaran dalam satu layar.",
      "Setiap perubahan data langsung tersimpan ke database dan memperbarui Landing Page secara real-time.",
    ],
    tip: "Jadikan Dashboard sebagai cek rutin setiap pagi untuk memantau tagihan mendesak dan keluhan baru.",
    accent: "bg-[#FFBD12]",
    icon: IconHome,
  },
  {
    id: "topbar-search",
    tab: "dashboard",
    target: '[data-tour="topbar-search"]',
    badge: "02 / Pencarian Cepat",
    title: "Kolom Pencarian Global",
    summary:
      "Ketik kata kunci di sini untuk menyaring data secara instan di halaman yang sedang aktif.",
    details: [
      "Cari nama cabang properti, nomor kamar, nama penghuni, atau judul laporan keluhan.",
      "Hasil langsung tersaring otomatis tanpa perlu menekan tombol Enter atau memuat ulang halaman.",
    ],
    tip: "Sangat membantu saat jumlah kamar dan penghuni sudah banyak — cukup ketik nomor kamar atau nama penghuni.",
    accent: "bg-[#FFF4CC]",
    icon: IconSearch,
  },
  {
    id: "topbar-notif",
    tab: "dashboard",
    target: '[data-tour="topbar-notif"]',
    badge: "03 / Notifikasi",
    title: "Lonceng Notifikasi Admin",
    summary:
      "Menampilkan angka peringatan otomatis untuk tagihan yang segera jatuh tempo dan laporan keluhan baru dari penghuni.",
    details: [
      "Wajib Tagih: menghitung penghuni bulanan dengan jatuh tempo ≤ 7 hari ke depan.",
      "Laporan Keluhan: menghitung keluhan penghuni yang masih berstatus 'Baru'.",
      "Klik item di dalam dropdown lonceng untuk langsung melompat ke halaman Penagihan atau Laporan Masuk.",
    ],
    tip: "Pastikan angka di ikon lonceng selalu dicek agar tidak ada keluhan atau tagihan yang terlewat.",
    accent: "bg-[#00C6AE]",
    icon: IconBell,
  },
  {
    id: "properti",
    tab: "properti",
    target: '[data-tour="nav-properti"]',
    mobileTarget: '[data-tour-mobile="nav-properti"]',
    badge: "04 / Properti",
    title: "Menu Properti — Cabang & Admin Kos",
    summary:
      "Tempat mendaftarkan gedung atau cabang kos Anda beserta nama admin, nomor WhatsApp penanggung jawab, foto, dan link Google Maps.",
    details: [
      "Klik 'Tambah Properti' untuk membuat cabang kos baru.",
      "Nomor WhatsApp admin cabang dipakai untuk tombol 'WhatsApp Admin' di halaman publik (Landing Page).",
      "Klik 'Lihat Kamar' pada kartu properti untuk langsung mengelola kamar di cabang tersebut.",
    ],
    tip: "Isi link Google Maps cabang agar calon penyewa bisa langsung membuka rute lokasi dari Landing Page.",
    accent: "bg-[#FFBD12]",
    icon: IconBuilding,
  },
  {
    id: "kamar",
    tab: "kamar",
    target: '[data-tour="nav-kamar"]',
    mobileTarget: '[data-tour-mobile="nav-kamar"]',
    badge: "05 / Kamar",
    title: "Menu Kamar — Unit, Tarif & Check-In",
    summary:
      "Kelola daftar unit kamar per properti, tarif sewa bulanan & tahunan, fasilitas, foto kamar, serta proses check-in penghuni baru.",
    details: [
      "Kamar berstatus 'Kosong' otomatis muncul di Landing Page sebagai kamar yang tersedia disewa.",
      "Klik tombol check-in pada kamar kosong untuk memasukkan penghuni baru beserta foto KTP-nya.",
      "Semua foto properti, kamar, dan KTP otomatis dikompresi ke WebP agar aplikasi tetap ringan.",
    ],
    tip: "Lengkapi fasilitas kamar (AC, WiFi, KM Dalam) agar tampil informatif bagi calon penyewa di website.",
    accent: "bg-[#00C6AE]",
    icon: IconBed,
  },
  {
    id: "penghuni",
    tab: "penghuni",
    target: '[data-tour="nav-penghuni"]',
    needsMobileDrawer: true,
    badge: "06 / Penghuni",
    title: "Menu Penghuni — Profil & WA Greeting Otomatis",
    summary:
      "Kelola seluruh penghuni aktif, paket sewa, tanggal masuk, jatuh tempo berikutnya, catatan, dan dokumen KTP.",
    details: [
      "Saat penghuni baru disimpan, sistem otomatis mengirim pesan WhatsApp selamat datang via Wablas berisi link khusus lapor keluhan kamarnya.",
      "Anda dapat mengedit profil/nomor HP/tanggal jatuh tempo, atau melakukan Check-out jika penghuni pindah.",
      "Setelah Check-out, kamar otomatis kembali berstatus Kosong di Landing Page.",
    ],
    tip: "Pastikan nomor HP penghuni aktif di WhatsApp agar greeting dan pengingat tagihan otomatis terkirim lancar.",
    accent: "bg-[#FFF4CC]",
    icon: IconUsers,
  },
  {
    id: "penagihan",
    tab: "penagihan",
    target: '[data-tour="nav-penagihan"]',
    mobileTarget: '[data-tour-mobile="nav-penagihan"]',
    badge: "07 / Penagihan",
    title: "Menu Penagihan — Jatuh Tempo & Tandai Bayar",
    summary:
      "Pantau daftar tagihan sewa yang jatuh tempo, kirim pengingat WhatsApp, dan konfirmasi pembayaran penghuni.",
    details: [
      "Gunakan filter 'Wajib Tagih' untuk fokus ke penghuni yang sudah mendekati atau melewati jatuh tempo.",
      "Klik 'Tandai Bayar' saat penghuni sudah transfer: jatuh tempo otomatis maju 1 periode dan pemasukan langsung masuk ke menu Transaksi.",
      "Tersedia juga tombol kirim pengingat WhatsApp manual di setiap baris tagihan.",
    ],
    tip: "Tidak perlu catat pemasukan sewa dua kali — tombol 'Tandai Bayar' sudah otomatis mencatatnya ke buku kas.",
    accent: "bg-[#F95A2C] text-[#FFFFFF]",
    icon: IconCalendar,
  },
  {
    id: "laporan",
    tab: "laporan",
    target: '[data-tour="nav-laporan"]',
    needsMobileDrawer: true,
    badge: "08 / Laporan Masuk",
    title: "Menu Laporan Masuk — Keluhan Penghuni",
    summary:
      "Menampung laporan kerusakan kamar atau fasilitas umum yang dikirim penghuni melalui link unik kamar (/lapor/[roomId]) tanpa perlu login.",
    details: [
      "Keluhan baru otomatis masuk dengan status 'Baru' beserta foto kendala jika penghuni melampirkannya.",
      "Ubah status dari 'Baru' → 'Diproses' → 'Selesai' untuk melacak progres perbaikan teknisi.",
      "Link pelaporan kamar otomatis dikirimkan ke penghuni saat greeting awal dan pesan pengingat tagihan.",
    ],
    tip: "Segera ubah status ke 'Diproses' saat teknisi menangani agar tim admin lain tahu laporan sudah ditindaklanjuti.",
    accent: "bg-[#FFBD12]",
    icon: IconAlert,
  },
  {
    id: "keuangan",
    tab: "keuangan",
    target: '[data-tour="nav-keuangan"]',
    mobileTarget: '[data-tour-mobile="nav-keuangan"]',
    badge: "09 / Transaksi",
    title: "Menu Transaksi — Kas Pemasukan & Pengeluaran",
    summary:
      "Catat seluruh pemasukan tambahan dan pengeluaran operasional kos (listrik, air, internet, servis AC, kebersihan) per cabang.",
    details: [
      "Klik 'Tambah Transaksi' untuk mencatat kas masuk atau keluar di luar pembayaran sewa otomatis.",
      "Filter berdasarkan properti, tipe transaksi, atau periode untuk melihat arus kas bersih.",
      "Pembayaran sewa dari menu Penagihan otomatis tergabung di daftar transaksi ini.",
    ],
    tip: "Catat setiap biaya perbaikan dari Laporan Masuk di sini agar laporan laba/rugi bulanan selalu akurat.",
    accent: "bg-[#00C6AE]",
    icon: IconWallet,
  },
  {
    id: "pengaturan",
    tab: "pengaturan",
    target: '[data-tour="nav-pengaturan"]',
    needsMobileDrawer: true,
    badge: "10 / Pengaturan",
    title: "Menu Pengaturan — Jadwal Pengingat Wablas",
    summary:
      "Atur tanggal jatuh tempo standar dan 3 tanggal pengingat tagihan otomatis via Wablas dalam sebulan.",
    details: [
      "Default pengingat otomatis adalah tanggal 1, 5, dan 10 setiap bulan, dan bisa disesuaikan dengan aturan kos Anda.",
      "Cron otomatis akan memeriksa penghuni yang jatuh temponya tiba/lewat pada tanggal tersebut dan mengirim pesan tagihan WhatsApp.",
      "Klik 'Simpan Pengaturan' setelah mengubah tanggal agar tersimpan ke database.",
    ],
    tip: "Tour selesai! Anda siap mengelola seluruh operasional KOST DIGITAL. Klik 'Selesai' untuk mulai bekerja.",
    accent: "bg-[#FFF4CC]",
    icon: IconSettings,
  },
];

interface AdminTourProps {
  open: boolean;
  onClose: () => void;
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onSetMobileOpen: (open: boolean) => void;
}

interface TargetRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export function AdminTour({
  open,
  onClose,
  activeTab,
  onSelectTab,
  onSetMobileOpen,
}: AdminTourProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [showStepList, setShowStepList] = useState(false);
  const [targetRect, setTargetRect] = useState<TargetRect | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const step = ADMIN_TOUR_STEPS[stepIndex];
  const Icon = step.icon;
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === ADMIN_TOUR_STEPS.length - 1;
  const progressPct = Math.round(
    ((stepIndex + 1) / ADMIN_TOUR_STEPS.length) * 100
  );

  const measureTarget = useCallback(() => {
    if (!open || typeof window === "undefined") return;
    const mobile = window.innerWidth < 1024;
    setIsMobile(mobile);

    const selector =
      mobile && step.mobileTarget ? step.mobileTarget : step.target;
    const candidates = Array.from(document.querySelectorAll(selector));
    let foundRect: TargetRect | null = null;

    for (const el of candidates) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        foundRect = {
          top: r.top,
          left: r.left,
          width: r.width,
          height: r.height,
        };
        break;
      }
    }

    setTargetRect(foundRect);
  }, [open, step.mobileTarget, step.target]);

  const handleClose = useCallback(() => {
    if (window.innerWidth < 1024) {
      onSetMobileOpen(false);
    }
    onClose();
  }, [onClose, onSetMobileOpen]);

  const goToStep = (nextIdx: number) => {
    const clamped = Math.max(
      0,
      Math.min(ADMIN_TOUR_STEPS.length - 1, nextIdx)
    );
    setStepIndex(clamped);
    const nextStep = ADMIN_TOUR_STEPS[clamped];
    if (nextStep.tab !== activeTab) {
      onSelectTab(nextStep.tab);
    }
  };

  useEffect(() => {
    if (!open) return;
    setStepIndex(0);
    setShowStepList(false);
  }, [open]);

  // Koordinasikan mobile drawer & ukur posisi elemen target
  useLayoutEffect(() => {
    if (!open) return;
    const mobile = window.innerWidth < 1024;
    setIsMobile(mobile);

    if (mobile) {
      onSetMobileOpen(Boolean(step.needsMobileDrawer));
    }

    measureTarget();
    const raf = window.requestAnimationFrame(measureTarget);
    const t1 = window.setTimeout(measureTarget, 80);
    const t2 = window.setTimeout(measureTarget, 280);

    window.addEventListener("resize", measureTarget);
    window.addEventListener("scroll", measureTarget, true);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("resize", measureTarget);
      window.removeEventListener("scroll", measureTarget, true);
    };
  }, [open, stepIndex, step.needsMobileDrawer, measureTarget, onSetMobileOpen]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      } else if (e.key === "ArrowRight") {
        if (!isLast) goToStep(stepIndex + 1);
      } else if (e.key === "ArrowLeft") {
        if (!isFirst) goToStep(stepIndex - 1);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  if (!open) return null;

  // Hitung posisi kartu tooltip agar rapi dan tidak menutupi elemen yang disorot
  const getCardPositionStyle = (): React.CSSProperties => {
    if (typeof window === "undefined" || !targetRect) {
      return {};
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (isMobile) {
      // Pada mobile: jika target di atas (topbar) -> taruh kartu di bawah topbar;
      // jika target di bawah (bottom nav) atau di drawer kiri -> taruh kartu di atas bottom nav / area aman bawah
      if (targetRect.top < vh * 0.3 && !step.needsMobileDrawer) {
        return {
          position: "fixed",
          top: Math.min(targetRect.top + targetRect.height + 14, vh - 320),
          left: 12,
          right: 12,
        };
      }
      if (step.needsMobileDrawer) {
        return {
          position: "fixed",
          bottom: 16,
          left: 12,
          right: 12,
        };
      }
      return {
        position: "fixed",
        bottom: Math.max(vh - targetRect.top + 14, 76),
        left: 12,
        right: 12,
      };
    }

    // Desktop (>= 1024px)
    const cardWidth = 440;
    const isTopbarTarget =
      step.target.includes("topbar-") && targetRect.top < 100;

    if (isTopbarTarget) {
      const leftPos = Math.max(
        16,
        Math.min(targetRect.left + targetRect.width - cardWidth, vw - cardWidth - 20)
      );
      return {
        position: "fixed",
        top: targetRect.top + targetRect.height + 16,
        left: leftPos,
        width: cardWidth,
      };
    }

    // Target di sidebar kiri -> tampilkan kartu persis di sebelah kanan sidebar
    const leftPos = Math.min(
      targetRect.left + targetRect.width + 20,
      vw - cardWidth - 20
    );

    // Jika target berada di bagian bawah layar (mis. Penagihan/Laporan/Transaksi/Pengaturan),
    // tempelkan kartu dari bawah (bottom: 20) agar tombol Next/Selesai tidak pernah terpotong!
    if (targetRect.top > vh * 0.45) {
      return {
        position: "fixed",
        bottom: 20,
        left: leftPos,
        width: cardWidth,
      };
    }

    return {
      position: "fixed",
      top: Math.max(16, targetRect.top - 16),
      left: leftPos,
      width: cardWidth,
    };
  };

  const pad = 6;
  const cardStyle = getCardPositionStyle();

  return (
    <div
      className="fixed inset-0 z-[70] pointer-events-none"
      role="dialog"
      aria-modal="true"
      aria-label="Panduan Fitur Panel Admin"
    >
      {/* Backdrop + Spotlight Cutout (4-panel overlay agar 100% jelas di semua browser) */}
      {targetRect ? (
        <>
          {/* Top overlay */}
          <div
            className="fixed left-0 right-0 top-0 bg-[#18191F]/65 pointer-events-auto transition-all duration-200"
            style={{ height: Math.max(0, targetRect.top - pad) }}
            onClick={handleClose}
          />
          {/* Bottom overlay */}
          <div
            className="fixed left-0 right-0 bottom-0 bg-[#18191F]/65 pointer-events-auto transition-all duration-200"
            style={{ top: Math.max(0, targetRect.top + targetRect.height + pad) }}
            onClick={handleClose}
          />
          {/* Left overlay */}
          <div
            className="fixed left-0 bg-[#18191F]/65 pointer-events-auto transition-all duration-200"
            style={{
              top: Math.max(0, targetRect.top - pad),
              height: targetRect.height + pad * 2,
              width: Math.max(0, targetRect.left - pad),
            }}
            onClick={handleClose}
          />
          {/* Right overlay */}
          <div
            className="fixed right-0 bg-[#18191F]/65 pointer-events-auto transition-all duration-200"
            style={{
              top: Math.max(0, targetRect.top - pad),
              height: targetRect.height + pad * 2,
              left: Math.max(0, targetRect.left + targetRect.width + pad),
            }}
            onClick={handleClose}
          />
          {/* Spotlight Ring */}
          <div
            className="fixed rounded-xl border-[3px] border-[#FFBD12] ring-4 ring-[#00C6AE]/50 pointer-events-none transition-all duration-200"
            style={{
              top: targetRect.top - pad,
              left: targetRect.left - pad,
              width: targetRect.width + pad * 2,
              height: targetRect.height + pad * 2,
            }}
          />
        </>
      ) : (
        <div
          className="fixed inset-0 bg-[#18191F]/65 pointer-events-auto"
          onClick={handleClose}
        />
      )}

      {/* Tour Tooltip Card */}
      <div
        style={cardStyle}
        className={`z-10 bg-[#FFFFFF] border-2 border-[#18191F] rounded-2xl shadow-[0px_8px_0px_#18191F] pointer-events-auto overflow-hidden flex flex-col max-h-[calc(100vh-32px)] transition-all duration-300 ${
          !targetRect
            ? "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-24px)] max-w-[440px]"
            : ""
        }`}
      >
        {/* Top Progress Bar */}
        <div className="h-2 bg-[#FFF4F1] border-b-2 border-[#18191F]">
          <div
            className="h-full bg-[#00C6AE] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Header */}
        <div
          className={`px-4 sm:px-5 py-3.5 border-b-2 border-[#18191F] flex items-start justify-between gap-3 ${step.accent}`}
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 bg-[#FFFFFF] text-[#18191F] border-2 border-[#18191F] rounded-xl shadow-[0px_2px_0px_#18191F] flex items-center justify-center shrink-0">
              <Icon size={18} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-0.5">
                <span className="px-2 py-0.5 bg-[#FFFFFF] text-[#18191F] border border-[#18191F] rounded-full text-[10px] font-mono font-black uppercase">
                  {step.badge}
                </span>
                <span className="text-[11px] font-mono font-bold opacity-85">
                  {stepIndex + 1} / {ADMIN_TOUR_STEPS.length}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-black leading-snug">
                {step.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 bg-[#FFFFFF] text-[#18191F] border-2 border-[#18191F] rounded-lg hover:bg-[#FFF4F1] shrink-0"
            aria-label="Tutup panduan"
            title="Tutup panduan (Esc)"
          >
            <IconX size={15} />
          </button>
        </div>

        {/* Quick Jump Step Selector */}
        <div className="px-4 sm:px-5 py-2 bg-[#FFFDF7] border-b-2 border-[#18191F] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {ADMIN_TOUR_STEPS.map((s, idx) => {
              const active = idx === stepIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goToStep(idx)}
                  title={s.title}
                  className={`w-6 h-6 rounded-lg border text-[11px] font-mono font-black shrink-0 transition-colors ${
                    active
                      ? "bg-[#18191F] text-[#FFBD12] border-[#18191F]"
                      : idx < stepIndex
                      ? "bg-[#00C6AE]/25 text-[#18191F] border-[#18191F]"
                      : "bg-[#FFFFFF] text-[#555555] border-[#18191F]/40 hover:border-[#18191F]"
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowStepList((v) => !v)}
            className="text-[11px] font-mono font-black underline shrink-0 text-[#18191F] hover:text-[#F95A2C]"
          >
            {showStepList ? "Kembali" : "Daftar Menu"}
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3 text-sm">
          {showStepList ? (
            <div className="grid grid-cols-1 gap-2">
              {ADMIN_TOUR_STEPS.map((s, idx) => {
                const StepIcon = s.icon;
                const active = idx === stepIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      goToStep(idx);
                      setShowStepList(false);
                    }}
                    className={`w-full text-left p-2.5 rounded-xl border-2 border-[#18191F] flex items-center gap-3 transition-colors ${
                      active
                        ? "bg-[#FFBD12] shadow-[0px_2px_0px_#18191F]"
                        : "bg-[#FFF4F1] hover:bg-[#FFF4CC]"
                    }`}
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#FFFFFF] border border-[#18191F] flex items-center justify-center shrink-0">
                      <StepIcon size={15} />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono font-bold text-[#555555]">
                        {s.badge}
                      </div>
                      <div className="text-xs font-black truncate">
                        {s.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <>
              <p className="text-xs sm:text-[13px] font-bold text-[#18191F] leading-relaxed">
                {step.summary}
              </p>

              <div className="space-y-1.5 bg-[#FFF4F1] border-2 border-[#18191F] rounded-xl p-3">
                <div className="text-[10px] font-mono font-black uppercase tracking-wider text-[#18191F]">
                  Fungsi &amp; Cara Pakai:
                </div>
                <ul className="space-y-1.5">
                  {step.details.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-[#222222] leading-relaxed"
                    >
                      <span className="mt-0.5 w-4 h-4 rounded-md bg-[#FFBD12] border border-[#18191F] text-[10px] font-mono font-black flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-2.5 bg-[#FFF4CC] border-2 border-[#18191F] rounded-xl text-xs leading-relaxed">
                <span className="font-mono font-black uppercase text-[#F95A2C] mr-1">
                  Tips:
                </span>
                <span className="font-medium text-[#18191F]">{step.tip}</span>
              </div>
            </>
          )}
        </div>

        {/* Footer Controls */}
        <div className="px-4 sm:px-5 py-3 bg-[#FFFDF7] border-t-2 border-[#18191F] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleClose}
            className="text-xs font-mono font-bold text-[#555555] hover:text-[#18191F] underline"
          >
            {isLast ? "Tutup" : "Lewati"}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={isFirst}
              onClick={() => goToStep(stepIndex - 1)}
              className={`px-3 py-1.5 text-xs font-black border-2 border-[#18191F] rounded-xl inline-flex items-center gap-1 transition-colors ${
                isFirst
                  ? "bg-[#EEEEEE] text-[#999999] border-[#CCCCCC] cursor-not-allowed"
                  : "bg-[#FFFFFF] text-[#18191F] shadow-[0px_2px_0px_#18191F] hover:bg-[#FFF4CC]"
              }`}
            >
              <IconChevronLeft size={14} /> Sebelumnya
            </button>

            {isLast ? (
              <button
                type="button"
                onClick={handleClose}
                className="px-3.5 py-1.5 bg-[#00C6AE] text-[#18191F] text-xs font-black brutal-btn"
              >
                Selesai
              </button>
            ) : (
              <button
                type="button"
                onClick={() => goToStep(stepIndex + 1)}
                className="px-3.5 py-1.5 bg-[#F95A2C] text-[#FFFFFF] text-xs font-black brutal-btn inline-flex items-center gap-1"
              >
                Lanjut <IconChevronRight size={14} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
