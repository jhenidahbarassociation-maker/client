import { dcAddress } from "@/utils/dcAdress";

const divisions = dcAddress?.divisionNames || {};

// division options
export const divisionOptions = Object.values(divisions).map((division) => ({
  label: division,
  value: division,
}));

// religion option
const religions = ["ISLAM", "HINDU", "BUDDHISM", "CHIRSTAIN", "OTHER"];
export const religionOptions = religions.map((religion) => ({
  label: religion,
  value: religion,
}));

// status options
const status = ["PENDING", "ACTIVE", "CANCEL"];
export const statusOptions = status.map((status) => ({
  label: status,
  value: status,
}));

// member type options
const member_type = [
  "ACTIVE_MEMBER",
  "DEFAULTER",
  "DEAD",
  "JUSTICE",
  "RETIRED",
  "TRANSFERRED",
  "SUSPENDED",
  "SANAD_SUSPENDED",
  "GAP",
  "INACTIVE",
];
export const memberTypeOptions = member_type.map((member_type) => ({
  label: member_type,
  value: member_type,
}));

// blood group options
const bloodGroups = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"];
export const bloodGroupOptions = bloodGroups.map((bloodGroup) => ({
  label: bloodGroup,
  value: bloodGroup,
}));

// gender options
const genders = ["MALE", "FEMALE", "OTHER"];
export const genderOptions = genders.map((gender) => ({
  label: gender,
  value: gender,
}));

const roles = ["SUPER_ADMIN", "ADMIN", "SELLER"];
export const roleOptions = roles.map((role) => ({
  label: role,
  value: role,
}));
