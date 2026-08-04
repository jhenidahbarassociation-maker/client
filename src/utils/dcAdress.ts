import bdAddresses from "@/assets/json/dc-address.json"; // Import data from the JSON file

type DivisionName =
  | "Barisal"
  | "Chattogram"
  | "Dhaka"
  | "Mymensingh"
  | "Khulna"
  | "Rajshahi"
  | "Rangpur"
  | "Sylhet";

interface IAddress {
  upazila: string;
  district: string;
  division: DivisionName | string; // Use the DivisionName type
}

class Address {
  private data: IAddress[] = bdAddresses; // Directly use the imported data

  // Get districts from a specific division
  districtsOf(divisionName: DivisionName): string[] {
    return this.data
      .filter((item) => item.division === divisionName)
      .map((item) => item.district)
      .filter((value, index, self) => self.indexOf(value) === index); // Remove duplicates
  }

  // Get upazilas from a specific district
  upazilasOf(districtName: string): string[] {
    return this.data
      .filter((item) => item.district === districtName)
      .map((item) => item.upazila)
      .filter((value, index, self) => self.indexOf(value) === index); // Remove duplicates
  }

  // Get all division names
  get divisionNames(): string[] {
    return this.data
      .map((item) => item.division)
      .filter((value, index, self) => self.indexOf(value) === index); // Remove duplicates
  }
}

// Export the Address class instance
export const dcAddress = new Address();
