import React from 'react';
import { 
  DollarSign, 
  Wallet, 
  Landmark, 
  Users, 
  TrendingUp, 
  ShieldCheck, 
  FileCheck,
  Building2,
  CalendarCheck2
} from 'lucide-react';
import { calculateMemberMonthlyFees, formatINR, formatMonthYearMalayalam } from '../utils/calculations';
import { STATUTORY_RATES, STANDING_COMMITTEES } from '../data/initialData';

export default function PayrollSummary({
  members,
  meetings,
  attendance,
  selectedMonth,
  rates = STATUTORY_RATES
}) {
  const monthMeetings = meetings
    .filter(m => m.monthYear === selectedMonth)
    .sort((a, b) => a.date.localeCompare(b.date));

  const memberStats = (members || []).map(m => ({
    member: m,
    ...calculateMemberMonthlyFees(m, monthMeetings, attendance, rates)
  }));

  const totalFixedHonorarium = memberStats.reduce((sum, m) => sum + (m.fixedHonorarium || 0), 0);
  const totalSittingFee = memberStats.reduce((sum, m) => sum + (m.admissibleSittingFee || 0), 0);
  const totalEarnedSittingFee = memberStats.reduce((sum, m) => sum + (m.earnedSittingFee || 0), 0);
  const totalExcessCapped = memberStats.reduce((sum, m) => sum + (m.excessCapped || 0), 0);
  const grandTotalPayable = memberStats.reduce((sum, m) => sum + (m.netPayable || 0), 0);

  // Group by Bank for disbursement batching
  const bankDisbursement = memberStats.reduce((acc, curr) => {
    const bank = curr.member?.bankDetails?.bankName || 'State Bank of India';
    if (!acc[bank]) {
      acc[bank] = { count: 0, total: 0, members: [] };
    }
    acc[bank].count += 1;
    acc[bank].total += curr.netPayable;
    acc[bank].members.push(curr);
    return acc;
  }, {});

  const totalBanksCount = Object.keys(bankDisbursement).length;

  return (
    <div className="space-y-6">
      
      {/* Month Overview Hero Banner */}
      <div className="relative overflow-hidden bg-slate-950 text-white p-6 sm:p-8 rounded-3xl shadow-elevated border border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40" />
        <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 bg-emerald-500/20 rounded-full blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 w-60 h-60 bg-teal-500/15 rounded-full blur-[80px]" />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-[10px] font-semibold uppercase tracking-widest text-emerald-300">
              പ്രതിമാസ ബാധ്യതാ സംഗ്രഹം • Monthly Summary
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-3">
              {formatMonthYearMalayalam(selectedMonth)}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
              പുതുപ്പാടി ഗ്രാമപഞ്ചായത്ത് {members.length} ഭരണസമിതി അംഗങ്ങളുടെ ഓണറേറിയം സ്റ്റേറ്റ്മെന്റ്
            </p>
          </div>

          <div className="bg-white/[0.06] backdrop-blur-xl border border-white/10 p-5 rounded-2xl min-w-[240px]">
            <span className="text-[11px] text-emerald-300 block font-semibold uppercase tracking-wider">
              ആകെ വിതരണം ചെയ്യേണ്ട തുക
            </span>
            <div className="text-3xl font-black font-mono tabular-nums text-white mt-1.5 tracking-tight">
              {formatINR(grandTotalPayable)}
            </div>
            <span className="text-[11px] text-slate-400 mt-1 block">
              {members.length} വാർഡ് അംഗങ്ങൾ • {monthMeetings.length} യോഗങ്ങൾ
            </span>
          </div>
        </div>
      </div>

      {/* 3 Modern KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-card transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">സ്ഥിര ഓണറേറിയം</span>
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-100">
              <Wallet className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-slate-900 mt-3">
            {formatINR(totalFixedHonorarium)}
          </div>
          <p className="text-xs text-slate-500 mt-1.5">
            പ്രസിഡന്റ്, വൈസ് പ്രസിഡന്റ്, ചെയർപേഴ്സൺസ് & അംഗങ്ങൾ
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-card transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">സിറ്റിംഗ് ഫീസ് (അനുവദിച്ചത്)</span>
            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
              <CalendarCheck2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-emerald-700 mt-3">
            {formatINR(totalSittingFee)}
          </div>
          <div className="text-xs text-slate-500 mt-1.5 flex items-center justify-between gap-2">
            <span>ആകെ യോഗങ്ങൾ: {monthMeetings.length}</span>
            {totalExcessCapped > 0 && (
              <span className="text-amber-700 bg-amber-50 border border-amber-200/70 px-2 py-0.5 rounded-full text-[10px] font-semibold">
                ₹{totalExcessCapped} സീലിംഗ്
              </span>
            )}
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-card transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">ബാങ്ക് അക്കൗണ്ടുകൾ</span>
            <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 ring-1 ring-amber-100">
              <Landmark className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900 mt-3">
            {totalBanksCount} ബാങ്കുകൾ
          </div>
          <p className="text-xs text-slate-500 mt-1.5">
            SBI, Kerala Gramin Bank, Canara Bank
          </p>
        </div>

      </div>

      {/* Bank Disbursement Breakdown */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-card">
        <div className="flex items-center justify-between gap-3 mb-5">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
              <Building2 className="w-4 h-4" />
            </div>
            <span>ബാങ്ക് തിരിച്ചുള്ള തുക കൈമാറ്റ ഷെഡ്യൂൾ (Bank-Wise Schedule)</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(bankDisbursement).map(([bankName, info]) => (
            <div
              key={bankName}
              className="group p-5 rounded-2xl border border-slate-200/80 bg-slate-50/70 hover:bg-white hover:border-emerald-200 hover:shadow-soft transition-all"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-slate-900 text-sm truncate">{bankName}</span>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white border border-slate-200/80 text-slate-600 font-semibold shrink-0">
                  {info.count} അംഗങ്ങൾ
                </span>
              </div>
              <div className="text-xl font-extrabold font-mono tabular-nums text-emerald-700 mt-3">
                {formatINR(info.total)}
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                ഡയറക്ട് NEFT / ട്രഷറി ബാങ്ക് ക്രഡിറ്റ് ലിസ്റ്റ്
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
