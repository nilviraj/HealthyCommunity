"use client";

import { useMemo, useState } from "react";
import CalculatorBackButton from "@/components/CalculatorBackButton";
import { calculateBmi, getAdultBmiCategory } from "@/lib/health-calculators";
import { trackEvent } from "@/lib/analytics";

export default function BmiClient() {
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);

  const bmi = useMemo(() => calculateBmi(weight, height), [height, weight]);
  const category = getAdultBmiCategory(bmi);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <CalculatorBackButton />
      <div className="rounded-[2rem] border border-emerald-100 bg-white p-5 shadow-sm sm:p-8">
        <h1 className="text-3xl font-semibold text-slate-900">BMI Calculator मराठी: उंची व वजनावरून BMI मोजा</h1>
        <p className="mt-3 text-sm leading-7 text-slate-600">BMI (Body Mass Index) म्हणजे उंचीच्या मानाने वजन किती आहे, याचा एक मोजता येणारा निर्देशांक. हे कॅल्क्युलेटर २० वर्षे व त्यापुढील प्रौढांसाठी आहे. उंची आणि वजनाची पट्टी बदला; निकाल लगेच दिसेल.</p>
        <form onSubmit={(event) => { event.preventDefault(); trackEvent("calculator_complete", { calculator_name: "bmi" }); }} className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-700">
              उंची (से.मी.)
              <input type="range" min="120" max="220" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="mt-2 w-full accent-emerald-600" />
              <span className="mt-2 block text-emerald-700">{height} से.मी.</span>
            </label>
            <label className="block text-sm font-medium text-slate-700">
              वजन (कि.ग्रा.)
              <input type="range" min="35" max="140" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="mt-2 w-full accent-emerald-600" />
              <span className="mt-2 block text-emerald-700">{weight} कि.ग्रा.</span>
            </label>
            <button type="submit" className="rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white">निकाल पाहा</button>
          </div>
          <div className="rounded-3xl bg-emerald-50 p-6">
            <p className="text-sm font-semibold text-emerald-700">तुमचा BMI</p>
            <output aria-live="polite" aria-atomic="true" className="block">
              <p className="mt-3 text-5xl font-semibold text-slate-900">{bmi}</p>
              <p className="mt-3 text-sm text-slate-600">वर्गीकरण: {category}</p>
            </output>
          </div>
        </form>
        <section className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-700">
          <h2 className="font-semibold text-slate-900">ही गणना कशी होते?</h2>
          <p className="mt-2">BMI = वजन (कि.ग्रा.) ÷ [उंची (मीटर) × उंची (मीटर)]. उदाहरण: ७० कि.ग्रा. वजन आणि १७० से.मी. उंची असल्यास ७० ÷ (१.७ × १.७) = २४.२ (एक दशांशापर्यंत).</p>
          <h2 className="mt-5 font-semibold text-slate-900">प्रौढांसाठी BMI वर्गीकरण</h2>
          <p className="mt-2">या कॅल्क्युलेटरमध्ये WHO चे सर्वसाधारण प्रौढ वर्गीकरण वापरले आहे. ही श्रेणी वैयक्तिक निदान नाही.</p>
          <dl className="mt-3 grid grid-cols-2 gap-2">
            <div><dt className="font-semibold">१८.५ पेक्षा कमी</dt><dd>कमी वजन</dd></div>
            <div><dt className="font-semibold">१८.५ ते २५ पेक्षा कमी</dt><dd>सामान्य श्रेणी</dd></div>
            <div><dt className="font-semibold">२५ ते ३० पेक्षा कमी</dt><dd>जास्त वजन</dd></div>
            <div><dt className="font-semibold">३० किंवा जास्त</dt><dd>लठ्ठपणाची श्रेणी</dd></div>
          </dl>
          <h2 className="mt-5 font-semibold text-slate-900">BMI च्या मर्यादा</h2>
          <p className="mt-2">BMI हे प्राथमिक तपासणीचे साधन आहे. ते शरीरातील चरबी थेट मोजत नाही आणि चरबी व स्नायू यांच्यात फरक दाखवत नाही. मुलं व किशोरवयीन यांच्यासाठी वय आणि लिंगानुसार वेगळं वर्गीकरण लागते. आरोग्याविषयी निर्णय घेताना केवळ BMI वर अवलंबून राहू नका; इतर तपासण्या आणि डॉक्टरांचा सल्ला महत्त्वाचा आहे.</p>
          <a href="https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight" target="_blank" rel="noreferrer" className="mt-2 inline-flex font-semibold text-emerald-800 underline underline-offset-4">स्रोत: जागतिक आरोग्य संघटना (WHO)</a><br /><a href="https://www.cdc.gov/bmi/about/index.html" target="_blank" rel="noreferrer" className="mt-2 inline-flex font-semibold text-emerald-800 underline underline-offset-4">CDC: BMI आणि त्याच्या मर्यादा</a>
        </section>
      </div>
    </main>
  );
}
