import React from 'react';
import { 
  CheckSquare, 
  FileSpreadsheet, 
  FileText,
  DollarSign, 
  Users, 
  Printer, 
  SlidersHorizontal, 
  ChevronLeft, 
  ChevronRight,
  ShieldCheck,
  RotateCcw,
  Database,
  RefreshCw,
  LogOut,
  X
} from 'lucide-react';
import { formatMonthYearMalayalam, formatINR } from '../utils/calculations';
import logoImg from '../assets/logo.png';

export default function Sidebar({
  activeTab,
  setActiveTab,
  selectedMonth,
  setSelectedMonth,
  onOpenSettings,
  onOpenSheetSync,
  sheetUrl,
  isSyncing,
  syncStatus,
  lastSyncTime,
  autoSyncEnabled,
  onToggleAutoSync,
  totalNetPayable,
  totalMeetingsCount,
  onResetData,
  currentUser,
  onLogout,
  membersCount = 24,
  isMobileOpen = false,
  onCloseMobile
}) {
  const handlePrevMonth = () => {
    const [year, month] = selectedMonth.split('-').map(Number);
    const date = new Date(year, month - 2, 1);
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    setSelectedMonth(`${y}-${m}`);
  };

  const handleNextMonth = () => {
    const [year, month] = selectedMonth.split('-').map(Number);
    const date = new Date(year, month, 1);
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    setSelectedMonth(`${y}-${m}`);
  };

  const isAdmin = currentUser?.role === 'admin';
  const isViewer = currentUser?.role === 'viewer';

  const menuItems = [
    {
      id: 'entry',
      title: 'ഹാജർ രേഖപ്പെടുത്തുക',
      subtitle: isViewer ? 'Attendance (View Only)' : 'Attendance Entry',
      icon: CheckSquare,
      badge: `${totalMeetingsCount} യോഗം`
    },
    {
      id: 'acquittance',
      title: 'അക്വിറ്റൻസ് റോൾ',
      subtitle: 'Acquittance Roll (Print)',
      icon: FileSpreadsheet
    },
    {
      id: 'reports',
      title: 'റിപ്പോർട്ടുകൾ',
      subtitle: 'Official Reports & Audit',
      icon: FileText
    },
    {
      id: 'payroll',
      title: 'സാമ്പത്തിക സംഗ്രഹം',
      subtitle: 'Financial Summary',
      icon: DollarSign
    },
    {
      id: 'members',
      title: `മെമ്പർമാർ (${membersCount})`,
      subtitle: 'Council Directory',
      icon: Users
    }
  ];

  if (isAdmin) {
    menuItems.push({
      id: 'users',
      title: 'ഉപയോക്താക്കൾ',
      subtitle: 'User Management & Roles',
      icon: ShieldCheck,
      badge: 'Admin'
    });
  }

  const getRoleMalayalam = (role) => {
    switch (role) {
      case 'admin': return 'അഡ്മിൻ (Admin)';
      case 'clerk': return 'ക്ലർക്ക് (Clerk)';
      case 'viewer': return 'വ്യൂവർ (Viewer)';
      default: return role || 'User';
    }
  };

  const handleNavClick = (id) => {
    setActiveTab(id);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-sm lg:hidden no-print"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 w-[290px] max-w-[85vw] bg-slate-950 text-white flex flex-col shrink-0 border-r border-white/10 h-screen no-print transition-transform duration-200 ease-out ${
          isMobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Subtle top ambient glow */}
        <div className="pointer-events-none absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-emerald-500/10 to-transparent" />

        {/* Brand & Panchayat Header */}
        <div className="relative p-5 border-b border-white/[0.08]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-white p-1 shadow-lg shadow-emerald-950/40 ring-1 ring-white/20 flex items-center justify-center shrink-0">
                <img 
                  src={logoImg} 
                  alt="Puduppady Grama Panchayat Emblem" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <h1 className="text-[14px] font-extrabold tracking-tight text-white leading-tight truncate">
                  പുതുപ്പാടി ഗ്രാമപഞ്ചായത്ത്
                </h1>
                <p className="text-[11px] text-emerald-400 font-medium tracking-wide mt-0.5">
                  Honorarium Portal
                </p>
              </div>
            </div>

            {onCloseMobile && (
              <button
                type="button"
                onClick={onCloseMobile}
                className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Current User Card */}
          {currentUser && (
            <div className="mt-4 bg-white/[0.05] hover:bg-white/[0.07] border border-white/[0.08] rounded-2xl p-2.5 flex items-center justify-between gap-2 transition">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white font-bold text-xs flex items-center justify-center shrink-0 uppercase shadow-sm">
                  {currentUser.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-100 truncate">{currentUser.name}</div>
                  <div className="text-[10px] text-emerald-400/90 font-medium truncate">
                    {getRoleMalayalam(currentUser.role)}
                  </div>
                </div>
              </div>

              <button
                onClick={onLogout}
                className="p-2 rounded-xl bg-white/[0.06] hover:bg-rose-500/20 hover:text-rose-300 text-slate-400 transition shrink-0 cursor-pointer"
                title="ലോഗൗട്ട് (Logout)"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Month Switcher */}
          <div className="mt-3 bg-white/[0.04] rounded-2xl p-2 border border-white/[0.08]">
            <div className="flex items-center justify-between gap-1">
              <button
                onClick={handlePrevMonth}
                title="മുമ്പത്തെ മാസം"
                className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="text-center px-1 min-w-0">
                <span className="block text-xs font-bold text-emerald-300 truncate">
                  {formatMonthYearMalayalam(selectedMonth)}
                </span>
                <input
                  type="month"
                  value={selectedMonth}
                  onChange={(e) => e.target.value && setSelectedMonth(e.target.value)}
                  className="bg-transparent text-[10px] text-slate-400 cursor-pointer focus:outline-none text-center mt-0.5"
                />
              </div>

              <button
                onClick={handleNextMonth}
                title="അടുത്ത മാസം"
                className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="relative flex-1 p-3 space-y-1 overflow-y-auto">
          <div className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold px-3 pt-1 pb-2">
            മെനു (Menu)
          </div>

          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`group relative w-full text-left px-3 py-2.5 rounded-2xl transition-all duration-150 flex items-center justify-between gap-2.5 cursor-pointer ${
                  isActive
                    ? 'bg-emerald-500/15 text-white ring-1 ring-emerald-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.05]'
                }`}
              >
                {/* Active left pill indicator */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-emerald-400" />
                )}

                <div className="flex items-center gap-3 min-w-0">
                  <div className={`p-2 rounded-xl shrink-0 transition ${
                    isActive
                      ? 'bg-emerald-500 text-slate-950 shadow-sm shadow-emerald-500/30'
                      : 'bg-white/[0.05] text-slate-400 group-hover:text-slate-200 group-hover:bg-white/[0.08]'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className={`text-xs truncate ${isActive ? 'font-bold text-white' : 'font-semibold'}`}>
                      {item.title}
                    </div>
                    <div className={`text-[10px] truncate ${isActive ? 'text-emerald-300/80' : 'text-slate-500'}`}>
                      {item.subtitle}
                    </div>
                  </div>
                </div>

                {item.badge && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-semibold shrink-0 ${
                    isActive
                      ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/30'
                      : 'bg-white/[0.06] text-slate-400'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer Section */}
        <div className="relative p-3.5 space-y-2.5 border-t border-white/[0.08] bg-slate-950/90">
          
          {/* Google Sheets Sync Status */}
          <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Database className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-[11px] font-semibold text-slate-200">Google Sheets</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 ring-1 ring-emerald-500/20">
                <span className={`w-1.5 h-1.5 rounded-full ${
                  isSyncing 
                    ? 'bg-amber-400 animate-ping' 
                    : sheetUrl 
                      ? 'bg-emerald-400' 
                      : 'bg-slate-500'
                }`} />
                <span className="text-[10px] font-semibold text-emerald-300">
                  {isSyncing ? 'Syncing' : 'Live'}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between mt-2 gap-2">
              <span className="text-[10px] text-slate-500 font-mono truncate">{lastSyncTime}</span>
              <button
                onClick={onOpenSheetSync}
                className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400 hover:text-emerald-300 transition cursor-pointer shrink-0"
              >
                <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
                <span>Sync</span>
              </button>
            </div>
          </div>

          {/* Monthly Outlay Card */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-emerald-600/20 via-emerald-900/20 to-slate-900/60 border border-emerald-500/20">
            <div className="flex items-center justify-between text-[10px] font-medium text-emerald-200/80 uppercase tracking-wider">
              <span>പ്രതിമാസ ആകെ തുക</span>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="text-xl font-black font-mono tabular-nums text-white mt-1 tracking-tight">
              {formatINR(totalNetPayable)}
            </div>
            <div className="text-[10px] text-emerald-200/60 mt-0.5">
              {membersCount} വാർഡ് അംഗങ്ങൾ • {totalMeetingsCount} യോഗം
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                handleNavClick('acquittance');
                setTimeout(() => window.print(), 200);
              }}
              className="py-2 px-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.06] text-slate-200 text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer"
              title="Print Acquittance Roll"
            >
              <Printer className="w-3.5 h-3.5 text-emerald-400" />
              <span>പ്രിന്റ്</span>
            </button>

            {isAdmin ? (
              <button
                onClick={onOpenSettings}
                className="py-2 px-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.06] text-slate-200 text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer"
                title="Statutory Settings"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-400" />
                <span>നിരക്കുകൾ</span>
              </button>
            ) : (
              <div className="py-2 px-2.5 rounded-xl bg-white/[0.03] text-slate-500 text-[10px] font-medium flex items-center justify-center">
                റീഡ് ഒൺലി
              </div>
            )}
          </div>

          {isAdmin && (
            <button
              onClick={onResetData}
              className="w-full text-center text-[10px] text-slate-500 hover:text-rose-400 py-1 flex items-center justify-center gap-1 transition cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>ഡാറ്റ റീസെറ്റ് ചെയ്യുക</span>
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
