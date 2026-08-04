"use client";

import DCInput from "@/components/form/DCInput";
import { Button, Col, DatePicker, Flex, Form, Row, Select } from "antd";
import { Controller, FormProvider, useForm, useWatch } from "react-hook-form";
import { bloodGroupOptions, genderOptions, religionOptions } from "./constant";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { userRegisterStep1Schema } from "@/schema/register.schema";
import dayjs from "dayjs";

type TFormConfig = {
  resolver?: any;
  mode?: "onChange" | "onSubmit" | "onBlur" | "onTouched" | "all";
  defaultValues?: any;
};

// form props type
type TFormProps = {
  setFormStep: (step: number) => void;
  step1FormData: any;
  setStep1FormData: (data: any) => void;
};

const Step1Form = ({
  setFormStep,
  step1FormData,
  setStep1FormData,
}: TFormProps) => {
  // gender state
  const [isFemale, setIsFemale] = useState<string | null>(null);
  const [dobDate, setDobDate] = useState<any>(null);

  // Generate random numbers only once
  const [numbers, setNumbers] = useState(() => ({
    num1: Math.floor(Math.random() * 10) + 1,
    num2: Math.floor(Math.random() * 10) + 1,
  }));

  // form submit form
  const onSubmit = async (data: any) => {
    if (!data.bod) {
      const newBod = dobDate;
      data.bod = newBod;
    }

    const newData = {
      ...data,
      captcha_question: `${numbers.num1} + ${numbers.num2}`,
    };
    setFormStep(2);
    setStep1FormData(newData);
  };

  // set datae
  useEffect(() => {
    // Set initial date only once
    setDobDate(dayjs(step1FormData?.bod));
  }, [step1FormData]);

  // Configure form with resolver and validation mode
  const formConfig: TFormConfig = {
    resolver: zodResolver(userRegisterStep1Schema),
    mode: "all",
    defaultValues: { ...step1FormData, bod: dobDate },
  };

  // UseForm Hook
  const methods = useForm<TFormConfig>(formConfig);
  const { handleSubmit, formState } = methods;
  const { isValid } = formState;

  return (
    <>
      <FormProvider {...methods}>
        <Form
          style={{ marginBottom: 0 }}
          layout="vertical"
          onFinish={handleSubmit(onSubmit)}
        >
          <h2 className="my-6 font-bold text-[21px] text-primary text-center">
            Personal Information
          </h2>

          {/* answer  */}
          <Row>
            <Col xs={24}>
              <DCInput
                label={`Please Write Correct Answer. ${numbers.num1} + ${numbers.num2} = ?`}
                name="captcha_answer"
                type="number"
                isRequired
              />
            </Col>
          </Row>

          <Row gutter={[20, 20]} justify="center">
            {/* Name */}
            <Col xs={24} md={12}>
              <DCInput
                isRequired
                label="Name (Bangla)"
                name="bangla_name"
                type="text"
              />
            </Col>
            <Col xs={24} md={12}>
              <DCInput
                isRequired
                label="Name (English)"
                name="eng_name"
                type="text"
              />
            </Col>
          </Row>

          {/* Father Name */}
          <Row gutter={[20, 20]} justify="center">
            <Col xs={24} md={12}>
              <DCInput
                isRequired
                label="Father Name (Bangla)"
                name="father_bangla_name"
                type="text"
              />
            </Col>
            <Col xs={24} md={12}>
              <DCInput
                isRequired
                label="Father Name (English)"
                name="father_eng_name"
                type="text"
              />
            </Col>
          </Row>

          {/* Mother Name and Gender */}
          <Row gutter={[20, 20]} justify="center">
            <Col xs={24} md={12}>
              <DCInput
                label="Mother Name"
                isRequired
                name="mother_name"
                type="text"
              />
            </Col>
            <Col xs={24} md={12}>
              <Controller
                name="gender"
                render={({ field, fieldState: { error } }) => (
                  <Form.Item
                    label="Gender"
                    validateStatus={error ? "error" : ""}
                    help={error?.message ? "Gender is required" : ""}
                    required
                  >
                    <Select
                      {...field}
                      placeholder="Gender"
                      style={{ width: "100%" }}
                      options={genderOptions}
                      onChange={(value) => {
                        field.onChange(value);
                        setIsFemale(value);
                      }}
                    />
                  </Form.Item>
                )}
              />
            </Col>
          </Row>

          {/* is female then husband namd bn and en */}
          {isFemale === "FEMALE" && (
            <Row gutter={[20, 20]} justify="center">
              <Col xs={24} md={12}>
                <DCInput
                  label="Husband Name (Bangla)"
                  name="husband_name_bn"
                  type="text"
                />
              </Col>
              <Col xs={24} md={12}>
                <DCInput
                  label="Husband Name (English)"
                  name="husband_name_en"
                  type="text"
                />
              </Col>
            </Row>
          )}

          {/* NID No and Birth Date */}
          <Row gutter={[20, 20]} justify="center">
            <Col xs={24} md={12}>
              <DCInput
                label="NID No"
                name="nid_number"
                type="number"
                isRequired
              />
            </Col>
            <Col xs={24} md={12}>
              {/* <DCDatePicker label="Birth Date" name="birth_date" /> */}
              <Controller
                name="bod"
                defaultValue={dobDate}
                render={({ field, fieldState: { error } }) => (
                  <Form.Item
                    label="Birth Date"
                    validateStatus={error ? "error" : ""}
                    help={error?.message}
                    required
                  >
                    <DatePicker
                      {...field}
                      value={dobDate}
                      size="large"
                      onChange={(value) => {
                        if (value) {
                          field.onChange(value);
                          setDobDate(value);
                        } else {
                          setDobDate(dobDate);
                        }
                      }}
                    />
                  </Form.Item>
                )}
              />
            </Col>
          </Row>

          {/* Religion and Blood Group */}
          <Row gutter={[20, 20]} justify="center">
            <Col xs={24} md={12}>
              <Controller
                name="religion"
                render={({ field, fieldState: { error } }) => (
                  <Form.Item
                    label="Religion"
                    validateStatus={error ? "error" : ""}
                    help={error?.message ? "Religion is required" : ""}
                    required={true}
                  >
                    <Select
                      {...field}
                      placeholder="Religion"
                      style={{ width: "100%" }}
                      options={religionOptions}
                    />
                  </Form.Item>
                )}
              />
            </Col>
            <Col xs={24} md={12}>
              <Controller
                name="blood_group"
                render={({ field, fieldState: { error } }) => (
                  <Form.Item
                    label="Blood Group"
                    validateStatus={error ? "error" : ""}
                    help={error?.message ? "Blood Group is required" : ""}
                  >
                    <Select
                      {...field}
                      placeholder="Select Blood Group"
                      style={{ width: "100%" }}
                      options={bloodGroupOptions}
                    />
                  </Form.Item>
                )}
              />
            </Col>
          </Row>

          {/* Email and Phone */}
          <Row gutter={[20, 20]} justify="center">
            <Col xs={24} md={12}>
              <DCInput label="Email" name="email" type="email" isRequired />
            </Col>
            <Col xs={24} md={12}>
              <DCInput
                label="Phone (11 digit)"
                name="phone"
                type="number"
                isRequired
              />
            </Col>
          </Row>

          {/* WhatsApp and Telephone */}
          <Row gutter={[20, 20]} justify="center">
            <Col xs={24} md={12}>
              <DCInput label="WhatsApp Number" name="whatsapp" type="number" />
            </Col>
            <Col xs={24} md={12}>
              <DCInput
                label="Telephone/IP Phone"
                name="telephone"
                type="text"
              />
            </Col>
          </Row>

          {/* Nominee and Relation */}
          <Row gutter={[20, 20]} justify="center">
            <Col xs={24} md={12}>
              <DCInput label="Nominee Name" name="nominee_name" type="text" />
            </Col>
            <Col xs={24} md={12}>
              <DCInput
                label="Relation with Nominee"
                name="relation_nominee"
                type="text"
              />
            </Col>
          </Row>

          {/* Nominee NID */}
          <Row gutter={[20, 20]}>
            <Col xs={24} md={12}>
              <DCInput label="Nominee NID" name="nominee_nid" type="number" />
            </Col>
          </Row>

          {/*  button */}
          <Flex justify="end" gap={10}>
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

export default Step1Form;
