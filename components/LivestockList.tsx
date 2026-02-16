
import React, { useState } from 'react';
import { Search, Filter, Plus, ChevronLeft, MoreVertical, ScanLine, X, Calendar, MapPin, Activity, Info, Tag } from 'lucide-react';
import { MOCK_ANIMALS } from '../constants';
import { Animal, AnimalStatus, AnimalType } from '../types';

const LivestockList: React.FC = () => {
  const [filterType, setFilterType] = useState<AnimalType | 'ALL'>('ALL');
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [isAddAnimalModalOpen, setIsAddAnimalModalOpen] = useState(false);

  const getTypeLabel = (type: AnimalType) => {
    switch(type) {
      case 'BOVIN': return 'بقر';
      case 'OVIN': return 'غنم';
      case 'CAPRIN': return 'ماعز';
      case 'CAMELIN': return 'إبل';
    }
  };

  const getStatusStyle = (status: AnimalStatus) => {
    switch(status) {
      case 'ACTIVE': return 'bg-emerald-500/10 text-emerald-500';
      case 'SOLD': return 'bg-blue-500/10 text-blue-500';
      case 'DECEASED': return 'bg-red-500/10 text-red-500';
      default: return 'bg-slate-500/10 text-slate-500';
    }
  };

  const getStatusLabel = (status: AnimalStatus) => {
    switch(status) {
      case 'ACTIVE': return 'نشط';
      case 'SOLD': return 'مباع';
      case 'DECEASED': return 'نافق';
      case 'DONATED': return 'منوح';
      case 'ZAKAT': return 'زكاة';
    }
  };

  const filteredAnimals = MOCK_ANIMALS.filter(a => filterType === 'ALL' || a.type === filterType);

  return (
    <div className="p-8 space-y-6 animate-in slide-in-from-left duration-500 relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">إدارة القطيع</h1>
          <p className="text-slate-500 text-sm">عرض وتحليل جميع رؤوس الماشية المسجلة</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 border border-slate-700 text-slate-300 rounded-xl hover:bg-slate-800 transition-colors">
            <ScanLine size={18} />
            <span>مسح NFC</span>
          </button>
          <button 
            onClick={() => setIsAddAnimalModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
          >
            <Plus size={18} />
            <span>إضافة رأس جديد</span>
          </button>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute right-3 top-2.5 text-slate-500" size={16} />
              <input 
                type="text" 
                placeholder="رقم NFC أو المعرف..." 
                className="bg-slate-950 border border-slate-700 text-slate-200 text-sm rounded-lg px-10 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 w-64 transition-all"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-slate-500" />
              <select 
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as any)}
                className="bg-slate-950 border border-slate-700 text-xs text-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500/30 outline-none"
              >
                <option value="ALL">جميع الأنواع</option>
                <option value="BOVIN">بقر</option>
                <option value="CAMELIN">إبل</option>
                <option value="OVIN">غنم</option>
                <option value="CAPRIN">ماعز</option>
              </select>
            </div>
          </div>
          <div className="text-xs text-slate-500">
            إجمالي النتائج: <span className="text-emerald-500 font-bold">{filteredAnimals.length}</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="bg-slate-950/50 border-b border-slate-800 text-slate-500 text-xs uppercase tracking-wider font-semibold">
                <th className="px-6 py-4">التعريف (NFC)</th>
                <th className="px-6 py-4">النوع</th>
                <th className="px-6 py-4">الجنس</th>
                <th className="px-6 py-4">العمر</th>
                <th className="px-6 py-4">الموقع</th>
                <th className="px-6 py-4">القيمة التقديرية</th>
                <th className="px-6 py-4">الحالة</th>
                <th className="px-6 py-4">الصحة</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredAnimals.map((animal) => (
                <tr 
                  key={animal.id} 
                  onClick={() => setSelectedAnimal(animal)}
                  className="hover:bg-slate-800/30 transition-colors group cursor-pointer"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform shadow-inner">
                        <ScanLine size={14} />
                      </div>
                      <span className="text-sm font-bold text-slate-200">{animal.nfcId}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-300 font-medium">
                    {getTypeLabel(animal.type)}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">
                    {animal.gender === 'FEMALE' ? 'أنثى' : 'ذكر'}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">
                    {new Date().getFullYear() - new Date(animal.birthDate).getFullYear()} سنوات
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">
                    {animal.location}
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-amber-500">
                    {animal.estimatedValue.toLocaleString()} MRU
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold shadow-sm ${getStatusStyle(animal.status)}`}>
                      {getStatusLabel(animal.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden shadow-inner">
                      <div 
                        className={`h-full rounded-full transition-all duration-1000 ${
                          animal.healthScore > 80 ? 'bg-emerald-500' : animal.healthScore > 50 ? 'bg-amber-500' : 'bg-red-500'
                        }`} 
                        style={{ width: `${animal.healthScore}%` }}
                      ></div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-slate-500 hover:text-white p-1 rounded-lg hover:bg-slate-700 transition-all">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Animal Modal */}
      {isAddAnimalModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-800 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">إضافة رأس ماشية جديد</h2>
              <button onClick={() => setIsAddAnimalModalOpen(false)} className="p-2 text-slate-400 hover:text-white rounded-lg">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setIsAddAnimalModalOpen(false); }} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-bold">رقم NFC</label>
                  <div className="relative">
                    <ScanLine size={16} className="absolute right-3 top-2.5 text-slate-600" />
                    <input placeholder="NFC-XXXX" className="w-full bg-slate-950 border border-slate-800 rounded-xl pr-10 pl-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500/50 outline-none" required />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-bold">النوع</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500/50 outline-none">
                    <option value="BOVIN">بقر</option>
                    <option value="CAMELIN">إبل</option>
                    <option value="OVIN">غنم</option>
                    <option value="CAPRIN">ماعز</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-bold">الجنس</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500/50 outline-none">
                    <option value="FEMALE">أنثى</option>
                    <option value="MALE">ذكر</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-bold">تاريخ الميلاد</label>
                  <input type="date" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500/50 outline-none" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-slate-400 font-bold">الموقع / الحظيرة</label>
                <div className="relative">
                  <MapPin size={16} className="absolute right-3 top-2.5 text-slate-600" />
                  <input placeholder="حدد مكان الحيوان" className="w-full bg-slate-950 border border-slate-800 rounded-xl pr-10 pl-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500/50 outline-none" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-bold">القيمة التقديرية (MRU)</label>
                  <input type="number" placeholder="0.00" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500/50 outline-none" />
                </div>
                <div className="space-y-1">
                   <label className="text-xs text-slate-400 font-bold">الأم (اختياري)</label>
                   <input placeholder="NFC الأم" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500/50 outline-none" />
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button type="submit" className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20 transition-all">
                  إضافة للقطيع
                </button>
                <button type="button" onClick={() => setIsAddAnimalModalOpen(false)} className="flex-1 py-3 bg-slate-800 text-slate-400 font-bold rounded-xl transition-all">
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selectedAnimal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                    <ScanLine size={24} />
                 </div>
                 <div>
                    <h2 className="text-xl font-bold text-white">بطاقة تعريف الحيوان</h2>
                    <p className="text-sm text-slate-500">المعرف: {selectedAnimal.nfcId}</p>
                 </div>
              </div>
              <button 
                onClick={() => setSelectedAnimal(null)}
                className="p-2 text-slate-500 hover:text-white hover:bg-slate-800 rounded-xl transition-all"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Info size={14} />
                    المعلومات الأساسية
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                      <p className="text-xs text-slate-500 mb-1">النوع</p>
                      <p className="font-bold text-white">{getTypeLabel(selectedAnimal.type)}</p>
                    </div>
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                      <p className="text-xs text-slate-500 mb-1">الجنس</p>
                      <p className="font-bold text-white">{selectedAnimal.gender === 'FEMALE' ? 'أنثى' : 'ذكر'}</p>
                    </div>
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                      <p className="text-xs text-slate-500 mb-1">تاريخ الميلاد</p>
                      <p className="font-bold text-white">{selectedAnimal.birthDate}</p>
                    </div>
                    <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                      <p className="text-xs text-slate-500 mb-1">الحالة</p>
                      <p className={`font-bold ${getStatusStyle(selectedAnimal.status).split(' ')[1]}`}>
                        {getStatusLabel(selectedAnimal.status)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                   <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Activity size={14} />
                    الحالة الصحية
                  </h3>
                  <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
                    <div className="flex justify-between items-center mb-2">
                       <span className="text-sm text-slate-400">مؤشر الصحة العام</span>
                       <span className="text-sm font-bold text-emerald-500">{selectedAnimal.healthScore}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                       <div className="h-full bg-emerald-500" style={{ width: `${selectedAnimal.healthScore}%` }}></div>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-3">آخر فحص بيطري: 24 أبريل 2024</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <MapPin size={14} />
                    التتبع الجغرافي
                  </h3>
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-500 mb-1">المنطقة الحالية</p>
                      <p className="font-bold text-white">{selectedAnimal.location}</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center">
                      <MapPin size={20} />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                   <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Activity size={14} />
                    سجل الفعاليات
                  </h3>
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-4">
                    {[
                      { date: '2024-05-10', event: 'مسح دوري', desc: 'الحالة مستقرة' },
                      { date: '2024-04-15', event: 'تلقيح', desc: 'حمى الوادي المتصدع' },
                    ].map((log, i) => (
                      <div key={i} className="flex gap-3 border-r-2 border-slate-800 pr-4 relative">
                        <div className="absolute -right-[5px] top-1 w-2 h-2 rounded-full bg-slate-700"></div>
                        <div>
                          <p className="text-xs font-bold text-slate-300">{log.event}</p>
                          <p className="text-[10px] text-slate-500">{log.date} • {log.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="pt-4">
                  <button className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl transition-all shadow-lg shadow-emerald-500/20">
                    تعديل البيانات
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LivestockList;
