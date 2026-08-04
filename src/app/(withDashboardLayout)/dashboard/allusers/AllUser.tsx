"use client";

import React, { useEffect, useState } from "react";
import {
  Button,
  Input,
  Table,
  Form,
  Space,
  Spin,
  Upload,
  UploadProps,
  Select,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { ColumnsType } from "antd/es/table";
import { AnyObject } from "antd/es/_util/type";
import ReusableModal from "@/components/ui/ReusableModal";
import DeleteModal from "@/components/ui/DeleteModal";
import { FaPen, FaSpinner, FaTrash } from "react-icons/fa6";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import Swal from "sweetalert2";
import Image from "next/image";
import {
  genderOptions,
  roleOptions,
} from "@/app/(withCommonLayout)/registration/constant";
const AllUser = () => {
  const [data, setData] = useState<any[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [pagination, setPagination] = useState({
    total: 0,
    current_page: 1,
    page_size: 10,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isDeleteModalVisible, setDeleteModalOpen] = useState(false);
  const [selectedKey, setSelectedKey] = useState<number | null>(null);
  const [fileList, setFileList] = useState<any[]>([]);
  const [form] = Form.useForm();

  const handleUpload: UploadProps["onChange"] = ({ fileList }) => {
    setFileList(fileList);
  };

  // Fetch data
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/admin/alluser/?page=${pagination.current_page}&page_size=${pagination.page_size}`,
        method: "GET",
        params: {},
      });

      if (response.status === 200) {
        setData(response.data);
        setFilteredData(response?.data);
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
      setSelectedRecord(record);
      form.setFieldsValue(record);
    }
  };

  // add / edit data
  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      const values = await form.validateFields();

      if (selectedRecord) {
        const response = await axiosQuery({
          url: `/admin/user/${selectedRecord.id}/`,
          method: "PATCH",
          data: values,
        });

        if (response.success) {
          Swal.fire("User Updated", "User updated successfully.", "success");
          fetchData();
        } else {
          Swal.fire("Error", "Failed to update User.", "error");
        }
      } else {
        console.log("addd record");
        // Add mode
        const response = await axiosQuery({
          url: "/auth/register/",
          method: "POST",
          data: values,
        });

        if (response.success) {
          Swal.fire(
            "User registration successfull.",
            "Check your email for verify.",
            "success"
          );
          fetchData();
        } else {
          Swal.fire("Error", "Failed to create User.", "error");
        }
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      Swal.fire("Error", "Failed to process request.", "error");
    } finally {
      handleReset();
      setIsLoading(false);
    }
  };

  // handle Delete data
  const handleDelete = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/user/${selectedRecord.id}/`,
        method: "DELETE",
      });

      if (response.success) {
        Swal.fire("Deleted", "User deleted successfully.", "success");
        fetchData();
      } else {
        Swal.fire("Error", "Failed to delete User.", "error");
      }
    } catch (error) {
      console.error("Error deleting User:", error);
      Swal.fire("Error", "Failed to delete User.", "error");
    } finally {
      handleReset();
      setIsLoading(false);
    }
  };

  // Handle search
  useEffect(() => {
    if (pagination.current_page && pagination.page_size) {
      fetchData();
    }
  }, [pagination.current_page, pagination.page_size]);

  // Handle search
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchTerm = e.target.value.toLowerCase();

    const filtered = data.filter(
      (item) =>
        item.id.toString().toLowerCase().includes(searchTerm) ||
        item.email.toLowerCase().includes(searchTerm)
    );

    setFilteredData(filtered);
    setPagination({ ...pagination, current_page: 1 });
  };

  // Handle pagination change
  const handleTableChange = (paginationData: any) => {
    setPagination((prev) => ({
      ...prev,
      current_page: paginationData.current,
      page_size: paginationData.pageSize,
    }));
  };

  // handle reset field
  const handleReset = () => {
    setIsModalVisible(false);
    setDeleteModalOpen(false);
    setSelectedRecord(null);
    form.resetFields();
    setIsLoading(false);
  };

  // Define the possible roles as a union type
  type Role = "SUPER_ADMIN" | "SELLER" | "ADMIN";

  // Define the type for the roleStyles object
  const roleStyles: Record<Role, string> = {
    SUPER_ADMIN: "bg-red-500 text-white px-2 py-1 rounded",
    SELLER: "bg-green-500 text-white px-2 py-1 rounded",
    ADMIN: "bg-blue-500 text-white px-2 py-1 rounded",
  };

  const columns: ColumnsType<AnyObject> = [
    {
      title: "Image",
      dataIndex: "image",
      key: "image",
      fixed: "left",
      width: 100,
      render: (_, record) => {
        return (
          <div className="w-10 h-10">
            <Image
              src={
                record?.image
                  ? record.image
                  : "https://cdn-icons-png.flaticon.com/512/21/21104.png"
              }
              alt={record.title || "Event Image"}
              className="w-full h-full object-cover"
              width={80}
              height={80}
            />
          </div>
        );
      },
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
      render: (role: string) => {
        // Ensure type safety for unknown roles
        const style =
          roleStyles[role as Role] ||
          "bg-gray-500 text-white px-2 py-1 rounded";
        return <span className={style}>{role}</span>;
      },
    },

    {
      title: "Actions",
      key: "actions",
      width: 100,
      fixed: "right",
      align: "center",
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<FaPen className="size-5 hover:text-blue-800" />}
            onClick={() => openModal(record)}
          ></Button>
          {/* <Button
            type="link"
            danger
            icon={<FaTrash className="size-5 hover:text-red-800" />}
            onClick={() => {
              setSelectedKey(record.id);
              setDeleteModalOpen(true);
            }}
          ></Button> */}
        </Space>
      ),
    },
  ];

  return (
    <div className="relative">
      <div>
        <h1 className="text-2xl font-bold text-center text-primary">
          User Management
        </h1>

        <div className="flex justify-between gap-5 items-center mb-5">
          <Button
            type="primary"
            className="bg-primary"
            icon={<PlusOutlined />}
            onClick={() => openModal(null)}
          >
            Add User
          </Button>
          <Input
            placeholder="Search by Title or id"
            onChange={(e) => handleSearch(e)}
            style={{ maxWidth: "250px", width: "30%" }}
          />
        </div>
        <Table
          rowKey="id"
          columns={columns}
          pagination={{
            current: pagination.current_page,
            pageSize: pagination.page_size,
            total: pagination.total,
            showSizeChanger: true,
            pageSizeOptions: ["10", "25", "50"],
          }}
          onChange={handleTableChange}
          dataSource={filteredData ? filteredData : data}
          scroll={{ x: "max-content" }}
          className="custom-table"
          bordered={true}
          loading={isLoading}
        />
        <ReusableModal
          className="lg:w-4xl md:w-3xl w-[90%]"
          title={selectedRecord ? "Edit User" : "Add User"}
          visible={isModalVisible}
          onClose={() => handleReset()}
          onConfirm={handleSubmit}
          content={
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
              {selectedRecord ? (
                <>
                  <Form.Item name="username" label="Username">
                    <Input placeholder="Enter your username" />
                  </Form.Item>
                  <Form.Item name="first_name" label="First Name">
                    <Input placeholder="Enter your First name" />
                  </Form.Item>
                  <Form.Item name="last_name" label="Last Name">
                    <Input placeholder="Enter your Last Name" />
                  </Form.Item>
                  <Form.Item
                    name="email"
                    label="Email Address"
                    rules={[
                      { required: true, message: "Please enter the Email" },
                    ]}
                  >
                    <Input
                      placeholder="Enter your Last Name"
                      type="email"
                      disabled
                    />
                  </Form.Item>
                  <Form.Item
                    name="role"
                    label="Role"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please select a role",
                      },
                    ]}
                  >
                    <Select
                      placeholder="Select Role"
                      options={roleOptions}
                    ></Select>
                  </Form.Item>

                  <Form.Item
                    name="images"
                    label="Upload Images"
                    valuePropName="fileList"
                    getValueFromEvent={(e) => e && e.fileList}
                    rules={
                      selectedRecord
                        ? []
                        : [
                            {
                              required: true,
                              message: "Please upload images",
                            },
                          ]
                    }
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
                </>
              ) : (
                <>
                  <Form.Item
                    name="email"
                    label="Email Address"
                    rules={[
                      { required: true, message: "Please enter the Email" },
                    ]}
                  >
                    <Input placeholder="Enter your Last Name" type="email" />
                  </Form.Item>
                  <Form.Item
                    name="password"
                    label="Password"
                    rules={[
                      { required: true, message: "Please enter password" },
                    ]}
                  >
                    <Input placeholder="Enter your password" type="password" />
                  </Form.Item>
                  <Form.Item
                    name="confirm_password"
                    label="Confirm password"
                    rules={[
                      { required: true, message: "Please enter password" },
                    ]}
                  >
                    <Input
                      placeholder="Enter your confirm password"
                      type="password"
                    />
                  </Form.Item>
                  <Form.Item
                    name="role"
                    label="Role"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please select a role",
                      },
                    ]}
                  >
                    <Select
                      placeholder="Select Role"
                      options={roleOptions}
                    ></Select>
                  </Form.Item>
                </>
              )}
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
                      {selectedRecord ? "Updating" : "Creating"}{" "}
                      <FaSpinner className="animate-spin text-lg" />
                    </span>
                  ) : (
                    <span>Submit</span>
                  )}
                </Button>
              </div>
            </Form>
          }
        />

        <DeleteModal
          isOpen={isDeleteModalVisible}
          onConfirm={() => handleDelete()}
          onClose={handleReset}
          title="User"
          loading={isLoading}
        />
      </div>
    </div>
  );
};

export default AllUser;
