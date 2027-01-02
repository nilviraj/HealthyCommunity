import type { Metadata } from "next";
import BmiClient from "./BmiClient";

export const metadata: Metadata = {
  title: "BMI Calculator मराठी: उंची व वजनावरून BMI मोजा",
  description:
    "उंची आणि वजन टाकून BMI (Body Mass Index) मोजा. BMI कसा काढतात, प्रौढांच्या वजन श्रेणी आणि या मोजमापाच्या मर्यादा मराठीत समजून घ्या.",
  alternates: { canonical: "/calculators/bmi" },
  openGraph: {
    title: "BMI Calculator मराठी: उंची व वजनावरून BMI मोजा",
    description:
      "उंची आणि वजन टाकून BMI (Body Mass Index) मोजा. BMI कसा काढतात, प्रौढांच्या वजन श्रेणी आणि या मोजमापाच्या मर्यादा मराठीत समजून घ्या.",
    url: "/calculators/bmi",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BMI Calculator मराठी: उंची व वजनावरून BMI मोजा",
    description:
      "उंची आणि वजन टाकून BMI (Body Mass Index) मोजा. BMI कसा काढतात, प्रौढांच्या वजन श्रेणी आणि या मोजमापाच्या मर्यादा मराठीत समजून घ्या.",
  },
};

export default function BmiPage() {
  return <BmiClient />;
}


