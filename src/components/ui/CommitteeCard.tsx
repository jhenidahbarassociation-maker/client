const CommitteeCard = ({
  name,
  isActive = false,
}: {
  name: string;
  isActive?: boolean;
}) => {
  return (
    <div
      className={` ${
        isActive ? "bg-[#ea1d23]" : "bg-[#59595B91]"
      } hover:bg-[#ea1d23] cursor-pointer py-[5px] px-[10px] text-[20px] m-[10px] text-white transition-all duration-500 shadow-[0px_0px_5px_#59595B91]`}
    >
      <h2 className="text-white text-[20px]">{name}</h2>
    </div>
  );
};

export default CommitteeCard;
