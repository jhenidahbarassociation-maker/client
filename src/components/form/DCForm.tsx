"use client";

import { Form } from "antd";
import { ReactNode } from "react";
import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";

type TFormConfig = {
  defaultValues?: Record<string, any>;
  resolver?: any;
  mode?: "onChange" | "onSubmit" | "onBlur" | "onTouched" | "all";
};

type TFormProps = {
  onSubmit: SubmitHandler<any>;
  children: ReactNode;
  defaultValues?: Record<string, any>;
  resolver?: any;
  isSuccessfull?: boolean;
  mode?: "onChange" | "onSubmit" | "onBlur" | "onTouched" | "all";
};

const DCForm = ({
  onSubmit,
  children,
  defaultValues,
  resolver,
  isSuccessfull,
  mode,
}: TFormProps) => {
  const formConfig: TFormConfig = {};

  if (defaultValues) {
    formConfig["defaultValues"] = defaultValues;
  }
  if (resolver) {
    formConfig["resolver"] = resolver;
  }
  if (mode) {
    formConfig["mode"] = mode;
  }

  const methods = useForm(formConfig);

  const submit: SubmitHandler<FieldValues> = async (data) => {
    console.log("check the form  PHForm ==>", isSuccessfull);
    const { reset } = methods;
    onSubmit(data);
    if (isSuccessfull) {
      reset();
    }
  };

  return (
    <FormProvider {...methods}>
      <Form
        style={{ marginBottom: 0 }}
        layout="vertical"
        onFinish={methods.handleSubmit(submit)}
      >
        {children}
      </Form>
    </FormProvider>
  );
};

export default DCForm;
