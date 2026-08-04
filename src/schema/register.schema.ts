import { z } from "zod";

//  step form 1  schema
export const userRegisterStep1Schema = z.object({
  captcha_answer: z.string().nonempty("Captcha answer is required."),
  captcha_question: z.string().optional(),
  bangla_name: z.string().nonempty("Bangla name is required."),
  eng_name: z.string().nonempty("English name is required."),
  father_bangla_name: z.string().nonempty("Father's Bangla name is required."),
  father_eng_name: z.string().nonempty("Father's English name is required."),
  mother_name: z.string().nonempty("Mother's name is required."),
  gender: z.string().nonempty("Gender is required."),
  husband_name_bn: z.string().optional(),
  husband_name_en: z.string().optional(),
  nid_number: z.string().nonempty("NID number is required."),
  bod: z.any(),
  religion: z.string().nonempty("Religion is required."),
  blood_group: z.string().optional(),
  email: z
    .string()
    .email("Invalid email format.")
    .nonempty("Email is required."),
  phone: z
    .string()
    .regex(/^\d{11}$/, "Phone number must be 11 digits.")
    .nonempty("Phone number is required."),
  whatsapp: z.string().optional(),
  telephone: z.string().optional(),
  nominee_name: z.string().optional(),
  relation_nominee: z.string().optional(),
  nominee_nid: z.string().optional(),
});

//  step form 2 validation schema
export const userRegisterStep2Schema = z.object({
  permanent_division: z
    .string()
    .min(1, { message: "Permanent Division is required" }),
  permanent_district: z
    .string()
    .min(1, { message: "Permanent District is required" }),
  permanent_upazila: z
    .string()
    .min(1, { message: "Permanent Upazila is required" }),
  permanent_post_office: z
    .string()
    .min(1, { message: "Post Office is required" })
    .optional(),
  permanent_village: z
    .string()
    .min(1, { message: "Village/Moholla is required" }),
  permanent_house_no: z
    .string()
    .min(1, { message: "House/Road is required" })
    .optional(),
  present_division: z
    .string()
    .min(1, { message: "Present Division is required" }),
  present_district: z
    .string()
    .min(1, { message: "Present District is required" }),
  present_upazila: z
    .string()
    .min(1, { message: "Present Upazila is required" }),
  present_post_office: z
    .string()
    .min(1, { message: "Post Office is required" })
    .optional(),
  present_village: z
    .string()
    .min(1, { message: "Village/Moholla is required" }),
  present_house_no: z
    .string()
    .min(1, { message: "House/Road is required" })
    .optional(),
  present_inenglish: z
    .string()
    .min(1, { message: "Present Address in English is required" }),
});

// step form 3 validation schema
export const userRegisterStep3Schema = z.object({
  bar_enroll_date: z.any().refine((val) => val !== undefined && val !== null, {
    message: "Bar Council Enrollment Date is required",
  }),
  sanad_number: z.string().min(1, { message: "Sanad Number is required" }),
  educations: z
    .array(
      z.object({
        degree: z.string().min(1, { message: "Degree is required" }),
        institution: z.string().min(1, { message: "Institution is required" }),
        passing_year: z
          .string()
          .min(1, { message: "Passing Year is required" }),
        department: z.string().min(1, { message: "Department is required" }),
        grade: z.string().min(1, { message: "Grade is required" }),
      })
    )
    .optional(),
});

// step form 4 validation schema
export const userRegisterStep4Schema = z.object({
  photo: z.any().refine((val) => val !== undefined && val !== null, {
    message: "Photo is required",
  }),
});
