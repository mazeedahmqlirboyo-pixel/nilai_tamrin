import React, { useMemo } from 'react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
import { AKHLAQ_OPTIONS } from '../lib/akhlaq';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function NilaiGrid({ nilai, setNilai, disabled, isAkhlaq = false }) {
  // Generated grid array 0, 0.5, 1 ... 10
  const NILAI_GRID = useMemo(() => Array.from({ length: 21 }, (_, i) => i * 0.5), []);

  const getAkhlaqStyle = (val, isSelected) => {
    if (val === 'جيد') {
      return isSelected
        ? 'bg-emerald-600 text-white border-emerald-600 shadow-[0_6px_16px_rgba(5,150,105,0.35)] scale-[1.02]'
        : 'bg-emerald-50/60 text-emerald-800 border-emerald-200 hover:bg-emerald-100/70';
    }
    if (val === 'متوسط') {
      return isSelected
        ? 'bg-amber-500 text-white border-amber-500 shadow-[0_6px_16px_rgba(245,158,11,0.35)] scale-[1.02]'
        : 'bg-amber-50/60 text-amber-800 border-amber-200 hover:bg-amber-100/70';
    }
    return isSelected
      ? 'bg-rose-600 text-white border-rose-600 shadow-[0_6px_16px_rgba(225,29,72,0.35)] scale-[1.02]'
      : 'bg-rose-50/60 text-rose-800 border-rose-200 hover:bg-rose-100/70';
  };

  return (
    <div className="bg-white rounded-3xl p-5 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-blue-50/50">
      <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
        <span className="bg-blue-100 text-blue-700 w-6 h-6 rounded-full flex items-center justify-center text-xs">3</span>
        {isAkhlaq ? 'Tap Predikat Akhlaq' : 'Tap Nilai'}
      </label>

      {isAkhlaq ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {AKHLAQ_OPTIONS.map(opt => {
            const isSelected = nilai === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setNilai(opt.value)}
                disabled={disabled}
                className={cn(
                  'py-4 px-4 rounded-2xl border-2 transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:active:scale-100 flex flex-col items-center justify-center gap-1',
                  getAkhlaqStyle(opt.value, isSelected)
                )}
              >
                <span className="text-2xl font-black leading-none tracking-wide" dir="rtl">
                  {opt.label}
                </span>
                <span className={cn(
                  'text-xs font-bold mt-1',
                  isSelected ? 'text-white/90' : 'opacity-75'
                )}>
                  {opt.latin} ({opt.meaning})
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-2">
          {NILAI_GRID.map(val => (
            <button
              key={val}
              type="button"
              onClick={() => setNilai(val)}
              disabled={disabled}
              className={cn(
                "py-3 rounded-2xl text-sm font-semibold transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:active:scale-100",
                nilai === val
                  ? "bg-blue-600 text-white shadow-[0_4px_12px_rgba(37,99,235,0.4)] scale-105 z-10"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100"
              )}
            >
              {val}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
