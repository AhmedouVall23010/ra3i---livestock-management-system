import React from 'react';
import { HeartHandshake, History, Info, AlertCircle, Clock, CheckCircle2 } from 'lucide-react';

const ZakatModule: React.FC = () => {
  const zakatStatus = {
    eligible: true,
    countdown: 15, // days
    totalEligible: 85,
    toGive: [
      { type: 'إبل', count: 30, amount: 'ناقة واحدة (بنت مخاض)' },
      { type: 'بقر', count: 45, amount: 'تبيع أو تبيعة' },
      { type: 'غنم', count: 120, amount: 'شاة واحدة' },
    ],
    estimatedValue: 450000, // Updated estimated MRU based on typical zakat values
  };

  return (
    <div className="p-8 space-y-8 animate-in zoom-in duration-500">
      <div className="bg-emerald-900/20 border border-emerald-500/20 rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 opacity-5">
           <HeartHandshake size={300} className="text-emerald-500" />
        </div>
        
        <div className="max-w-3xl relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-emerald-500/20">
              <HeartHandshake size={32} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white mb-1">ركن الزكاة</h1>
              <p className="text-emerald-200/60">حساب آلي دقيق لزكاة الأنعام حسب الشريعة الإسلامية</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="bg-emerald-950/40 border border-emerald-500/20 p-6 rounded-2xl">
              <div className="flex items-center gap-2 text-emerald-400 mb-2">
                <Clock size={18} />
                <span className="text-sm font-bold uppercase tracking-wider">الحالة الحالية</span>
              </div>
              <p className="text-2xl font-bold text-white">باقي {zakatStatus.countdown} يوماً</p>
              <p className="text-sm text-emerald-200/50 mt-1">لاكتمال الحول وبلوغ النصاب</p>
            </div>

            <div className="bg-emerald-950/40 border border-emerald-500/20 p-6 rounded-2xl">
              <div className="flex items-center gap-2 text-emerald-400 mb-2">
                <Info size={18} />
                <span className="text-sm font-bold uppercase tracking-wider">القيمة الإجمالية التقديرية</span>
              </div>
              <p className="text-2xl font-bold text-white">{zakatStatus.estimatedValue.toLocaleString()} MRU</p>
              <p className="text-sm text-emerald-200/50 mt-1">في حال الرغبة في الدفع نقداً (حسب الرأي الفقهي المعمول به)</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="text-emerald-500" />
            ما يجب إخراجه للفقراء والمساكين
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {zakatStatus.toGive.map((item, i) => (
              <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center justify-between hover:border-emerald-500/30 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                    <span className="font-bold">{item.type[0]}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{item.type}</h3>
                    <p className="text-xs text-slate-500">إجمالي النصاب: {item.count} رأس</p>
                  </div>
                </div>
                <div className="text-left">
                   <p className="font-bold text-emerald-500">{item.amount}</p>
                   <p className="text-[10px] text-slate-500 mt-1">بناءً على الشريعة</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <History className="text-amber-500" />
            سجل الصدقات والزكاة
          </h2>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
             {[
               { date: '2023-05-20', label: 'زكاة سنوية (بقر)', amount: '1 تبيع' },
               { date: '2023-01-10', label: 'صدقة طوعية (غنم)', amount: '2 شاة' },
               { date: '2022-05-15', label: 'زكاة سنوية (إبل)', amount: 'ناقة واحدة' },
             ].map((log, i) => (
               <div key={i} className="flex justify-between items-center py-3 border-b border-slate-800 last:border-0">
                 <div>
                   <p className="text-sm font-medium text-slate-200">{log.label}</p>
                   <p className="text-[10px] text-slate-500">{log.date}</p>
                 </div>
                 <p className="text-sm font-bold text-emerald-500">{log.amount}</p>
               </div>
             ))}
             <button className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium rounded-xl transition-all">
               عرض السجل الكامل
             </button>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-2xl flex items-start gap-3">
             <AlertCircle className="text-amber-500 mt-1" size={18} />
             <div>
               <p className="text-sm font-bold text-amber-500 mb-1">ملاحظة هامة</p>
               <p className="text-xs text-amber-200/70 leading-relaxed">
                 هذا الحساب هو تقدير تقني لمساعدتك. يرجى دائماً استشارة عالم دين أو الجهة المسؤولة عن الزكاة للتأكد من التفاصيل الفقهية.
               </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZakatModule;