
import React from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  LogOut, 
  CircleDot,
  PieChart,
  Wallet,
  Bell,
  HeartHandshake
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'home', label: 'الرئيسية', icon: LayoutDashboard },
    { id: 'herd', label: 'إدارة القطيع', icon: CircleDot },
    { id: 'stats', label: 'الإحصائيات', icon: PieChart },
    { id: 'finance', label: 'المالية', icon: Wallet },
    { id: 'zakat', label: 'ركن الزكاة', icon: HeartHandshake },
    { id: 'alerts', label: 'التنبيهات', icon: Bell },
  ];

  return (
    <div className="w-64 h-full bg-slate-900 border-l border-slate-800 flex flex-col fixed right-0 top-0">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <span className="text-white font-bold text-xl">R</span>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">راعي</h1>
            <p className="text-xs text-slate-400">نظام إدارة المواشي</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              activeTab === item.id
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-lg shadow-emerald-500/5'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800 space-y-2">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 transition-colors">
          <Settings size={20} />
          <span>الإعدادات</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-colors">
          <LogOut size={20} />
          <span>تسجيل الخروج</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
