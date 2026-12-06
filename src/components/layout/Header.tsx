import React, { useState } from 'react';
import { Menu, Search, MapPin, Bell, RefreshCw, Globe } from 'lucide-react';
import { useAquaSense } from '../../context/AquaSenseContext';

interface HeaderProps {
  toggleSidebar: () => void;
  activePage: string;
  setActivePage: (p: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ toggleSidebar, activePage, setActivePage }) => {
  const { alerts, simulateTelemetry, isEnglish, toggleLanguage } = useAquaSense();
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = alerts.filter(a => !a.isResolved).length;

  const pageHeadings: Record<string, [string, string]> = {
    'dashboard': ['مركز التحكم والمراقبة الرئيسي', 'نظرة شاملة ولحظية على مؤشرات جودة المياه، التنبؤات، وحالة المضخات'],
    'ponds': ['إدارة أحواض المزرعة السمكية', 'إدارة تفاصيل ومواصفات الأحواض، قراءات الحساسات، والتحكم الفردي في كل حوض'],
    'water-quality': ['مراقبة جودة المياه والحساسات', 'متابعة دقيقة لقراءات DS18B20, pH, TDS, العكارة، والأكسجين الذائب الفعلي'],
    'ai-predictions': ['مركز التنبؤ بالذكاء الاصطناعي', 'التنبؤ الاستباقي بمستوى الأكسجين الذائب لتفادي نفوق الأسماك'],
    'smart-control': ['نظام التحكم الذكي في التهوية والمضخات', 'التحكم في مضخات الهواء، التبديل بين الوضع التلقائي واليدوي، وتأمين الأكسجين'],
    'alerts': ['مركز التنبيهات والإنذار المبكر', 'متابعة الحالات الطارئة، توقعات انخفاض الأكسجين، وانقطاع الحساسات'],
    'reports': ['التقارير والتحليلات البيئية والإنتاجية', 'استخراج تقارير دورية شاملة لحالة المياه، كفاءة الأكسجين، وسجلات التشغيل'],
    'settings': ['إعدادات المنصة وتهيئة الحساسات', 'تخصيص بيانات المزرعة، حدود التنبيهات، وحسابات المشرفين']
  };

  const currentHeading = pageHeadings[activePage] || ['AquaSense AI Platform', ''];

  return (
    <>
      {/* Demo Warning Banner */}
      <div className="bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-700 text-white px-4 py-2 text-xs md:text-sm font-medium flex items-center justify-between shadow-sm sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-amber-400 text-amber-950 uppercase tracking-wider">
            DEMO MODE – SIMULATED DATA
          </span>
          <span className="hidden md:inline text-teal-100">
            نموذج تجريبي أولي لمشروع التخرج | جميع القيم محاكاة للأغراض التعليمية ولا ترسل أوامر حقيقية للأجهزة.
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={toggleLanguage}
            className="bg-white/10 hover:bg-white/20 border border-white/25 px-2.5 py-1 rounded text-xs font-bold transition flex items-center gap-1"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{isEnglish ? 'العربية' : 'English'}</span>
          </button>
        </div>
      </div>

      {/* Main Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-9 z-30 px-6 py-3.5 flex items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-4 flex-1">
          <button 
            onClick={toggleSidebar} 
            className="text-slate-500 hover:text-navy-900 p-1.5 rounded-lg hover:bg-slate-100 transition lg:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div>
            <h1 className="text-lg md:text-xl font-bold text-navy-900">{currentHeading[0]}</h1>
            <p className="text-xs text-slate-500 hidden sm:block">{currentHeading[1]}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Farm Label */}
          <div className="hidden md:flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
            <MapPin className="w-3.5 h-3.5 text-teal-600" />
            <span className="text-xs font-semibold text-slate-700">مزرعة الدلتا النموذجية #1</span>
          </div>

          {/* Quick Simulate Trigger */}
          <button 
            onClick={simulateTelemetry} 
            title="تحديث القراءات ومحاكاة تغير لحظي للبيانات"
            className="hidden xl:flex items-center gap-1.5 text-xs font-semibold bg-teal-50 hover:bg-teal-100 text-teal-700 border border-teal-200 px-3 py-1.5 rounded-lg transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>محاكاة نبضة IoT</span>
          </button>

          {/* Notification Bell */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(prev => !prev)} 
              className="p-2 rounded-lg text-slate-600 hover:text-navy-900 hover:bg-slate-100 transition relative"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-white"></span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute left-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50">
                <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-navy-900">آخر التنبيهات المباشرة</span>
                  <button 
                    onClick={() => { setActivePage('alerts'); setShowNotifications(false); }} 
                    className="text-[11px] text-teal-600 hover:underline"
                  >
                    عرض الكل
                  </button>
                </div>
                <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 text-xs">
                  {alerts.slice(0, 3).map(a => (
                    <div 
                      key={a.id} 
                      onClick={() => { setActivePage('alerts'); setShowNotifications(false); }}
                      className="px-4 py-2.5 hover:bg-slate-50 transition cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-bold text-navy-900 truncate">{a.title}</span>
                        <span className="text-[10px] text-slate-400">{a.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 truncate">{a.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
};
