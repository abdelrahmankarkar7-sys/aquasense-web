import React, { useState } from 'react';
import { AquaSenseProvider } from './context/AquaSenseContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';

export const App: React.FC = () => {
  const [activePage, setActivePage] = useState<string>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  return (
    <AquaSenseProvider>
      <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-cairo">
        <Header 
          activePage={activePage} 
          setActivePage={setActivePage} 
          toggleSidebar={() => setSidebarOpen(prev => !prev)} 
        />
        <div className="flex flex-1">
          <Sidebar 
            activePage={activePage} 
            setActivePage={(p) => { setActivePage(p); setSidebarOpen(false); }} 
            isOpen={sidebarOpen} 
          />
          <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full">
            {/* The standalone index.html provides the single-bundle live runner, while this Vite React SPA provides the modular React component codebase */}
            <div className="glass-card rounded-2xl p-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-teal-500/10 text-teal-600 flex items-center justify-center mx-auto text-2xl font-black">
                AS
              </div>
              <h2 className="text-2xl font-bold text-navy-900">AquaSense AI Modular Architecture</h2>
              <p className="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
                تم تجهيز هذا المشروع في مسارين متكاملين لمشروع التخرج:
                نسخة الويب التفاعلية الفورية الشاملة (<code className="bg-slate-100 text-teal-700 px-2 py-0.5 rounded font-mono">index.html</code>)
                والهيكلية البرمجية المقسمة (<code className="bg-slate-100 text-purple-700 px-2 py-0.5 rounded font-mono">Vite + React + TypeScript</code>).
              </p>
              <div className="flex items-center justify-center gap-3 pt-2">
                <a 
                  href="../index.html" 
                  className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-sm transition"
                >
                  فتح النسخة التفاعلية الكاملة (Live Standalone App)
                </a>
              </div>
            </div>
          </main>
        </div>
      </div>
    </AquaSenseProvider>
  );
};
export default App;
