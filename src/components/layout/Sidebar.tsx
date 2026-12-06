import React from 'react';
import { 
  LayoutDashboard, 
  Grid, 
  Droplet, 
  Cpu, 
  Fan, 
  Bell, 
  FileBarChart, 
  Settings, 
  Waves 
} from 'lucide-react';
import { useAquaSense } from '../../context/AquaSenseContext';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  isOpen: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage, isOpen }) => {
  const { ponds, alerts } = useAquaSense();
  const unreadAlerts = alerts.filter(a => !a.isResolved).length;

  const navItems = [
    { id: 'dashboard', label: '1. الرئيسية (Dashboard)', icon: LayoutDashboard, badge: null },
    { id: 'ponds', label: '2. إدارة الأحواض (Ponds)', icon: Grid, badge: `${ponds.length}` },
    { id: 'water-quality', label: '3. جودة المياه (Water Quality)', icon: Droplet, badge: null },
    { id: 'ai-predictions', label: '4. التنبؤ بالذكاء الاصطناعي', icon: Cpu, badge: 'ML' },
    { id: 'smart-control', label: '5. التحكم الذكي (Smart Control)', icon: Fan, badge: 'Live' },
    { id: 'alerts', label: '6. التنبيهات (Alerts)', icon: Bell, badge: unreadAlerts > 0 ? `${unreadAlerts}` : null, isAlert: true },
    { id: 'reports', label: '7. التقارير والتحليلات', icon: FileBarChart, badge: null },
    { id: 'settings', label: '8. الإعدادات (Settings)', icon: Settings, badge: null },
  ];

  return (
    <aside className={`w-72 bg-navy-900 text-slate-300 flex flex-col justify-between shrink-0 transition-all duration-300 z-40 shadow-xl ${isOpen ? 'block' : 'hidden lg:flex'}`}>
      <div>
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
              <Waves className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold text-white tracking-tight">AquaSense</span>
                <span className="text-xs font-black bg-teal-500 text-white px-1.5 py-0.5 rounded uppercase">AI</span>
              </div>
              <p className="text-[11px] text-teal-400 font-medium">Smart Aquaculture Platform</p>
            </div>
          </div>
          <div className="mt-3 px-2.5 py-1.5 bg-slate-800/60 rounded-lg border border-slate-700/60 text-[11px] text-slate-300">
            <span className="text-teal-400 font-bold">الشعار:</span> استزراع سمكي أذكى، أسماك أكثر صحة، وقرارات أفضل.
          </div>
        </div>

        {/* Navigation Items */}
        <div className="px-3 py-4">
          <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">القائمة الرئيسية</p>
          <nav className="space-y-1">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActivePage(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                    isActive 
                      ? 'text-white bg-teal-600/90 shadow-sm' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-teal-200' : 'text-teal-400'}`} />
                  <span className="truncate">{item.label}</span>
                  {item.badge && (
                    <span className={`mr-auto text-xs px-2 py-0.5 rounded-full font-bold ${
                      item.isAlert 
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' 
                        : 'bg-slate-800 text-teal-400'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* User Footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/40">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-teal-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
            م.أ
          </div>
          <div className="overflow-hidden">
            <h4 className="text-xs font-bold text-white truncate">م. أحمد المنصوري</h4>
            <p className="text-[11px] text-teal-400 truncate">مشرف مزرعة الدلتا الذكية</p>
          </div>
        </div>
        <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500">
          <span>AquaSense v1.2 Prototype</span>
          <span className="text-teal-400 font-semibold">Ready for Review</span>
        </div>
      </div>
    </aside>
  );
};
