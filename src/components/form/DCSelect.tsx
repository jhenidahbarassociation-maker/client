/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Form, Select } from "antd";
import { Controller } from "react-hook-form";

type TSelectProps = {
  label: string;
  name: string;
  options?: { value: string; label: string; disabled?: boolean }[];
  disabled?: boolean;
  mode?: "multiple" | undefined;
  onChange?: (value: any) => void;
};

const DCSelect = ({
  label,
  name,
  options,
  disabled = false,
  mode = undefined,
  onChange,
}: TSelectProps) => {
  return (
    <Controller
      name={name}
      render={({ field, fieldState: { error } }) => (
        <Form.Item label={label}>
          <Select
            {...field}
            placeholder={label}
            style={{ width: "100%" }}
            options={options}
            mode={mode}
            disabled={disabled}
            onChange={onChange}
          />
          {error && <small style={{ color: "red" }}>{error.message}</small>}
        </Form.Item>
      )}
    />
  );
};

export default DCSelect;
