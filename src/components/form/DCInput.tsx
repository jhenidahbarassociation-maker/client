"use client";

import { Form, Input } from "antd";
import { Controller } from "react-hook-form";

type TInputProps = {
  type: string;
  name: string;
  label?: string;
  placeholder?: string;
  isRequired?: boolean;
};
const DCInput = ({
  type,
  name,
  label = "",
  placeholder = "",
  isRequired = false,
}: TInputProps) => {
  return (
    <Controller
      name={name}
      render={({ field, fieldState: { error } }) => (
        <Form.Item label={label} required={isRequired}>
          <Input
            placeholder={placeholder ? placeholder : label}
            {...field}
            id={name}
            type={type}
            defaultValue={field.value}
          />
          {error && <small style={{ color: "red" }}>{error.message}</small>}
        </Form.Item>
      )}
    />
  );
};

export default DCInput;
