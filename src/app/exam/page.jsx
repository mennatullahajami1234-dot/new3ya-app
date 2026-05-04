"use client";
import { useState } from "react";

export default function ExamPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  const questions = [
    {
      id: 1,
      q: "ثاني الدول الأفريقية من حيث عدد السكان هي؟",
      options: ["مصر", "إثيوبيا", "نيجيريا"],
      answer: "إثيوبيا",
    },
    {
      id: 2,
      q: "من الأسباب الاقتصادية للهجرة من قارة أفريقيا؟",
      options: ["البحث عن فرص العمل", "توفير فرص تعليمية", "انخفاض معدل المواليد"],
      answer: "البحث عن فرص العمل",
    },
    {
      id: 3,
      q: "تصنف مدينة لاجوس على أنها ذات كثافة سكانية؟",
      options: ["متوسطة", "منخفضة", "مرتفعة"],
      answer: "مرتفعة",
    },
    {
      id: 4,
      q: "من مناطق الكثافة السكانية النادرة بقارة أفريقيا؟",
      options: ["النيل الأزرق", "هضبة البحيرات الاستوائية", "المستنقعات"],
      answer: "المستنقعات",
    },
    // الأسئلة الجديدة المضافة
    {
      id: 5,
      q: "يتركز السكان في حوض النيل بدولة مصر و...؟",
      options: ["ليبيا", "السودان", "تنزانيا"],
      answer: "السودان",
    },
    {
      id: 6,
      q: "أكبر دول قارة أفريقيا من حيث عدد السكان هي؟",
      options: ["الجزائر", "جنوب أفريقيا", "نيجيريا"],
      answer: "نيجيريا",
    },
    {
      id: 7,
      q: "يقل السكان في قارة أفريقيا بالمناطق الصحراوية مثل صحراء...؟",
      options: ["كالاهاري", "الربع الخالي", "أتاكاما"],
      answer: "كالاهاري",
    },
    {
      id: 8,
      q: "تعد هضبة البحيرات الاستوائية من مناطق التركز السكاني بسبب...؟",
      options: ["اعتدال المناخ", "النشاط الصناعي", "وعورة التضاريس"],
      answer: "اعتدال المناخ",
    },
    {
      id: 9,
      q: "من الدول الأفريقية التي يتركز سكانها في المناطق المرتفعة لاعتدال المناخ؟",
      options: ["أوغندا", "تشاد", "موريتانيا"],
      answer: "أوغندا",
    },
    {
      id: 10,
      q: "يرجع انخفاض الكثافة السكانية في حوض الكونغو إلى وجود...؟",
      options: ["المراعي", "الغابات الكثيفة", "السهول الفيضية"],
      answer: "الغابات الكثيفة",
    }
  ];

  const handleOptionClick = (option) => {
    if (selectedOption !== null) return;
    setSelectedOption(option);
    const correct = option === questions[currentQuestion].answer;
    setIsCorrect(correct);
    if (correct) setScore(score + 1);
  };

  const handleNext = () => {
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-16 px-4">
      {showResult ? (
        <div className="bg-white p-10 rounded-3xl shadow-xl text-center border border-slate-100">
          <h2 className="text-3xl font-bold mb-4 text-blue-600">اكتمل الاختبار!</h2>
          <p className="text-xl mb-6 text-slate-600">لقد أجبت على {score} من أصل {questions.length} بشكل صحيح.</p>
          <div className="text-5xl font-black text-slate-900 mb-8">{Math.round((score / questions.length) * 100)}%</div>
          <button onClick={() => window.location.reload()} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition">إعادة المحاولة</button>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
          <div className="w-full bg-slate-100 h-2 rounded-full mb-8 overflow-hidden">
            <div className="bg-blue-600 h-full transition-all duration-500" style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}></div>
          </div>
          <div className="mb-8 text-right">
            <span className="text-sm font-bold text-blue-500 mb-2 block">السؤال {currentQuestion + 1} من {questions.length}</span>
            <h2 className="text-2xl font-bold text-slate-800 leading-tight">{questions[currentQuestion].q}</h2>
          </div>
          <div className="grid gap-4">
            {questions[currentQuestion].options.map((option) => (
              <button
                key={option}
                onClick={() => handleOptionClick(option)}
                disabled={selectedOption !== null}
                className={`text-right p-5 border-2 rounded-2xl font-medium transition-all flex justify-between items-center ${
                  selectedOption === option ? (isCorrect ? "bg-green-100 border-green-500 text-green-800" : "bg-red-100 border-red-500 text-red-800") : "border-slate-200 hover:border-blue-400"
                }`}
              >
                {option}
                {selectedOption === option && (<span>{isCorrect ? "✅" : "❌"}</span>)}
              </button>
            ))}
          </div>
          {selectedOption && (
            <button onClick={handleNext} className="mt-8 w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition shadow-lg">
              {currentQuestion + 1 === questions.length ? "عرض النتيجة" : "السؤال التالي"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}