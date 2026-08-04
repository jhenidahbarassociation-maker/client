"use client";
import DCInput from "@/components/form/DCInput";
import { Button, Col, Flex, Form, Row, Select } from "antd";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userRegisterStep2Schema } from "@/schema/register.schema";
import { useState } from "react";
import { divisionOptions } from "./constant";
import { dcAddress } from "@/utils/dcAdress";

export type updazilaType = {
  upazila: string;
  district: string;
  division: string;
};

type TFormConfig = {
  resolver?: any;
  mode?: "onChange" | "onSubmit" | "onBlur" | "onTouched" | "all";
  defaultValues?: any;
};

// form props type
type TFormProps = {
  setFormStep: (step: number) => void;
  step2FormData: any;
  setStep2FormData: (data: any) => void;
};

const Step2Form = ({
  setFormStep,
  step2FormData,
  setStep2FormData,
}: TFormProps) => {
  //  permanent address state
  const [permanentDivision, setPermanentDivision] = useState<string>();
  const [permanentDistrict, setPermanentDistrict] = useState<string>();

  //  present address state
  const [presentDivision, setPresentDivision] = useState<string>();
  const [presentDistrict, setPresentDistrict] = useState<string>();

  // form submit form
  const onSubmit = async (data: any) => {
    const newData = {
      ...data,
      present: [
        {
          division: data.present_division,
          district: data.present_district,
          upazila: data.present_upazila,
          post_code: data.present_post_code,
          village: data.present_village,
          house_road: data.present_house_road,
        },
      ],
      parmanent: [
        {
          division: data.permanent_division,
          district: data.permanent_district,
          upazila: data.permanent_upazila,
          post_code: data.permanent_post_code,
          village: data.permanent_village,
          house_road: data.permanent_house_road,
        },
      ],
    };

    setStep2FormData(newData);
    setFormStep(3);
  };

  // Configure form with resolver and validation mode
  const formConfig: TFormConfig = {
    resolver: zodResolver(userRegisterStep2Schema),
    mode: "all",
    defaultValues: step2FormData,
  };

  // UseForm Hook
  const methods = useForm<TFormConfig>(formConfig);
  const { handleSubmit, formState } = methods;
  const { isValid } = formState;

  //   ============= address method =============
  //  permanent district and upazila data
  const permanentDistrictData = dcAddress.districtsOf(permanentDivision as any);
  const permanentUpazilaData = dcAddress.upazilasOf(
    permanentDistrict as string
  );

  //  present district and upazila data
  const presentDistrictData = dcAddress.districtsOf(presentDivision as any);
  const presentUpazilaData = dcAddress.upazilasOf(presentDistrict as string);

  //  permanent district and upazila options
  const permanentDistrictOptions = permanentDistrictData.map(
    (item: string) => ({
      label: item,
      value: item,
    })
  );
  const permanentUpazilaOptions = permanentUpazilaData.map(
    (upazila: string) => ({
      label: upazila,
      value: upazila,
    })
  );

  //  present district and upazila options
  const presentDistrictOptions = presentDistrictData.map((item: string) => ({
    label: item,
    value: item,
  }));
  const presentUpazilaOptions = presentUpazilaData.map((upazila: string) => ({
    label: upazila,
    value: upazila,
  }));

  // get the address
  // console.log("address updazla ==>", dcAddress.());

  return (
    <>
      <FormProvider {...methods}>
        <Form
          style={{ marginBottom: 0 }}
          layout="vertical"
          onFinish={handleSubmit(onSubmit)}
        >
          <h2 className="my-6 font-bold text-[21px] text-primary text-center">
            Permanent Address
          </h2>

          <Row gutter={[20, 20]} justify="center">
            <Col xs={24} md={8}>
              <Controller
                name="permanent_division"
                render={({ field, fieldState: { error } }) => (
                  <Form.Item
                    label="Division"
                    validateStatus={error ? "error" : ""}
                    help={error?.message ? "Division is required" : ""}
                    required
                  >
                    <Select
                      {...field}
                      placeholder="Select Division"
                      style={{ width: "100%" }}
                      options={divisionOptions}
                      onChange={(value) => {
                        field.onChange(value);
                        setPermanentDivision(value);
                      }}
                    />
                  </Form.Item>
                )}
              />
            </Col>
            <Col xs={24} md={8}>
              <Controller
                name="permanent_district"
                render={({ field, fieldState: { error } }) => (
                  <Form.Item
                    label="District"
                    validateStatus={error ? "error" : ""}
                    help={error?.message ? "District is required" : ""}
                    required
                  >
                    <Select
                      {...field}
                      placeholder="District"
                      options={permanentDistrictOptions}
                      onChange={(value) => {
                        field.onChange(value);
                        setPermanentDistrict(value);
                      }}
                    />
                  </Form.Item>
                )}
              />
            </Col>
            <Col xs={24} md={8}>
              <Controller
                name="permanent_upazila"
                render={({ field, fieldState: { error } }) => (
                  <Form.Item
                    label="Upazila"
                    validateStatus={error ? "error" : ""}
                    help={error?.message ? "Upazila is required" : ""}
                    required
                  >
                    <Select
                      {...field}
                      placeholder="Upazila"
                      options={permanentUpazilaOptions}
                      onChange={(value) => field.onChange(value)}
                    />
                  </Form.Item>
                )}
              />
            </Col>
          </Row>

          {/* Post Office, Village, House */}
          <Row gutter={[20, 20]} justify="center">
            <Col xs={24} md={8}>
              <DCInput
                label="Post Office/Code"
                name="permanent_post_office"
                type="text"
              />
            </Col>
            <Col xs={24} md={8}>
              <DCInput
                label="Village/Moholla"
                name="permanent_village"
                type="text"
                isRequired
              />
            </Col>
            <Col xs={24} md={8}>
              <DCInput
                label="House/Road"
                name="permanent_house_no"
                type="text"
              />
            </Col>
          </Row>

          <h2 className="my-6 font-bold text-[21px] text-primary text-center">
            Present Address
          </h2>

          <Row gutter={[20, 20]} justify="center">
            <Col xs={24} md={8}>
              <Controller
                name="present_division"
                render={({ field, fieldState: { error } }) => (
                  <Form.Item
                    label="Division"
                    validateStatus={error ? "error" : ""}
                    help={error?.message ? "Division is required" : ""}
                    required
                  >
                    <Select
                      {...field}
                      placeholder="Division"
                      options={divisionOptions}
                      onChange={(value) => {
                        field.onChange(value);
                        setPresentDivision(value);
                      }}
                    />
                  </Form.Item>
                )}
              />
            </Col>
            <Col xs={24} md={8}>
              <Controller
                name="present_district"
                render={({ field, fieldState: { error } }) => (
                  <Form.Item
                    label="District"
                    validateStatus={error ? "error" : ""}
                    help={error?.message ? "District is required" : ""}
                    required
                  >
                    <Select
                      {...field}
                      placeholder="District"
                      options={presentDistrictOptions}
                      onChange={(value) => {
                        field.onChange(value);
                        setPresentDistrict(value);
                      }}
                    />
                  </Form.Item>
                )}
              />
            </Col>
            <Col xs={24} md={8}>
              <Controller
                name="present_upazila"
                render={({ field, fieldState: { error } }) => (
                  <Form.Item
                    label="Upazila"
                    validateStatus={error ? "error" : ""}
                    help={error?.message ? "Upazila is required" : ""}
                    required
                  >
                    <Select
                      {...field}
                      placeholder="Upazila"
                      options={presentUpazilaOptions}
                      onChange={(value) => field.onChange(value)}
                    />
                  </Form.Item>
                )}
              />
            </Col>
          </Row>

          {/* Post Office, Village, House */}
          <Row gutter={[20, 20]} justify="center">
            <Col xs={24} md={8}>
              <DCInput
                label="Post Office/Code"
                name="present_post_office"
                type="text"
              />
            </Col>
            <Col xs={24} md={8}>
              <DCInput
                label="Village/Moholla"
                name="present_village"
                type="text"
                isRequired
              />
            </Col>
            <Col xs={24} md={8}>
              <DCInput label="House/Road" name="present_house_no" type="text" />
            </Col>
          </Row>

          <h2 className="my-6 font-bold text-[21px] text-primary text-center">
            Present Address in English
          </h2>
          <Row gutter={[20, 20]}>
            <Col xs={24}>
              <DCInput
                label="Present Address in English"
                name="present_inenglish"
                type="text"
                isRequired
              />
            </Col>
          </Row>

          {/*  button */}
          <Flex justify="end" gap={10}>
            {/* previous button */}
            <Button
              type="primary"
              htmlType="submit"
              onClick={() => setFormStep(1)}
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

export default Step2Form;
