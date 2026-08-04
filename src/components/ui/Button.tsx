const Button = ({
  children,
  className = "",
  type = "button",
}: {
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
}) => {
  return (
    <button
      type={type}
      className={` ${className} bg-primary border border-[#3BACB6] rounded-[18px] py-1 px-[25px] text-white font-bold shadow-[0px_0px_15px_#bfe5f7] hover:bg-primary/90 transition duration-300 ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
