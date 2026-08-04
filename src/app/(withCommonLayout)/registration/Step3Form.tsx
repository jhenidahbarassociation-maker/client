"use client";

import DCInput from "@/components/form/DCInput";
import { Button, Col, DatePicker, Flex, Form, Input, Row } from "antd";
import {
  Controller,
  FormProvider,
  useFieldArray,
  useForm,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userRegisterStep3Schema } from "@/schema/register.schema";
import { useEffect, useState } from "react";
import dayjs from "dayjs";

type TFormConfig = {
  resolver?: any;
  mode?: "onChange" | "onSubmit" | "onBlur" | "onTouched" | "all";
  defaultValues?: any;
};
// form props type
type TFormProps = {
  setFormStep: (step: number) => void;
  step3FormData: any;
  setStep3FormData: (data: any) => void;
};
type TEducation = {
  degree: string;
  institution: string;
  passing_year: string;
  department: string;
  grade: string;
};
type TFormData = {
  bar_enroll_date: string | null; // Adjust type based on your date handling
  sanad_number: string;
  educations: TEducation[];
};

const Step3Form = ({
  setFormStep,
  step3FormData,
  setStep3FormData,
}: TFormProps) => {
  const [brEnrollDate, setBarEnrollDate] = useState<any>(null);

  // form submit form
  const onSubmit = async (data: any) => {
    if (!data.bar_enroll_date) {
      const newBrEnrollDate = brEnrollDate;
      data.bar_enroll_date = newBrEnrollDate;
    }

    // new data
    const newData: { educations: TEducation[] } = {
      ...data,
      educations: data.educations,
      sanad_number: data.sanad_number,
    };
    setStep3FormData(newData);
    setFormStep(4);
  };

  // set datae
  useEffect(() => {
    // Set initial date only once
    setBarEnrollDate(dayjs(step3FormData?.bar_enroll_date));
  }, [step3FormData]);

  // Configure form with resolver and validation mode
  const formConfig: TFormConfig = {
    resolver: zodResolver(userRegisterStep3Schema),
    mode: "all",
    defaultValues: step3FormData,
  };

  // UseForm Hook
  const methods = useForm<TFormData>(formConfig);
  const { handleSubmit, formState, control } = methods;
  const { isValid } = formState;

  const { fields, append, remove } = useFieldArray({
    control,
    name: "educations",
  });

  return (
    <>
      <FormProvider {...methods}>
        <Form
          style={{ marginBottom: 0 }}
          layout="vertical"
          onFinish={handleSubmit(onSubmit)}
        >
          <h2 className="my-6 font-bold text-[21px] text-primary text-center">
            Bar Information
          </h2>
          <Row gutter={[20, 20]}>
            <Col xs={24} md={8}>
              <Controller
                name="bar_enroll_date"
                defaultValue={brEnrollDate}
                render={({ field, fieldState: { error } }) => (
                  <Form.Item
                    label="Bar Council Enrollment Date"
                    validateStatus={error ? "error" : ""}
                    help={
                      error?.message
                        ? "Bar Council Enrollment Date is required"
                        : ""
                    }
                    required
                  >
                    <DatePicker
                      {...field}
                      value={brEnrollDate}
                      size="large"
                      onChange={(value) => {
                        if (value) {
                          field.onChange(value);
                          setBarEnrollDate(value);
                        } else {
                          setBarEnrollDate(brEnrollDate);
                        }
                      }}
                    />
                  </Form.Item>
                )}
              />
            </Col>
            <Col xs={24} md={8}>
              <DCInput
                label="Sanad/Licence Number"
                name="sanad_number"
                type="text"
                isRequired
              />
            </Col>
          </Row>

          {/* Education Information */}
          <h2 className="my-6 font-bold text-[21px] text-primary text-center">
            Education Information
          </h2>
          <Row>
            {/* <Form.List name="educations">
              {(fields, { add, remove }) => (
                <>
                  {fields &&
                    fields?.map(({ key, name, ...restField }) => (
                      <div key={key} className="flex gap-4">
                        <Form.Item
                          {...restField}
                          name={[name, "degree"]}
                          fieldKey={["degree"]}
                        >
                          <Input placeholder="Degree" />
                        </Form.Item>
                        <Form.Item
                          {...restField}
                          name={[name, "institution"]}
                          fieldKey={["institution"]}
                        >
                          <Input placeholder="Institution" />
                        </Form.Item>
                        <Form.Item
                          {...restField}
                          name={[name, "passing_year"]}
                          fieldKey={["passing_year"]}
                        >
                          <Input placeholder="Passing Year" type="number" />
                        </Form.Item>
                        <Form.Item
                          {...restField}
                          name={[name, "department"]}
                          fieldKey={["department"]}
                        >
                          <Input placeholder="Department" />
                        </Form.Item>
                        <Form.Item
                          {...restField}
                          name={[name, "grade"]}
                          fieldKey={["grade"]}
                        >
                          <Input placeholder="Grade" type="text" />
                        </Form.Item>
                        <Button onClick={() => remove(name)}>Remove</Button>
                      </div>
                    ))}
                  <Button onClick={() => add()}>Add Education</Button>
                </>
              )}
            </Form.List> */}
            {fields.map((field, index) => (
              <div key={field.id} className="flex gap-4 items-center">
                <Controller
                  name={`educations.${index}.degree`}
                  control={control}
                  render={({ field }) => (
                    <Form.Item label="Degree">
                      <Input {...field} placeholder="Degree" />
                    </Form.Item>
                  )}
                />
                <Controller
                  name={`educations.${index}.institution`}
                  control={control}
                  render={({ field }) => (
                    <Form.Item label="Institution">
                      <Input {...field} placeholder="Institution" />
                    </Form.Item>
                  )}
                />
                <Controller
                  name={`educations.${index}.passing_year`}
                  control={control}
                  render={({ field }) => (
                    <Form.Item label="Passing Year">
                      <Input
                        {...field}
                        placeholder="Passing Year"
                        type="number"
                      />
                    </Form.Item>
                  )}
                />
                <Controller
                  name={`educations.${index}.department`}
                  control={control}
                  render={({ field }) => (
                    <Form.Item label="Department">
                      <Input {...field} placeholder="Department" />
                    </Form.Item>
                  )}
                />
                <Controller
                  name={`educations.${index}.grade`}
                  control={control}
                  render={({ field }) => (
                    <Form.Item label="Grade">
                      <Input {...field} placeholder="Grade" type="text" />
                    </Form.Item>
                  )}
                />
                <Button onClick={() => remove(index)}>Remove</Button>
              </div>
            ))}
            <Button
              type="dashed"
              onClick={() =>
                append({
                  degree: "",
                  institution: "",
                  passing_year: "",
                  department: "",
                  grade: "",
                })
              }
            >
              Add Education
            </Button>
          </Row>
          {/* <Row>
            <Col xs={24}>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="text-gray-700 text-left">
                      <th className="border text-[11px] border-[#ddd] px-4 py-2">
                        পাশের বিবরণ
                      </th>
                      <th className="border text-[11px] border-[#ddd] px-4 py-2">
                        বোর্ড/বিশ্ববিদ্যালয়
                      </th>
                      <th className="border text-[11px] border-[#ddd] px-4 py-2">
                        পাশের সন
                      </th>
                      <th className="border text-[11px] border-[#ddd] px-4 py-2">
                        শ্রেনী/বিভাগ
                      </th>
                      <th className="border text-[11px] border-[#ddd] px-4 py-2">
                        জিপিএ
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...Array(5)].map((_, index) => (
                      <tr key={index}>
                        <td className="border border-[#ddd] px-4 py-2">
                          <DCInput
                            placeholder="Degree Title"
                            type="text"
                            name={`degree_title_${index}`}
                          />
                        </td>
                        <td className="border border-[#ddd] px-4 py-2">
                          <DCInput
                            placeholder="Board/University"
                            type="text"
                            name={`institute_name_${index}`}
                          />
                        </td>
                        <td className="border border-[#ddd] px-4 py-2">
                          <DCInput
                            placeholder="Passing Year"
                            type="text"
                            name={`passing_year_${index}`}
                          />
                        </td>
                        <td className="border border-[#ddd] px-4 py-2">
                          <DCInput
                            placeholder="Class/Division"
                            type="text"
                            name={`division_department_${index}`}
                          />
                        </td>
                        <td className="border border-[#ddd] px-4 py-2">
                          <DCInput
                            placeholder="GPA"
                            type="text"
                            name={`gpa_${index}`}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Col>
          </Row> */}

          {/*  button */}
          <Flex justify="end" gap={10}>
            <Button
              type="primary"
              htmlType="button"
              onClick={() => setFormStep(2)}
              className="dcPrevBtn"
            >
              Previous
            </Button>
            <Button
              className="dcNextBtn"
              type="primary"
              disabled={!isValid}
              htmlType="submit"
            >
              Next
            </Button>
          </Flex>
        </Form>
      </FormProvider>
    </>
  );
};

export default Step3Form;
