import AdhocCommitte from "./AdhocCommitte";

// Enable dynamic parameters (for route dynamic matching)
export const dynamicParams = true;

interface PageProps {
  params: {
    adHocComm: string;
  };
}

const SubCommitteeDetailsPage = async ({ params }: PageProps) => {
  const { adHocComm } = params;

  // Fetch any required data based on adHocComm (you can replace this with your actual fetching logic)
  // const data = await fetchData(adHocComm);

  return (
    <>
      <AdhocCommitte adHocComm={adHocComm} />
    </>
  );
};

export default SubCommitteeDetailsPage;
