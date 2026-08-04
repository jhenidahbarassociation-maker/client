"use client";

import SidebarCard from "@/components/ui/SidebarCard";
import Step1Form from "./Step1Form";
import Step2Form from "./Step2Form";
import Step3Form from "./Step3Form";
import Step4Form from "./Step4Form";
import { useEffect, useMemo, useState } from "react";
import FormStepBar from "./FormStepBar";

const RegistrationPage = () => {
  // // form step state
  const [formStep, setFormStep] = useState<number>(1);
  // step 1 form data state
  const [step1FormData, setStep1FormData] = useState<any>(null);
  // step 2 form data state
  const [step2FormData, setStep2FormData] = useState<any>(null);
  // step 3 form data state
  const [step3FormData, setStep3FormData] = useState<any>(null);
  // step 4 form data state
  const [step4FormData, setStep4FormData] = useState<any>(null);

  // merge all form daga
  const mergedFormData = useMemo(() => {
    return {
      ...step1FormData,
      ...step2FormData,
      ...step3FormData,
      ...step4FormData,
    };
  }, [step1FormData, step2FormData, step3FormData, step4FormData]);

  // scroll top
  useEffect(() => {
    window.scrollTo({ top: 380, behavior: "smooth" });
  }, [formStep]);

  // form formStep
  console.log("formStep", formStep);

  return (
    <SidebarCard
      customPaddingOnBody="p-4"
      title="Registration Form"
      isBordered={false}
    >
      <div>
        {/* form banner */}
        <div className="form-banner">
          <h2 className="mt-5 mb-3">আবেদন ফরমের সাথে সংযুক্তিঃ</h2>
          <ul className="pl-10 mb-3 leading-6">
            <li>
              ১) online এ পূরণকৃত ফরম লিগ্যাল সাইজের কাগজে প্রিন্ট করতে হবে।
            </li>
            <li>
              ২) ০৪ (চার) কপি সত্যায়িত পাসপোর্ট সাইজের রঙ্গিন ছবি (এডভোকেট ড্রেস
              পরিহিত)
            </li>
            <li>৩) সকল শিক্ষাগত যোগ্যতার সনদের সত্যায়িত ফটোকপি।</li>
            <li>৪) জাতীয় পরিচয়পত্রের সত্যায়িত ফটোকপি।</li>
            <li>
              ৫) বাংলাদেশ বার কাউন্সিলের এনরোলমেন্ট পরীক্ষার Admit card এর
              সত্যায়িত ফটোকপি।
            </li>
          </ul>
        </div>

        {/* form step bar */}
        <FormStepBar formStep={formStep} />

        {/* form */}
        <div className="form-container py-5 px-4">
          {/* =================Step 1 ================= */}
          {formStep === 1 && (
            <Step1Form
              step1FormData={step1FormData}
              setFormStep={setFormStep}
              setStep1FormData={setStep1FormData}
            />
          )}

          {/* ================= Step 2 ================= */}
          {formStep === 2 && (
            <Step2Form
              setFormStep={setFormStep}
              step2FormData={step2FormData}
              setStep2FormData={setStep2FormData}
            />
          )}

          {/* ================= Step 3 ================= */}
          {formStep === 3 && (
            <Step3Form
              setFormStep={setFormStep}
              step3FormData={step3FormData}
              setStep3FormData={setStep3FormData}
            />
          )}

          {/* ================= Step 4 ================= */}
          {formStep === 4 || formStep === 5 ? (
            <Step4Form
              setFormStep={setFormStep}
              step4FormData={step4FormData}
              setStep4FormData={setStep4FormData}
              mergedFormData={mergedFormData}
            />
          ) : (
            ""
          )}
        </div>
      </div>
    </SidebarCard>
  );
};

export default RegistrationPage;
