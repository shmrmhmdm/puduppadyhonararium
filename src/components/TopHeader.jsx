import React from 'react';
import { 
  Printer, 
  Calendar,
  Menu
} from 'lucide-react';
import { formatMonthYearMalayalam } from '../utils/calculations';

export default function TopHeader({ activeTab, selectedMonth, onPrint, onOpenMobileMenu }) {
  const titles = {
    entry: {
      title: 'ഹാജർ രേഖപ്പെടുത്തുക',
      subtitle: 'Attendance Entry',
      desc: 'ഭരണസമിതി / സ്ഥിരംസമിതി യോഗ തീയതികൾ ചേർത്ത് അംഗങ്ങളുടെ ഹാജർ രേഖപ്പെടുത്തുക'
    },
    acquittance: {
      title: 'അക്വിറ്റൻസ് റോൾ',
      subtitle: 'Monthly Acquittance Roll',
      desc: 'ഓണറേറിയം, സിറ്റിംഗ് ഫീസ്, ബാങ്ക് അക്കൗണ്ട് വിവരങ്ങളും ഔദ്യോഗിക ഗവൺമെന്റ് റോൾ'
    },
    reports: {
      title: 'ഔദ്യോഗിക റിപ്പോർട്ടുകൾ',
      subtitle: 'Official Reports & Audit',
      desc: 'തീയതി തിരിച്ചുള്ള ഹാജർ ഓഡിറ്റ്, ബാങ്ക് ട്രാൻസ്ഫർ അഡ്വൈസ്, സ്റ്റാൻഡിംഗ് കമ്മിറ്റി റിപ്പോർട്ടുകൾ'
    },
    payroll: {
      title: 'സാമ്പത്തിക ബാധ്യതാ സംഗ്രഹം',
      subtitle: 'Financial Summary',
      desc: 'ആകെ വിതരണം ചെയ്യേണ്ട തുകയും ബാങ്ക് തിരിച്ചുള്ള കണക്കുകളും'
    },
    members: {
      title: 'ഭരണസമിതി അംഗങ്ങളുടെ ഡയറക്ടറി',
      subtitle: 'Council Directory',
      desc: 'പുതുപ്പാടി പഞ്ചായത്തിലെ വാർഡ് മെമ്പർമാരുടെ വിവരങ്ങൾ'
    },
    users: {
      title: 'ഉപയോക്താക്കൾ & അനുമതികൾ',
      subtitle: 'User Management & Roles',
      desc: 'പുതിയ ഉപയോക്താക്കളെ ചേർക്കാനും അഡ്മിൻ, ക്ലർക്ക്, വ്യൂവർ റോളുകൾ നിയന്ത്രിക്കാനും'
    }
  };

  const current = titles[activeTab] || titles.entry;

  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/70 px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0 no-print">
      <div className="flex items-start sm:items-center gap-3 min-w-0">
        {onOpenMobileMenu && (
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="lg:hidden mt-0.5 sm:mt-0 p-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 border border-slate-200/80 transition cursor-pointer shrink-0"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 truncate">
              {current.title}
            </h2>
            <span className="hidden sm:inline-flex items-center text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 border border-slate-200/70">
              {current.subtitle}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5 truncate">
            {current.desc}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0 pl-12 sm:pl-0">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50/80 border border-emerald-200/70 text-xs font-semibold text-emerald-800">
          <Calendar className="w-3.5 h-3.5 text-emerald-600" />
          <span>{formatMonthYearMalayalam(selectedMonth)}</span>
        </div>

        {(activeTab === 'acquittance' || activeTab === 'reports') && (
          <button
            onClick={onPrint}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-slate-900 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm hover:shadow transition cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>പ്രിന്റ് ചെയ്യുക</span>
          </button>
        )}
      </div>
    </header>
  );
}
