import React, { useEffect } from 'react';
import {
  X,
  FileText,
  Download,
  ExternalLink,
  ArrowRight
} from 'lucide-react';
import logoImg from '../assets/logo.png';

const PDF_URL = './go-65-2026-lsgd.pdf';

export default function GovOrderModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/70 backdrop-blur-sm no-print"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl h-[92vh] bg-white rounded-3xl shadow-[0_24px_80px_-16px_rgba(15,23,42,0.5)] border border-slate-200/80 overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative bg-slate-950 text-white px-5 py-4 border-b border-white/10 shrink-0 flex items-center justify-between gap-3">
          <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-30" />

          <div className="relative flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white p-1 shadow shrink-0 flex items-center justify-center">
              <img
                src={logoImg}
                alt="Puduppady Grama Panchayat Emblem"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-[10px] font-semibold text-emerald-300">
                  <FileText className="w-3 h-3" />
                  സ.ഉ.(അച്ചടി) നം.65/2026/LSGD
                </span>
                <span className="text-[11px] text-slate-400 hidden sm:inline">
                  തീയതി: 26-12-2026
                </span>
              </div>
              <h2 className="text-sm sm:text-base font-bold text-white truncate mt-0.5">
                പ്രതിമാസ ഓണറേറിയം 60% വർദ്ധിപ്പിച്ച ഉത്തരവ് (01.01.2027 മുതൽ)
              </h2>
            </div>
          </div>

          <div className="relative flex items-center gap-2 shrink-0">
            <a
              href={PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-100 text-xs font-semibold transition"
              title="പുതിയ ടാബിൽ തുറക്കുക"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open</span>
            </a>

            <a
              href={PDF_URL}
              download="GO-65-2026-LSGD.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition"
              title="PDF ഡൗൺലോഡ് ചെയ്യുക"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="p-2 rounded-xl bg-white/10 hover:bg-rose-500/25 text-slate-300 hover:text-rose-200 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="flex-1 bg-slate-200/80 relative overflow-hidden">
          <iframe
            src={`${PDF_URL}#view=FitH`}
            title="GO(P) No.65/2026/LSGD"
            className="w-full h-full border-0"
          />
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 sm:hidden">
            <a
              href={PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-200 text-slate-800 text-xs font-semibold"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open</span>
            </a>
            <a
              href={PDF_URL}
              download="GO-65-2026-LSGD.pdf"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold"
            >
              <Download className="w-3.5 h-3.5" />
              <span>PDF</span>
            </a>
          </div>

          <span className="hidden sm:inline text-[11px] text-slate-500">
            PDF കാണാൻ തടസ്സമുണ്ടെങ്കിൽ മുകളിലെ <strong>Open</strong> അല്ലെങ്കിൽ <strong>Download</strong> ബട്ടൺ ഉപയോഗിക്കുക.
          </span>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-slate-900 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition cursor-pointer ml-auto"
          >
            <span>അടയ്ക്കുക, തുടരുക</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
