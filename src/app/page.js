import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dir-rtl text-right">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-6 border-b border-slate-100">
        <div className="text-2xl font-black text-blue-600"> الدراسات الاجتماعية الصف الاول الاعدادى</div>
        <div className="flex gap-8 font-bold text-slate-600">
          <Link href="/units" className="hover:text-blue-600 transition-colors">الوحدات</Link>
          <Link href="/about" className="hover:text-blue-600 transition-colors">عن المنصة</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 space-y-8">
          <div className="inline-block px-4 py-2 bg-blue-50 text-blue-700 rounded-full font-bold text-sm">
            مستقبلك يبدأ هنا 🚀
          </div>
          <h1 className="text-6xl font-black text-slate-900 leading-tight">
            تعلم الجغرافيا <br />
            <span className="text-blue-600">بأسلوب عصري</span>
          </h1>
          <p className="text-xl text-slate-500 leading-relaxed max-w-lg">
            اكتشف أسرار قارة أفريقيا، وتعرف على نمو وتوزيع سكانها وفق أحدث الإحصائيات لعام 2023م.
          </p>
          
          <div className="flex gap-4">
            <Link href="/units">
              <button className="px-10 py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
                ابدأ التعلم الآن
              </button>
            </Link>
            <Link href="/about">
              <button className="px-10 py-5 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all">
                اعرف المزيد
              </button>
            </Link>
          </div>
        </div>

        {/* Decorative Element */}
        <div className="flex-1 relative">
          <div className="w-full aspect-square bg-linear-to-br from-blue-600 to-indigo-700 rounded-[4rem] rotate-3 flex items-center justify-center p-12 text-white shadow-2xl">
            <div className="text-center -rotate-3">
              <div className="text-8xl mb-4">🌍</div>
              <h2 className="text-3xl font-black">جغرافيا أفريقيا</h2>
              <p className="mt-2 opacity-80">  الوحدة الاولى: نمو وتوزيع السكان فى قارة افريقيا</p>
            </div>
          </div>
          {/* Stats Cards */}
          <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 -rotate-3">
            <div className="text-blue-600 font-black text-2xl">1.5 مليار</div>
            <div className="text-slate-400 text-sm">نسمة عام 2023</div>
          </div>
        </div>
      </main>

      {/* Quick Features */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="font-bold text-xl mb-2 text-slate-800">بيانات دقيقة</h3>
            <p className="text-slate-500">إحصائيات سكانية محدثة تشمل نيجيريا، إثيوبيا، ومصر.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="font-bold text-xl mb-2 text-slate-800">اختبارات فورية</h3>
            <p className="text-slate-500">قيّم مستواك بعد كل درس لضمان استيعاب المعلومة بشكل صحيح.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <div className="text-4xl mb-4">💡</div>
            <h3 className="font-bold text-xl mb-2 text-slate-800">حلول واقعية</h3>
            <p className="text-slate-500">دراسة المشكلة السكانية وطرق حلها من خلال خطط التنمية.</p>
          </div>
        </div>
      </section>
    </div>
  );
}