
import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight,
  Download,
  Calendar
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { MOCK_TRANSACTIONS } from '../constants';

const financeData = [
  { month: 'يناير', income: 45000, expense: 32000 },
  { month: 'فبراير', income: 52000, expense: 28000 },
  { month: 'مارس', income: 48000, expense: 41000 },
  { month: 'أبريل', income: 61000, expense: 35000 },
  { month: 'مايو', income: 85000, expense: 42000 },
];

const FinanceView: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
       <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">إدارة الشؤون المالية</h1>
            <p className="text-slate-500 text-sm">تتبع المداخيل، المصاريف، والأرباح التشغيلية</p>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 border border-slate-700 text-slate-300 rounded-xl hover:bg-slate-800 transition-colors">
            <Download size={18} />
            <span>تصدير التقرير المالي</span>
          </button>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
             <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl">
                  <TrendingUp size={24} />
                </div>
                <div className="flex items-center text-emerald-500 text-xs font-bold">
                   <ArrowUpRight size={14} />
                   <span>+22%</span>
                </div>
             </div>
             <p className="text-slate-400 text-xs font-medium">إجمالي المداخيل (هذا الشهر)</p>
             <h3 className="text-2xl font-bold text-white mt-1">125,400 MRU</h3>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
             <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-red-500/10 text-red-500 rounded-xl">
                  <TrendingDown size={24} />
                </div>
                <div className="flex items-center text-red-500 text-xs font-bold">
                   <ArrowUpRight size={14} />
                   <span>+5%</span>
                </div>
             </div>
             <p className="text-slate-400 text-xs font-medium">إجمالي المصاريف (هذا الشهر)</p>
             <h3 className="text-2xl font-bold text-white mt-1">42,600 MRU</h3>
          </div>

          <div className="bg-emerald-500 p-6 rounded-2xl shadow-lg shadow-emerald-500/20">
             <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 text-white rounded-xl">
                  <DollarSign size={24} />
                </div>
             </div>
             <p className="text-emerald-100 text-xs font-medium">صافي الربح التقديري</p>
             <h3 className="text-2xl font-bold text-white mt-1">82,800 MRU</h3>
          </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
             <div className="flex items-center justify-between mb-8">
                <h2 className="text-lg font-bold text-white">التدفقات المالية الشهرية</h2>
                <div className="flex gap-4">
                   <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                      <span className="text-[10px] text-slate-400">مداخيل</span>
                   </div>
                   <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                      <span className="text-[10px] text-slate-400">مصاريف</span>
                   </div>
                </div>
             </div>
             <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={financeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      cursor={{ fill: '#1e293b', opacity: 0.4 }}
                      contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                    />
                    <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
                    <Bar dataKey="expense" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
             </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
             <h2 className="text-lg font-bold text-white mb-6">آخر المعاملات المالية</h2>
             <div className="space-y-4">
                {MOCK_TRANSACTIONS.map((t) => (
                  <div key={t.id} className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-xl hover:bg-slate-800/50 transition-all">
                     <div className="flex items-center gap-4">
                        <div className={`p-2.5 rounded-lg ${t.type === 'INCOME' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                           {t.type === 'INCOME' ? <ArrowUpRight size={20} /> : <ArrowDownRight size={20} />}
                        </div>
                        <div>
                           <p className="text-sm font-bold text-slate-200">{t.description}</p>
                           <p className="text-[10px] text-slate-500">{t.date} • {t.category}</p>
                        </div>
                     </div>
                     <p className={`font-bold ${t.type === 'INCOME' ? 'text-emerald-500' : 'text-red-500'}`}>
                        {t.type === 'INCOME' ? '+' : '-'}{t.amount.toLocaleString()} MRU
                     </p>
                  </div>
                ))}
             </div>
             <button className="w-full mt-6 py-3 border border-slate-800 text-slate-400 text-sm font-medium rounded-xl hover:bg-slate-800 hover:text-white transition-all">
               عرض جميع المعاملات
             </button>
          </div>
       </div>
    </div>
  );
};

export default FinanceView;
