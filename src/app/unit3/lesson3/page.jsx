"use client";
import React from 'react';

export default function Unit3Lessonone() {
  return (
    <div className="min-h-screen bg-white text-right pb-24 font-sans" dir="rtl">
      {/* ProgressBar Header - مؤشر التقدم العلوي */}
      <div className="sticky top-0 bg-white/90 backdrop-blur-md shadow-sm z-50 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 bg-emerald-600 rounded-full animate-pulse"></span>
            <span className="font-black text-slate-800">الدرس الثالث: النشاط الاقتصادي في أفريقيا</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-slate-400 text-left">الوحدة الثالثة</span>
            <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="w-3/4 h-full bg-emerald-600 rounded-full transition-all duration-1000"></div>
            </div>
          </div>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-6 pt-16 space-y-24">
        
        {/* Section 1: Livestock and Fisheries - الثروة الحيوانية والسمكية */}
        <section>
          <h2 className="text-3xl font-black text-emerald-900 mb-8 border-r-8 border-emerald-600 pr-4">أولاً: الثروة الحيوانية والسمكية</h2>
          
          <div className="bg-emerald-50 p-8 rounded-4xl mb-10 shadow-sm border border-emerald-100">
            <p className="text-xl leading-relaxed text-slate-800">
              تمتلك أفريقيا ثروة حيوانية ضخمة بفضل انتشار المراعي الطبيعية، وتتصدر <strong className="text-emerald-700 font-black">إثيوبيا</strong> دول القارة في إجمالي عدد رؤوس الماشية.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 bg-white border border-slate-200 rounded-3xl shadow-sm hover:border-emerald-400 transition-colors">
              <h4 className="text-xl font-bold text-emerald-800 mb-4 flex items-center gap-2">
                <span>🐄</span> أهم الحيوانات وتوزيعها:
              </h4>
              <ul className="space-y-4 text-slate-600 font-medium">
                <li className="flex justify-between border-b border-slate-50 pb-2">
                  <span>الأبقار</span>
                  <span className="text-emerald-600">إثيوبيا والسودان</span>
                </li>
                <li className="flex justify-between border-b border-slate-50 pb-2">
                  <span>الأغنام والماعز</span>
                  <span className="text-emerald-600">السودان ونيجيريا</span>
                </li>
                <li className="flex justify-between">
                  <span>الإبل</span>
                  <span className="text-emerald-600 text-left">الصومال (الأولى عالمياً)</span>
                </li>
              </ul>
            </div>

            <div className="p-8 bg-blue-50 border border-blue-100 rounded-3xl shadow-sm">
              <h4 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
                <span>🐟</span> الإنتاج السمكي:
              </h4>
              <p className="text-blue-900/80 leading-relaxed font-medium mb-4">
                تعد <strong className="text-blue-700 underline decoration-blue-300">المغرب ومصر وموريتانيا</strong> من أهم الدول المصدرة والمنتجة للأسماك.
              </p>
              <div className="bg-white/50 p-4 rounded-xl text-sm text-blue-700 border border-blue-200">
                تمتلك القارة سواحل طويلة جداً على المحيطين الأطلنطي والهندي تزيد من غنى إنتاجها.
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Mining and Energy - التعدين ومصادر الطاقة */}
        <section className="bg-slate-900 rounded-[3.5rem] p-12 text-white relative overflow-hidden shadow-2xl shadow-slate-300">
          <div className="relative z-10">
            <h2 className="text-3xl font-black mb-12 flex items-center gap-4 text-amber-400">
              ثانياً: التعدين ومصادر الطاقة
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {[
                { label: "الألماس", val: "95%", desc: "من إنتاج العالم (جنوب أفريقيا والكونغو)", icon: "💎" },
                { label: "الذهب", val: "30%", desc: "من إنتاج العالم (جنوب أفريقيا وغانا)", icon: "💰" },
                { label: "المعادن الأخرى", val: "احتياطي ضخم", desc: "مثل الكروم والبوكسيت والمنجنيز", icon: "🔋" }
              ].map((item, i) => (
                <div key={i} className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-all">
                  <span className="text-3xl mb-4 block">{item.icon}</span>
                  <h4 className="font-bold text-xl mb-1">{item.label}</h4>
                  <span className="text-amber-400 font-black text-2xl block mb-2">{item.val}</span>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-12 p-8 bg-linear-to-r from-amber-600/20 to-transparent rounded-3xl border border-amber-500/20">
              <h4 className="text-amber-400 font-bold mb-4 flex items-center gap-2 italic">
                <span>🔥</span> مصادر الطاقة الحفرية:
              </h4>
              <p className="text-slate-200 leading-relaxed text-lg">
                تحتل أفريقيا مكانة مرموقة في إنتاج <strong className="text-white underline decoration-amber-500">البترول</strong> (نيجيريا، ليبيا، الجزائر، مصر) و <strong className="text-white underline decoration-amber-500">الغاز الطبيعي</strong> (الجزائر، مصر، نيجيريا).
              </p>
            </div>
          </div>
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -ml-48 -mt-48"></div>
        </section>

        {/* Section 3: Industry - الصناعة */}
        <section>
          <h2 className="text-3xl font-black text-slate-900 mb-10">ثالثاً: النشاط الصناعي في أفريقيا</h2>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3 space-y-6">
              <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 shadow-inner">
                <h4 className="text-xl font-black text-slate-800 mb-4 flex items-center gap-3">
                  <span className="w-2 h-8 bg-blue-600 rounded-full"></span>
                  لماذا تساهم أفريقيا بنسبة ضئيلة عالمياً؟
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-600 font-medium">
                  <li className="flex items-center gap-2">
                    <span className="text-red-500">✕</span> تصدير الموارد كمواد خام
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-500">✕</span> نقص رؤوس الأموال
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-500">✕</span> نقص الخبرات الفنية
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-red-500">✕</span> ضعف البنية التحتية
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="lg:col-span-2 space-y-4">
              <div className="p-6 bg-red-50 rounded-3xl border border-red-100 flex items-center gap-4">
                <div className="text-3xl">🏗️</div>
                <div>
                  <h5 className="font-bold text-red-900">أكثر الدول تقدماً</h5>
                  <p className="text-red-700 text-sm">جنوب أفريقيا ومصر</p>
                </div>
              </div>
              <div className="p-6 bg-indigo-50 rounded-3xl border border-indigo-100 flex items-center gap-4">
                <div className="text-3xl">🥫</div>
                <div>
                  <h5 className="font-bold text-indigo-900">أهم الصناعات</h5>
                  <p className="text-indigo-700 text-sm font-medium">الغذائية، الكيماوية، الغزل والنسيج</p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </article>
    </div>
  );
}