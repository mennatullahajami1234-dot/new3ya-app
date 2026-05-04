import Link from 'next/link';

export default function UnitsDashboard() {
  const units = [
    { id: 1, title: "نمو وتوزيع سكان قارة أفريقيا", status: "نشط" },
    { id: 2, title: "الموارد الطبيعية في أفريقيا", status: "نشط" },
    { id: 3, title: "النشاط الاقتصادي", status: "نشط" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-8 text-right">
      <header className="max-w-6xl mx-auto mb-12 border-b border-slate-200 pb-8">
        <h1 className="text-4xl font-black text-slate-900">منصة التعلم الالكترونى التعليمية</h1>
        <p className="text-slate-600 mt-2 text-lg">مرحباً بك، اختر الوحدة الدراسية لتبدأ رحلة التعلم.</p>
      </header>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {units.map((unit) => (
          <Link href={`/unit${unit.id}`} key={unit.id} className="group transition-transform hover:-translate-y-2">
            <div className="bg-white p-8 rounded-4xl shadow-sm border border-slate-200 group-hover:border-blue-500 group-hover:shadow-xl transition-all h-full">
              <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center font-bold text-2xl ${unit.status === 'نشط' ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
                {unit.id}
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-6 leading-snug">{unit.title}</h3>
              <div className="flex items-center justify-between">
                <span className={`px-4 py-1 rounded-full text-sm font-bold ${unit.status === 'نشط' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                  {unit.status}
                </span>
                <span className="text-blue-600 group-hover:-translate-x-2 transition-transform">←</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}