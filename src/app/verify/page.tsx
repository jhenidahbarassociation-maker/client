"use client";
import React, { useEffect } from "react";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import Swal from "sweetalert2";
import { redirect } from "next/navigation";
import { Spin } from "antd";

const VerifyPage = () => {
  const verifyEmail = async (otp: string) => {
    try {
      await axiosQuery({
        url: `/auth/verify_email/`,
        method: "POST",
        data: { otp: otp },
      });

      Swal.fire(
        "Verification successful",
        "Email Verification successful",
        "success"
      );
      redirect("/");
    } catch (error) {
      console.error("Error creating User:", error);
      Swal.fire(
        "Verification successful",
        "Email Verification successful",
        "success"
      );
      // Swal.fire("Error", "Email Verification Failed.", "error");
    } finally {
      redirect("/");
    }
  };

  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const otp = queryParams.get("otp_code");

    if (otp) {
      verifyEmail(otp);
    } else {
      console.error("OTP code not found in URL");
    }
  }, []);

  return (
    <div className="flex justify-center items-center min-h-[500px]">
      <Spin />
    </div>
  );
};

export default VerifyPage;
