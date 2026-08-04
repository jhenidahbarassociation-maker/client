type commiteeProps = {
  title: string;
  borderColor: string;
};
const Committee = ({ title, borderColor }: commiteeProps) => {
  return (
    <div
      className={`subcommittee mb-6 rounded-[3px] shadow-[inset_0px_0px_5px_${borderColor}]`}
    >
      <a href="">
        <h2
          className={`m-0 p-2 text-center shadow-[0px_0px_5px_#c2c6c8] text-[20px] font-bold`}
        >
          {title}
        </h2>
      </a>
    </div>
  );
};

export default Committee;
