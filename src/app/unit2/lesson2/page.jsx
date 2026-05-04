export default function Unit2Lessonone() {
  return (
    <div className="min-h-screen bg-white text-right pb-24" dir="rtl">
      {/* ProgressBar Header */}
      <div className="sticky top-0 bg-white/90 backdrop-blur-md shadow-sm z-50 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="font-bold text-slate-800">الدرس الثاني: الموارد الطبيعية</span>
          <div className="w-32 h-2 bg-slate-100 rounded-full">
            <div className="w-2/4 h-full bg-emerald-600 rounded-full"></div>
          </div>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-6 pt-16 space-y-24">
        {/* Section 1: Mineral Resources */}
        <section>
          <h2 className="text-3xl font-black text-emerald-900 mb-8 border-r-8 border-emerald-600 pr-4">أولاً: الثروة المعدنية ومصادر الطاقة</h2>
          <div className="bg-emerald-50 p-8 mb-8 rounded-2xl">
            <p className="text-2xl leading-relaxed text-slate-800">
              تعد قارة أفريقيا من أغنى قارات العالم بالمعادن، حيث تمتلك <strong className="text-emerald-700">أكبر احتياطي عالمي</strong> من الذهب والألماس.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center shadow-sm">
              <div className="text-amber-500 mb-2">🏆</div>
              <h4 className="font-bold text-xl">الذهب والألماس</h4>
              <p className="text-slate-500 text-sm">جنوب أفريقيا والكونغو</p>
            </div>
            <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center shadow-sm">
              <div className="text-emerald-500 mb-2">💎</div>
              <h4 className="font-bold text-xl">الفوسفات</h4>
              <p className="text-slate-500 text-sm">المغرب (الأولى عالمياً)</p>
            </div>
            <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center border-b-4 border-b-emerald-600 shadow-sm">
              <div className="text-blue-500 mb-2">🔥</div>
              <h4 className="font-bold text-xl">النفط والغاز</h4>
              <p className="text-slate-500 text-sm">نيجيريا، الجزائر، ومصر</p>
            </div>
          </div>
        </section>

        {/* Section 2: Water Resources */}
        <section className="bg-slate-900 rounded-[3rem] p-12 text-white">
          <h2 className="text-3xl font-bold mb-8">ثانياً: الموارد المائية والغابات</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-emerald-400 font-bold text-xl">أهم الموارد المائية:</h3>
              <ul className="space-y-4 text-slate-300">
                <li>• نهر النيل: أطول أنهار العالم ومصدر الحياة.</li>
                <li>• نهر الكونغو: ثاني أغزر أنهار العالم مائياً.</li>
                <li>• البحيرات الاستوائية: مخزون ضخم للمياه العذبة.</li>
              </ul>
            </div>
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
              <h3 className="text-emerald-300 font-bold text-xl mb-4 italic">الأهمية الاقتصادية:</h3>
              <p className="text-slate-200 leading-relaxed">
                تُستغل هذه الأنهار في توليد الطاقة الكهرومائية النظيفة، كما توفر الغابات الاستوائية ثروة هائلة من الأخشاب النادرة.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Agricultural Resources */}
        <section>
          <h2 className="text-3xl font-black text-slate-900 mb-8">ثالثاً: الإنتاج الزراعي والحيواني</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 bg-orange-50 rounded-3xl border border-orange-100 shadow-sm">
              <h4 className="font-bold text-orange-900 text-xl mb-4 underline decoration-orange-300">المحاصيل النقدية</h4>
              <p className="text-orange-800">تتصدر أفريقيا إنتاج الكاكاو (كوت ديفوار)، والبن، والقطن، والشاي.</p>
            </div>
            <div className="p-8 bg-blue-50 rounded-3xl border border-blue-100 shadow-sm">
              <h4 className="font-bold text-blue-900 text-xl mb-4 underline decoration-blue-300">الثروة السمكية</h4>
              <p className="text-blue-800">تمتلك القارة سواحل طويلة على المحيطين الأطلنطي والهندي غنية بالأسماك.</p>
            </div>
          </div>
        </section>

        {/* Section 4: Economic Challenges */}
        <section className="border-t border-slate-200 pt-16">
          <h2 className="text-3xl font-black text-red-700 mb-8">رابعاً: تحديات استغلال الموارد</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-xl font-bold mb-6 text-slate-800 underline decoration-slate-300 underline-offset-8">أبرز المشكلات:</h4>
              <ul className="space-y-4 text-slate-600">
                <li>• تصدير الموارد كمواد خام بدلاً من تصنيعها.</li>
                <li>• ضعف البنية التحتية والوسائل التكنولوجية.</li>
                <li>• نقص رؤوس الأموال اللازمة للمشروعات الكبرى.</li>
              </ul>
            </div>
            <div className="bg-emerald-50 p-10 rounded-[3rem] border border-emerald-100 shadow-sm">
              <h4 className="text-xl font-bold mb-6 text-emerald-900">رؤية مستقبلية:</h4>
              <ul className="space-y-4 text-emerald-800 font-medium">
                <li>✓ الاتجاه نحو التصنيع المحلي لزيادة الدخل.</li>
                <li>✓ تفعيل التعاون الاقتصادي بين الدول الأفريقية.</li>
                <li>✓ الاستثمار في الطاقة المتجددة (الشمس والرياح).</li>
              </ul>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}