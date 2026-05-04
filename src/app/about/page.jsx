import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 py-12 selection:bg-blue-100 selection:text-blue-900">
      <div className="max-w-4xl mx-auto p-8 dir-rtl text-right" dir="rtl">
        
        {/* Navigation */}
        <nav className="mb-8 text-slate-500 font-medium">
          <Link href="/units" className="hover:text-blue-600 transition-colors">الوحدات</Link> / عن المنصة
        </nav>

        {/* Header Section */}
        <div className="bg-linear-to-r from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-10 text-white mb-10 shadow-xl shadow-blue-500/10">
          <h1 className="text-3xl font-extrabold mb-4">منصة "نمو وتوزيع سكان أفريقيا" التعليمية</h1>
          <p className="text-blue-100 text-lg italic">
            منصة إلكترونية رائدة تهدف إلى تبسيط وتعميق فهم جغرافيا السكان في القارة الأفريقية باستخدام أحدث الوسائل التفاعلية.
          </p>
        </div>

        {/* Content Section */}
        <div className="space-y-8">
          
          {/* Vision & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-300">
              <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                <span className="text-3xl">🎯</span> رسالتنا
              </h2>
              <p className="text-slate-600 leading-relaxed">
                تقديم محتوى تعليمي تفاعلي وشامل يسهل على الطلاب استيعاب المفاهيم الجغرافية المعقدة المتعلقة بالنمو السكاني، الكثافة، والهجرة في قارة أفريقيا، مع تدعيم ذلك بالخرائط والرسوم التوضيحية لتعزيز الفهم البصري.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-300">
              <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                <span className="text-3xl">👁️</span> رؤيتنا
              </h2>
              <p className="text-slate-600 leading-relaxed">
                أن نكون المصدر التعليمي الأول والمفضل للطلاب والمعلمين في شرح جغرافيا القارة الأفريقية، من خلال دمج التكنولوجيا بالتعليم لخلق بيئة تعليمية ممتعة وفعالة ومواكبة للمناهج الحديثة.
              </p>
            </div>
          </div>

          {/* Core Objectives */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-200/80 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
              <span className="text-3xl">🚀</span> أهداف المنصة
            </h2>
            <ul className="space-y-4">
              {[
                "توفير بيئة تعليمية مرنة تمكن الطالب من الدراسة والتعلم في أي وقت ومن أي مكان.",
                "تبسيط دراسة تطور ونمو سكان قارة أفريقيا والتعرف على كبرى الدول سكاناً.",
                "تسليط الضوء على أسباب الهجرة الخارجية وأنماط توزيع السكان والكثافة السكانية بالقارة.",
                "تمكين الطلاب من استنتاج الحلول المناسبة للمشكلة السكانية وجهود الدول في معالجتها."
              ].map((goal, i) => (
                <li key={i} className="flex items-start gap-4 text-slate-700 text-lg leading-relaxed">
                  <span className="w-8 h-8 rounded-full bg-blue-100/80 text-blue-600 flex items-center justify-center font-bold shrink-0 mt-1">
                    {i + 1}
                  </span>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Back to Home CTA */}
        <div className="mt-10">
          <Link href="/units">
            <button className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-xl hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-900/10 transition-all duration-300 cursor-pointer text-center">
              تصفح الوحدات والدروس الآن
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
}