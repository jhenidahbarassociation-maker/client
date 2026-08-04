/* eslint-disable react/jsx-key */
"use client";

import React, { useEffect, useState } from "react";
import { Button, Input, Form, Card, Upload, UploadProps } from "antd";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import ReusableModal from "@/components/ui/ReusableModal";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import Swal from "sweetalert2";
import Image from "next/image";
import LogoutButton from "@/components/ui/LogoutButton";
import imageUploadCloudinary from "@/utils/imageUploadCloudinary";
import { AnyObject } from "antd/es/_util/type";
import { FaSpinner } from "react-icons/fa6";

export type TUser = {
  id: number;
  username: null | string;
  first_name: null | string;
  last_name: null | string;
  email: string;
  image: null | string;
};
const SettingsPage = () => {
  const [data, setData] = useState<TUser | any>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<any[]>([]);

  // Handle file changes
  const handleUpload: UploadProps["onChange"] = ({ fileList }) => {
    setFileList(fileList);
  };

  // Fetch data
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/auth/me/`,
        method: "GET",
        params: {},
      });

      if (response.status === 200) {
        setData(response.data);
        // console.log("Data fetched successfully:", response.data);
      } else {
        console.error("Error fetching data:", response.error);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Open Add/Edit modal
  const openModal = (record: null | AnyObject) => {
    form.setFieldsValue(null);
    setIsModalVisible(true);
    if (record) {
      form.setFieldsValue(data);
    }
  };

  // add / edit data
  const handleSubmit = async () => {
    setIsLoading(true);
    const values = await form.validateFields();
    let imageUrl = data.image || "";

    if (fileList.length > 0) {
      const url = await imageUploadCloudinary(fileList[0].originFileObj);
      imageUrl = url;
    }
    const updatedData = {
      username: values.username,
      first_name: values.first_name,
      last_name: values.last_name,
      email: values.email,
      image: imageUrl,
    };

    try {
      const response = await axiosQuery({
        url: `/auth/me/update/`,
        method: "PATCH",
        data: updatedData,
      });

      if (response.success) {
        Swal.fire("User Updated", "User updated successfully.", "success");
        fetchData();
      } else {
        Swal.fire("Error", "Failed to update User.", "error");
      }
    } catch (error) {
      console.error("Error updating User:", error);
      Swal.fire("Error", "Failed to update User.", "error");
    } finally {
      handleReset();
    }
  };

  // handle reset field
  const handleReset = () => {
    setIsModalVisible(false);
    form.resetFields();
    setIsLoading(false);
  };

  return (
    <div className="relative">
      <div>
        <h1 className="text-2xl font-bold text-center text-primary mb-5">
          My Profile
        </h1>

        <Card
          loading={isLoading}
          className="w-full max-w-4xl  mx-auto border border-gray-300"
          actions={[
            <Button
              icon={<EditOutlined />}
              type="primary"
              key="edit"
              onClick={() => openModal(data)}
            >
              Edit Profile
            </Button>,

            <LogoutButton />,
          ]}
        >
          <div className="flex lg:flex-row md:flex-row flex-col gap-5">
            <div className="flex justify-center w-full p-4">
              <Image
                src={
                  data?.image
                    ? data.image
                    : "https://cdn-icons-png.flaticon.com/512/21/21104.png"
                }
                className="border"
                alt={data?.username || "user image"}
                width={300}
                height={300}
              />
            </div>

            <div className="w-full p-4 md:border-l border-0">
              <div className="text-center">
                <h2 className="text-xl font-bold text-primary">
                  {data?.first_name || "First Name"}{" "}
                  {data?.last_name || "Last Name"}
                </h2>
                <p className="text-gray-500">
                  {data.username || "No Username Provided"}
                </p>
                <p className="text-secondary text-md">{data.email}</p>
              </div>
              <div className="mt-4">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-500">First Name:</span>
                  <span>{data.first_name || "Not Provided"}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-500">Last Name:</span>
                  <span>{data.last_name || "Not Provided"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Username:</span>
                  <span>{data.username || "Not Provided"}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <ReusableModal
          className="lg:w-4xl md:w-3xl w-[90%]"
          title={"Edit User"}
          visible={isModalVisible}
          onClose={() => handleReset()}
          onConfirm={handleSubmit}
          content={
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
              defaultValue={data}
            >
              <Form.Item name="username" label="Username">
                <Input placeholder="Enter your username" />
              </Form.Item>
              <Form.Item name="first_name" label="First Name">
                <Input placeholder="Enter your First name" />
              </Form.Item>
              <Form.Item name="last_name" label="Last Name">
                <Input placeholder="Enter your Last Name" />
              </Form.Item>

              <Form.Item name="email" label="Email Address">
                <Input
                  placeholder="Enter your Last Name"
                  type="email"
                  disabled
                />
              </Form.Item>

              <Form.Item
                name="images"
                label="Upload Images"
                valuePropName="fileList"
                getValueFromEvent={(e) => e && e.fileList}
              >
                <Upload
                  listType="picture-card"
                  fileList={fileList}
                  onChange={handleUpload}
                  beforeUpload={() => false}
                >
                  <div>
                    <PlusOutlined />
                    <div style={{ marginTop: 8 }}>Upload</div>
                  </div>
                </Upload>
              </Form.Item>
              <div className="flex gap-5 justify-end items-center py-3">
                <Button
                  className="bg-red-500 text-white border-red-500 font-semibold"
                  onClick={() => handleReset()}
                >
                  Cancel
                </Button>
                <Button
                  htmlType="submit"
                  disabled={isLoading}
                  className="border transition ease-in-out bg-primary duration-300 border-primary shadow-2xl  text-[#ffff] text-sm font-semibold px-4 md:px-5 py-2 flex items-center gap-1 text-center disabled:opacity-80 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <span className="flex justify-center items-center gap-3">
                      Updating <FaSpinner className="animate-spin text-lg" />
                    </span>
                  ) : (
                    <span>Submit</span>
                  )}
                </Button>
              </div>
            </Form>
          }
        />
      </div>
    </div>
  );
};

export default SettingsPage;
