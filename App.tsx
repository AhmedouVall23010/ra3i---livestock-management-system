import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardHome from './components/DashboardHome';
import LivestockList from './components/LivestockList';
import ZakatModule from './components/ZakatModule';
import FinanceView from './components/FinanceView';
import { X, Calendar, MapPin, Camera, User, DollarSign } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <DashboardHome />;
      case 'herd': return <LivestockList />;
      case 'zakat': return <ZakatModule />;
      case 'finance': return <FinanceView />;
      default: return <DashboardHome />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-200 font-['Cairo']" dir="rtl">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 mr-64">
        <Header 
          totalAnimals={180} 
          totalBalance={2385000} 
          ownerName="محمد محمود ولد أحمد"
        />
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>

      {/* Floating Action Button for Events */}
      <div className="fixed bottom-8 left-8 z-20">
        <button 
          onClick={() => setIsEventModalOpen(true)}
          className="w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-2xl shadow-emerald-500/40 hover:scale-110 transition-transform active:scale-95 group relative"
        >
          <span className="absolute -top-12 right-0 bg-slate-900 border border-slate-700 text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            تسجيل حدث جديد
          </span>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
        </button>
      </div>

      {/* New Event Modal */}
      {isEventModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-800 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">تسجيل حدث جديد</h2>
              <button onClick={() => setIsEventModalOpen(false)} className="p-2 text-slate-400 hover:text-white rounded-lg">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setIsEventModalOpen(false); }} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-bold">نوع الحدث</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all">
                    <option>ولادة</option>
                    <option>وفاة</option>
                    <option>بيع</option>
                    <option>صدقة / منحة</option>
                    <option>زكاة</option>
                    <option>علاج / تلقيح</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-bold">التاريخ</label>
                  <div className="relative">
                    <input type="date" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all" />
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-400 font-bold">الموقع</label>
                <div className="relative">
                  <MapPin size={16} className="absolute right-3 top-2.5 text-slate-600" />
                  <input placeholder="مثال: حظيرة رقم 2" className="w-full bg-slate-950 border border-slate-800 rounded-xl pr-10 pl-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-400 font-bold">المسؤول</label>
                <div className="relative">
                  <User size={16} className="absolute right-3 top-2.5 text-slate-600" />
                  <input placeholder="اسم الراعي المسؤول" className="w-full bg-slate-950 border border-slate-800 rounded-xl pr-10 pl-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-400 font-bold">المبلغ (اختياري - MRU)</label>
                <div className="relative">
                  <DollarSign size={16} className="absolute right-3 top-2.5 text-slate-600" />
                  <input type="number" placeholder="0.00" className="w-full bg-slate-950 border border-slate-800 rounded-xl pr-10 pl-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all" />
                </div>
              </div>

              <button type="button" className="w-full py-4 bg-slate-800 border border-slate-700 rounded-xl flex items-center justify-center gap-2 text-slate-300 hover:text-white hover:border-slate-600 transition-all">
                <Camera size={18} />
                <span className="text-sm font-bold">إرفاق صورة للحدث</span>
              </button>

              <div className="pt-4 flex gap-3">
                <button type="submit" className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20 transition-all">
                  حفظ الحدث
                </button>
                <button type="button" onClick={() => setIsEventModalOpen(false)} className="flex-1 py-3 bg-slate-800 text-slate-400 font-bold rounded-xl transition-all">
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;