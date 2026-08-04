import React from "react";

const Title = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => {
  return (
    <div className="group overflow-hidden border-2 border-gray-300 mb-6  shadow-md rounded-lg bg-white">
      {/* Title with hover effects */}
      <h2
        className="
        relative  font-bold text-white
        before:absolute before:top-0 before:bottom-0 before:right-[-10%]
        before:bg-[#E8E8E891] before:w-[130%] before:h-full  
        before:transition-all before:duration-1000 before:z-[-2] 
        
        after:z-[-1]
        after:absolute after:top-0 after:left-[-9%] after:bg-[#4aaad8]
        after:w-3/4 after:h-full after:transform after:skew-x-[-30deg] 
        after:transition-all after:duration-[2000ms] after:ease-linear
        group-hover:after:w-[119%]

        z-[9999] px-2 py-1 text-lg
      "
      >
        {title}
      </h2>

      {/* Children Content */}
      <div className="px-2 py-3">{children}</div>
    </div>
  );
};

export default Title;
