import React from 'react';
import { 
  Users, 
  TrendingUp, 
  Skull, 
  Activity, 
  Baby, 
  AlertTriangle,
  Wallet,
  ArrowUpRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { MOCK_ALERTS } from '../constants';

const dataGrowth = [
  { month: 'يناير', total: 120 },
  { month: 'فبراير', total: 125 },
  { month: 'مارس', total: 140 },
  { month: 'أبريل', total: 138 },
  { month: 'مايو', total: 155 },
  { month: 'يونيو', total: 168 },
];

const dataDist = [
  { name: 'بقر', value: 45, color: '#10b981' },
  { name: 'إبل', value: 30, color: '#f59e0b' },
  { name: 'غنم', value: 80, color: '#3b82f6' },
  { name: 'ماعز', value: 25, color: '#a855f7' },
];

const DashboardHome: React.FC = () => {
  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'إجمالي القطيع', value: '180', sub: '+12% هذا الشهر', icon: Users, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { label: 'مواليد جدد', value: '14', sub: 'في الـ 30 يوم الأخيرة', icon: Baby, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'حالات النفوق', value: '2', sub: '-50% عن الشهر الماضي', icon: Skull, color: 'text-red-500', bg: 'bg-red-500/10' },
          { label: 'معدل الخصوبة', value: '88%', sub: 'أداء ممتاز للقطيع', icon: Activity, color: 'text-purple-500', bg: 'bg-purple-500/10' },
        ].map((stat, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-sm hover:border-slate-700 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <TrendingUp size={16} className="text-emerald-500" />
            </div>
            <h3 className="text-slate-400 text-sm font-medium">{stat.label}</h3>
            <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
            <p className="text-xs text-slate-500 mt-2">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-bold text-white">تطور القطيع السنوي</h2>
            <select className="bg-slate-800 border-none text-xs text-slate-300 rounded-lg px-3 py-1.5 focus:ring-1 focus:ring-emerald-500">
              <option>آخر 12 شهر</option>
              <option>آخر 6 أشهر</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dataGrowth}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                  itemStyle={{ color: '#10b981' }}
                />
                <Area type="monotone" dataKey="total" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Replacement Financial Highlights Card */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col space-y-6">
          <div className="flex items-center gap-2 text-white">
            <Wallet size={20} className="text-emerald-500" />
            <h2 className="font-bold text-lg">لمحة مالية</h2>
          </div>
          
          <div className="space-y-4">
             <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <p className="text-xs text-slate-500 mb-1">صافي القيمة السوقية للقطيع</p>
                <div className="flex items-baseline gap-2">
                   <p className="text-xl font-bold text-white">2,385,000</p>
                   <p className="text-[10px] text-slate-400">MRU</p>
                </div>
             </div>
             <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                <p className="text-xs text-slate-500 mb-1">أرباح المبيعات (هذا العام)</p>
                <div className="flex items-center justify-between">
                   <div className="flex items-baseline gap-2">
                      <p className="text-xl font-bold text-emerald-500">340,500</p>
                      <p className="text-[10px] text-slate-400">MRU</p>
                   </div>
                   <div className="text-emerald-500 flex items-center gap-0.5 text-xs font-bold">
                      <ArrowUpRight size={14} />
                      <span>15%</span>
                   </div>
                </div>
             </div>
          </div>

          <div className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/10 mt-auto">
             <p className="text-xs text-emerald-200/80 leading-relaxed italic">
               "الاستثمار في الأعلاف الجيدة خلال هذا الشهر قد يقلل من تكاليف البيطرة بنسبة 20% لاحقاً."
             </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Alerts Section */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
          <h2 className="text-lg font-bold text-white mb-6">تنبيهات عاجلة</h2>
          <div className="space-y-4">
            {MOCK_ALERTS.map((alert) => (
              <div key={alert.id} className="flex items-start gap-4 p-4 rounded-xl bg-slate-950 border border-slate-800">
                <div className={`p-2 rounded-lg ${
                  alert.severity === 'HIGH' ? 'text-red-500 bg-red-500/10' : 
                  alert.severity === 'MEDIUM' ? 'text-amber-500 bg-amber-500/10' : 'text-blue-500 bg-blue-500/10'
                }`}>
                  <AlertTriangle size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="font-bold text-slate-200 text-sm">{alert.title}</h4>
                    <span className="text-[10px] text-slate-500">{alert.date}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{alert.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Distribution Chart */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
           <h2 className="text-lg font-bold text-white mb-6">توزيع أنواع القطيع</h2>
           <div className="h-[250px] w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dataDist}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {dataDist.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-3 pr-8">
                {dataDist.map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-xs text-slate-300 font-medium">{item.name}:</span>
                    <span className="text-xs text-slate-500">{item.value}%</span>
                  </div>
                ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;