import MemberDetails from "./MemberDetails";

const MemberPage = async ({ params }: { params: { memberId: string } }) => {
  const memberId = params?.memberId;
  return (
    <>
      <MemberDetails memberId={memberId} />
    </>
  );
};

export default MemberPage;
