import { FaCheckCircle } from "react-icons/fa";
import { FaCircle } from "react-icons/fa6";

const FormStepBar = ({ formStep }: { formStep: number }) => {
  return (
    <div className="mt-5 md:mt-8 flex flex-wrap sm:justify-center lg:gap-8 md:gap-5 gap-2">
      {/* 1st step */}
      <div className="step-1 flex gap-[5px] items-center">
        <div className="step-1-icon">
          {formStep === 2 ||
          formStep === 3 ||
          formStep === 4 ||
          formStep === 5 ? (
            <FaCheckCircle className="text-[#197659] h-5 w-5 opacity-60 md:h-6 md:w-6" />
          ) : (
            <FaCircle className="text-[#bbbbbb] h-5 w-5 opacity-60 md:h-6 md:w-6" />
          )}
        </div>
        <h2 className="text-sm md:text-base m-0">Personal Information</h2>
      </div>

      {/* 2nd step */}
      <div className="step-1 flex gap-[5px] items-center">
        <div className="step-1-icon">
          {formStep === 3 || formStep === 4 || formStep === 5 ? (
            <FaCheckCircle className="text-[#197659] h-5 w-5 opacity-60 md:h-6 md:w-6" />
          ) : (
            <FaCircle className="text-[#bbbbbb] h-5 w-5 opacity-60 md:h-6 md:w-6" />
          )}
        </div>
        <h2 className="text-sm md:text-base m-0">Address Information</h2>
      </div>

      {/* 3rd step */}
      <div className="step-1 flex gap-[5px] items-center">
        <div className="step-1-icon">
          {formStep === 4 || formStep === 5 ? (
            <FaCheckCircle className="text-[#197659] h-5 w-5 opacity-60 md:h-6 md:w-6" />
          ) : (
            <FaCircle className="text-[#bbbbbb] h-5 w-5 opacity-60 md:h-6 md:w-6" />
          )}
        </div>
        <h2 className="text-sm d md:text-base m-0">Bar and Education</h2>
      </div>

      {/* 4th step */}
      <div className="step-1 flex gap-[5px] items-center">
        <div className="step-1-icon">
          {formStep === 5 ? (
            <FaCheckCircle className="text-[#197659] h-5 w-5 opacity-60 md:h-6 md:w-6" />
          ) : (
            <FaCircle className="text-[#bbbbbb] h-5 w-5 opacity-60 md:h-6 md:w-6" />
          )}
        </div>
        <h2 className="text-sm md:text-base m-0">Photo and File</h2>
      </div>
    </div>
  );
};

export default FormStepBar;
