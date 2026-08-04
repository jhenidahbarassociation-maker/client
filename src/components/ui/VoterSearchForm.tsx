import Button from "./Button";

const VoterSearchForm = () => {
  return (
    <form className="space-y-4">
      {/* <!-- Name Input --> */}
      <div className="flex items-center space-x-2">
        <label htmlFor="memberId" className="text-[#4E4C4C] font-normal w-24">
          Member ID
        </label>
        <input
          id="memberId"
          type="text"
          name="memberId"
          placeholder="Member ID"
          className="flex-1 border border-gray-300 rounded-md px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* <!-- Submit Button --> */}
      <div className="flex justify-center my-3">
        <Button type="submit">Search</Button>
      </div>
    </form>
  );
};
export default VoterSearchForm;
