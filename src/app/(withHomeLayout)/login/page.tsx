import React from "react";
import LoginForm from "./LoginForm";
import { Card } from "antd";

const LoginPage: React.FC = () => {
  return (
    <div className="bg-gray-200 min-h-[500px] flex justify-center items-center">
      <Card
        title="Login"
        style={{ width: 400, margin: "auto", border: "1px solid lightgray" }}
      >
        <LoginForm />
      </Card>
    </div>
  );
};

export default LoginPage;
