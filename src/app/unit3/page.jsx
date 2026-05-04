import Link from 'next/link';

export default function UnitTree() {
  const objectives = [
    "التعرف على خصائص النشاط الاقتصادي في قارة أفريقيا",
    "تحديد أهم المحاصيل الزراعية ومناطق إنتاجها في القارة",
    "توضيح دور الثروة الحيوانية والسمكية في دعم الاقتصاد الأفريقي",
    "استنتاج معوقات النشاط الصناعي في بعض الدول الأفريقية",
    "تحليل أهمية التجارة البينية بين دول القارة الأفريقية"
  ];

  return (
    <div className="max-w-4xl mx-auto p-8 text-right" dir="rtl">
      <nav className="mb-10 text-slate-400 font-medium">
        <Link href="/units" className="hover:text-blue-600 transition-colors">لوحة التحكم</Link>
        <span className="mx-2">/</span>
        <span className="text-slate-900">الوحدة الثانية</span>
      </nav>

      <div className="bg-linear-to-l from-amber-600 to-orange-500 rounded-[2.5rem] p-12 text-white shadow-2xl mb-12">
        <h1 className="text-4xl font-black mb-4">النشاط الاقتصادي في أفريقيا</h1>
        <p className="text-amber-100 text-xl leading-relaxed">
          تعرف على القوة الاقتصادية الكامنة في القارة، من زراعة ورعي وصناعة، وكيف تساهم هذه الأنشطة في تشكيل مستقبل الشعوب الأفريقية.
        </p>
      </div>

      <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-sm mb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-8 border-r-4 border-amber-600 pr-4">
     🎯        اهداف التعلم
     
        </h2>
        <ul className="space-y-6">
          {objectives.map((obj, i) => (
            <li key={i} className="flex items-start gap-4 text-xl text-slate-700 leading-tight">
              <span className="bg-amber-100 text-amber-700 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">{i + 1}</span>
              {obj}
            </li>
          ))}
        </ul>
      </div>
      
      <Link href="/unit2/lesson3" className="block w-full">
        <button className="w-full bg-slate-900 hover:bg-slate-800 text-white py-5 rounded-2xl font-bold text-2xl transition-all shadow-lg">
          دخول الدرس الثالث
        </button>
      </Link>
    </div>
  );
}