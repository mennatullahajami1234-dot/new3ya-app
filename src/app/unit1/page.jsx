import Link from 'next/link';

export default function UnitOne() {
  const objectives = [
    "يتعرف على النمو السكاني فى قارة افريقيا",
    "يوضح اسباب ارتفاع معدل النمو السكاني",
    "يستنتج اسباب هجرة السكان على خريطة افريقيا",
    "يوضح النتائج المترتبة علي المشكلة السكانية"
  ];

  return (
    <div className="max-w-4xl mx-auto p-8 dir-rtl text-right">
      <nav className="mb-8 text-slate-500">
        <Link href="/units" className="hover:text-blue-600">الوحدات</Link> / الوحدة الأولى
      </nav>

      <div className="bg-blue-600 rounded-3xl p-10 text-white mb-10 shadow-xl">
        <h1 className="text-3xl font-extrabold mb-4">نمو وتوزيع سكان قارة افريقيا</h1>
        <p className="text-blue-100 text-lg italic">بعد دراسة هذه الوحدة، ستكون قادراً على تحقيق الأهداف التعليمية التالية:</p>
      </div>

      <div className="bg-white rounded-2xl p-8 border border-slate-200 mb-10">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
       
          🎯 أهداف التعلم
        </h2>
        <ul className="space-y-4">
          {objectives.map((obj, i) => (
            <li key={i} className="flex items-center gap-4 text-slate-700 text-lg">
              <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">{i + 1}</span>
              {obj}
            </li>
          ))}
        </ul>
      </div>

      <Link href="/unit1/lesson">
        <button className="w-full bg-slate-900 text-white py-5 rounded-xl font-bold text-xl hover:bg-slate-800 transition-colors">
          ابدأ الدرس الآن
        </button>
      </Link>
    </div>
  );
}