export interface IMember {
  id: number;
  member_id: number;
  bangla_name: string;
  eng_name: string;
  father_bangla_name: string;
  father_eng_name: string;
  mother_name: string;
  gender: string;
  husband_bangla_name: any;
  husband_eng_name: any;
  nid_number: string;
  bod: string;
  religion: string;
  blood_group: string;
  email: string;
  phone: string;
  whatsapp: string;
  member_category: number;
  telephone: string;
  nominee_name: string;
  relation_nominee: string;
  nominee_nid: string;
  present_inenglish: string;
  bar_enroll_date: string;
  bar_exam_roll: string;
  educations: Education[];
  chambers: any[];
  present: Present[];
  parmanent: Parmanent[];
  category_name: string;
  photo: string;
  status: string;
  member_status: string;
  created_at: string;
}

export interface Education {
  id: number;
  member: number;
  degree: string;
  institution: string;
  passing_year: string;
  department: string;
  grade: string;
}

export interface Present {
  id: number;
  member: number;
  division: string;
  district: string;
  upazila: string;
  post_code: string;
  village: string;
  house_road: string;
}

export interface Parmanent {
  id: number;
  member: number;
  division: string;
  district: string;
  upazila: string;
  post_code: string;
  village: string;
  house_road: string;
}
