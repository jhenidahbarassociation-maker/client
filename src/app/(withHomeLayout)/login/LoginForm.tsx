"use client";
import { setTokenInCookie } from "@/utils/token";
import { Form, Input, Button } from "antd";
import { useEffect } from "react";
import Swal from "sweetalert2";

interface Props {
  email: string;
  password: string;
}

const LoginForm = () => {
  const [form] = Form.useForm();

  const handleLogin = async (values: Props) => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_API}/auth/login/`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        }
      );

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();

      if (data?.access_token && data?.refresh_token) {
        // Call the API route to set cookies
        await setTokenInCookie(data?.access_token, data?.refresh_token);

        Swal.fire({
          title: "Login successful!",
          text: "You have been logged in successfully.",
          icon: "success",
        });

        form.resetFields();
        window.location.href = "/dashboard";
      } else {
        Swal.fire({
          title: "Login declined!",
          text: "Invalid login credentials.",
          icon: "error",
        });
      }
    } catch (error) {
      console.error("Error during login:", error);
      Swal.fire({
        title: "Login failed!",
        text: "An error occurred during login. Please try again.",
        icon: "error",
      });
    }
  };

  // set default value
  useEffect(() => {
    form.setFieldsValue({ email: "admin@gmail.com", password: "alaminadmin" });
  }, [form]);

  return (
    <Form
      layout="vertical"
      onFinish={handleLogin}
      autoComplete="off"
      initialValues={{ email: "", password: "" }}
    >
      <Form.Item
        name="email"
        label="Email"
        rules={[
          { required: true, message: "Please enter your email!" },
          { type: "email", message: "Please enter a valid email!" },
        ]}
      >
        <Input placeholder="Enter email" />
      </Form.Item>

      <Form.Item
        name="password"
        label="Password"
        rules={[
          { required: true, message: "Please enter your password!" },
          { min: 6, message: "Password must be at least 6 characters long!" },
        ]}
      >
        <Input.Password placeholder="Enter password" />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          Login
        </Button>
      </Form.Item>
    </Form>
  );
};

export default LoginForm;
