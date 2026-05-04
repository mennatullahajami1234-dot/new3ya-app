"use client";
import React from 'react';

export default function Lessonone() {
  return (
    <div className="min-h-screen bg-white text-right pb-24 font-sans selection:bg-blue-100 selection:text-blue-900" dir="rtl">
      {/* ProgressBar Header - مؤشر التقدم العلوي */}
      <div className="sticky top-0 bg-white/90 backdrop-blur-md shadow-sm z-50 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 bg-blue-600 rounded-full animate-pulse"></span>
            <span className="font-black text-slate-800">الدرس الأول: النمو السكاني في أفريقيا</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-slate-400">تقدم الدرس</span>
            <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="w-1/4 h-full bg-blue-600 rounded-full transition-all duration-1000 ease-out"></div>
            </div>
          </div>
        </div>
      </div>
    

      <article className="max-w-4xl mx-auto px-6 pt-16 space-y-24">
        
        {/* Section 1: Population Growth - قسم النمو السكاني */}
        <section className="scroll-mt-24">
          <h2 className="text-4xl font-black text-slate-900 mb-8 border-r-8 border-blue-600 pr-4 leading-tight">
            أولاً: النمو السكاني في قارة أفريقيا
          </h2>
          
          <div className="relative overflow-hidden bg-linear-to-br from-blue-600 to-indigo-700 p-10 rounded-[3rem] mb-12 shadow-2xl shadow-blue-100">
            <div className="relative z-10">
              <p className="text-2xl md:text-3xl leading-relaxed text-white font-medium">
                بلغ عدد سكان قارتنا الأفريقية نحو <strong className="text-amber-300">1.5 مليار نسمة عام 2023م</strong>، وهو ما يمثل حوالي خمس سكان العالم.
              </p>
              <p className="mt-4 text-blue-100 text-lg italic">
                من المتوقع أن يصل العدد إلى 2.4 مليار نسمة بحلول عام 2050م.
              </p>
            </div>
            <div className="absolute -bottom-10 -left-10 text-white/10 text-9xl font-black select-none">2023</div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { rank: 1, name: "نيجيريا", desc: "الأولى أفريقياً", color: "border-blue-500", emoji: "🇳🇬" },
              { rank: 2, name: "إثيوبيا", desc: "الثانية أفريقياً", color: "border-slate-200", emoji: "🇪🇹" },
              { rank: 3, name: "مصر", rankText: "الثالثة أفريقياً", color: "border-red-500", emoji: "🇪🇬" }
            ].map((country, idx) => (
              <div key={idx} className={`bg-white border-2 ${country.color} p-8 rounded-3xl text-center hover:scale-105 transition-transform duration-300 shadow-sm`}>
                <span className="text-4xl mb-4 block">{country.emoji}</span>
                <span className="text-slate-400 font-black text-sm block mb-1">المركز {country.rank}</span>
                <h4 className="font-bold text-2xl text-slate-800">{country.name}</h4>
                <p className="text-slate-500 text-sm mt-2">{country.rankText || country.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Migration - قسم الهجرة */}
        <section className="bg-slate-900 rounded-[3.5rem] p-12 text-white shadow-3xl shadow-slate-200 overflow-hidden relative">
          <div className="relative z-10">
            <h2 className="text-3xl font-black mb-10 flex items-center gap-4">
              <span className="bg-blue-500 w-12 h-1 text-transparent rounded-full inline-block"></span>
              ثانياً: أسباب النمو السكاني والهجرة
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="space-y-8">
                <h3 className="text-blue-400 font-bold text-2xl border-r-4 border-blue-400 pr-4" >أسباب الهجرة الخارجية </h3>
                <ul className="space-y-6">
                  {[
                    "البحث عن فرص عمل أفضل وتحسين مستوى المعيشة",
                    "البحث عن فرص تعليمية أفضل",
                    "عدم الاستقرار السياسي والحروب"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4 text-slate-300 text-lg group">
                      <span className="text-blue-500 font-bold group-hover:translate-x-1 transition-transform">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/10 self-center">
                <h3 className="text-amber-400 font-black text-2xl mb-6 italic underline decoration-amber-400/30 underline-offset-8">
                  ما هي الهجرة غير الشرعية؟
                </h3>
                <p className="text-slate-200 leading-loose text-xl">
                  هي انتقال الأفراد بين الدول <span className="text-amber-200 underline decoration-dotted">بطرق غير قانونية</span>، سواء عبر الدخول دون تصريح أو تجاوز مدة الإقامة القانونية.
                </p>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        </section>

        {/* Section 3: Distribution - قسم توزيع السكان */}
        <section className="scroll-mt-24">
          <h2 className="text-3xl font-black text-slate-900 mb-10">ثالثاً: توزيع السكان في أفريقيا</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group p-8 bg-green-50 rounded-[2.5rem] border border-green-100 hover:bg-green-100 transition-colors">
              <div className="flex items-center gap-4 mb-6">
                <span className="p-3 bg-green-600 rounded-2xl text-white text-2xl">📈</span>
                <h4 className="font-black text-green-900 text-2xl underline decoration-green-300">كثافة مرتفعة</h4>
              </div>
              <p className="text-green-800 text-lg leading-relaxed font-medium">
                وادي النيل ودلتاه بمصر، منطقة النيل الأزرق بالسودان، والسواحل الشمالية الغربية والجنوبية الشرقية.
              </p>
            </div>
            
            <div className="group p-8 bg-amber-50 rounded-[2.5rem] border border-amber-100 hover:bg-amber-100 transition-colors">
              <div className="flex items-center gap-4 mb-6">
                <span className="p-3 bg-amber-500 rounded-2xl text-white text-2xl">🏔️</span>
                <h4 className="font-black text-amber-900 text-2xl underline decoration-amber-300">كثافة متوسطة</h4>
              </div>
              <p className="text-amber-800 text-lg leading-relaxed font-medium">
                مناطق استخراج المعادن والطاقة، هضبة الحبشة، وهضبة البحيرات الاستوائية.
              </p>
            </div>

            <div className="p-10 bg-slate-100 rounded-[3rem] col-span-full flex flex-col md:flex-row items-center gap-8 border border-slate-200 shadow-inner">
              <div className="bg-white p-6 rounded-3xl shadow-sm text-4xl shrink-0">🌵</div>
              <div>
                <h4 className="font-black text-slate-900 text-2xl mb-3">مناطق نادرة السكان</h4>
                <p className="text-slate-600 text-lg font-medium">
                  المناطق الصحراوية (مثل الصحراء الكبرى) ومناطق المستنقعات.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: The Population Problem - قسم المشكلة السكانية */}
        <section className="border-t-4 border-slate-100 pt-16">
          <div className="flex items-center gap-6 mb-12">
            <span className="text-5xl font-black text-red-100 select-none">04</span>
            <h2 className="text-3xl font-black text-red-700 underline underline-offset-12 decoration-red-100">رابعاً: المشكلة السكانية وحلولها</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-3xl border-2 border-slate-100">
                <h4 className="text-xl font-black mb-6 text-slate-800 flex items-center gap-3">
                  <span className="w-2 h-8 bg-red-500 rounded-full"></span>
                  أسباب المشكلة
                </h4>
                <ul className="space-y-5">
                  {[
                    "الزيادة السكانية التي لا تناسب النمو الاقتصادي",
                    "سوء توزيع السكان داخل الدول الأفريقية",
                    "ارتفاع نسبة فئة صغار السن (فئة غير منتجة)"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-slate-600 font-medium">
                      <span className="w-1.5 h-1.5 bg-red-400 rounded-full shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-3 bg-linear-to-br from-green-600 to-emerald-700 p-12 rounded-[3.5rem] text-white shadow-2xl shadow-green-100">
              <h4 className="text-2xl font-black mb-8 flex items-center gap-4">
                <span className="bg-white/20 p-2 rounded-xl text-xl">💡</span>
                جهود الدول الأفريقية للحل
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { t: "التنظيم", d: "خطط لخفض معدل المواليد ورفع سن الزواج" },
                  { t: "التنمية", d: "إنشاء مدن جديدة ومشروعات اقتصادية" },
                  { t: "التمكين", d: "دعم المرأة اجتماعياً وتمكينها اقتصادياً" },
                  { t: "التعليم", d: "الاهتمام برفع الوعي بخطورة المشكلة"},
                ].map((step, i) => (
                  <div key={i} className="bg-white/10 p-6 rounded-2xl border border-white/5 group hover:bg-white/20 transition-all">
                    <h5 className="font-bold text-emerald-200 mb-2">{step.t}</h5>
                    <p className="text-sm leading-relaxed text-white/90">{step.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}