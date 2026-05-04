import "./globals.css";

export const metadata = {
  title: "منصة التعلم الالكتروني التعليمية",
  description: "منصة متخصصة لتعلم جغرافيا سكان أفريقيا والنمو السكاني",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased bg-slate-50 text-slate-900 selection:bg-blue-100 selection:text-blue-900">
        {/* Navigation Bar - تظهر في كل الصفحات */}
        <nav className="sticky top-0 z-100 bg-white/80 backdrop-blur-md border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
            <div className="flex items-center gap-8">
              <a href="/" className="text-2xl font-black text-blue-600 tracking-tight">
               الصفحة الرئيسية
              </a>
              <div className="hidden md:flex items-center gap-6 text-slate-600 font-bold">
                <a href="/units" className="hover:text-blue-600 transition-colors">الوحدات</a>
                <a href="/about" className="hover:text-blue-600 transition-colors">عن المنصة</a>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <a href="/exam">
                <button className="px-5 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-all shadow-sm">
                  الاختبار السريع
                </button>
              </a>
            </div>
          </div>
        </nav>

        {/* محتوى الصفحات المتغير */}
        <main>
          {children}
        </main>

        {/* Footer - تذييل الصفحة */}
        <footer className="bg-white border-t border-slate-200 py-12">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-slate-500 font-medium">
              جميع الحقوق محفوظة لمنصة نيو ثريا التعليمية © 2026
            </p>
            <div className="mt-4 flex justify-center gap-6 text-sm text-slate-400">
              <span>دراسات سكانية</span>
              <span>•</span>
              <span>قارة أفريقيا</span>
              <span>•</span>
              <span>النمو السكاني[cite: 3]</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}