"use client";

import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { userRegisterStep4Schema } from "@/schema/register.schema";
import imageUploadCloudinary from "@/utils/imageUploadCloudinary";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Col, Flex, Form, Input, Row } from "antd";
import dayjs from "dayjs";
import { useState } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import Swal from "sweetalert2";

type TFormConfig = {
  resolver?: any;
  mode?: "onChange" | "onSubmit" | "onBlur" | "onTouched" | "all";
  defaultValues?: any;
};

//  form pros type
type TFormProps = {
  setFormStep: (step: number) => void;
  step4FormData: any;
  setStep4FormData: (data: any) => void;
  mergedFormData: any;
};

const Step4Form = ({
  setFormStep,
  step4FormData,
  setStep4FormData,
  mergedFormData,
}: TFormProps) => {
  const [isLoading, setIsLoading] = useState(false);

  // Configure form with resolver and validation mode
  const formConfig: TFormConfig = {
    mode: "all",
    defaultValues: step4FormData,
    resolver: zodResolver(userRegisterStep4Schema),
  };

  // UseForm Hook
  const methods = useForm<TFormConfig>(formConfig);
  const { handleSubmit, formState } = methods;
  const { isValid } = formState;

  // form submit form
  const onSubmit = async (data: any) => {
    setStep4FormData(data);
    // remove undefined value from mergedFormData
    const filteredMergedFormData: any = Object.fromEntries(
      Object.entries(mergedFormData).filter(([_, value]) => value !== undefined)
    );

    try {
      // Show loading alert
      Swal.fire({
        title: "Processing...",
        text: "Please wait while we process your request.",
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading(); // Show the loading spinner
        },
      });

      // Start the API call
      setIsLoading(true);

      // demo photo
      let imageUrl = "https://cdn-icons-png.flaticon.com/512/21/21104.png";

      if (data.photo) {
        const url = await imageUploadCloudinary(data.photo);
        imageUrl = url;
      }
      const newDoB = dayjs(data.bod).format("YYYY-MM-DD");
      const newBrEnrollDate = dayjs(data.bar_enroll_date).format("YYYY-MM-DD");
      const newData = {
        ...filteredMergedFormData,
        photo: imageUrl,
        bar_enroll_date: newBrEnrollDate,
        bod: newDoB,
      };
      const response = await axiosQuery({
        url: "/member/registration/",
        method: "POST",
        data: newData,
      });

      // Close loading alert
      Swal.close();

      // Show success or error alert based on the response
      if (response.success) {
        Swal.fire({
          title: "Created Successfully!",
          text: "Okalot Name created successfully.",
          icon: "success",
          draggable: true,
          timer: 2500,
          showConfirmButton: false,
        });
      } else {
        Swal.fire({
          title: "Error",
          text: "Failed to create Okalot Name.",
          icon: "error",
          draggable: true,
          timer: 2500,
          showConfirmButton: false,
        });
      }
    } catch (error: any) {
      // Close loading alert in case of an error
      Swal.close();

      Swal.fire({
        title: "Error",
        text: error?.response?.data?.message || "An unexpected error occurred.",
        icon: "error",
        draggable: true,
        timer: 2500,
        showConfirmButton: false,
      });
    } finally {
      // Reset form and update the loading state
      methods.reset();
      setIsLoading(false);
    }

    setFormStep(5);
  };

  return (
    <>
      <FormProvider {...methods}>
        <Form
          style={{ marginBottom: 0 }}
          layout="vertical"
          onFinish={handleSubmit(onSubmit)}
        >
          <h2 className="my-6 font-bold text-[21px] text-primary text-center">
            Photos and Files
          </h2>
          <Row gutter={[20, 20]}>
            <Col xs={24} md={12}>
              {/* <DCInput label="Photo" name="photo" type="file" /> */}
              <Controller
                name="photo"
                render={({
                  field: { onChange, onBlur, name, ref },
                  fieldState: { error },
                }) => (
                  <Form.Item
                    label="Photo"
                    validateStatus={error ? "error" : ""}
                    help={error?.message ? "Photo is required" : ""}
                    required
                  >
                    <Input
                      type="file"
                      name={name}
                      onBlur={onBlur}
                      ref={ref}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        const file = e.target.files?.[0];
                        onChange(file);
                      }}
                    />
                  </Form.Item>
                )}
              />
            </Col>
          </Row>

          {/*  button */}
          <Flex justify="end" gap={10}>
            <Button
              type="primary"
              htmlType="button"
              onClick={() => setFormStep(3)}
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
              Submit
            </Button>
          </Flex>
        </Form>
      </FormProvider>
    </>
  );
};

export default Step4Form;
