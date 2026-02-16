
import React from 'react';
import { Bell, Search, Calendar, Landmark } from 'lucide-react';

interface HeaderProps {
  totalAnimals: number;
  totalBalance: number;
  ownerName: string;
}

const Header: React.FC<HeaderProps> = ({ totalAnimals, totalBalance, ownerName }) => {
  return (
    <header className="h-20 border-b border-slate-800 bg-slate-950/50 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-6">
        <div className="relative group">
          <input 
            type="text" 
            placeholder="البحث برقم NFC..."
            className="bg-slate-900 border border-slate-700 text-slate-200 rounded-full px-12 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 w-64 transition-all"
          />
          <Search className="absolute right-4 top-2.5 text-slate-500" size={18} />
        </div>

        <div className="flex items-center gap-4 border-r border-slate-800 pr-6 mr-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-sm font-semibold text-slate-300">{totalAnimals} رأس</span>
          </div>
          <div className="flex items-center gap-2">
            <Landmark size={16} className="text-amber-500" />
            <span className="text-sm font-bold text-amber-500">{totalBalance.toLocaleString()} MRU</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 text-slate-400 hover:text-slate-200 bg-slate-900 rounded-full border border-slate-800">
          <Bell size={20} />
          <span className="absolute top-1 left-1 w-2.5 h-2.5 bg-red-500 border-2 border-slate-950 rounded-full"></span>
        </button>
        
        <div className="flex items-center gap-3">
          <div className="text-left text-right">
            <p className="text-sm font-bold text-white">{ownerName}</p>
            <p className="text-xs text-slate-500">منمي معتمد - الترارزة</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center overflow-hidden">
             <img src="https://picsum.photos/seed/user1/100" alt="Avatar" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
