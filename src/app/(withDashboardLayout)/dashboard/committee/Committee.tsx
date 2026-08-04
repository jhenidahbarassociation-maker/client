"use client";

import React, { useEffect, useState } from "react";
import { Button, Input, Table, Form, Space, Select } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { ColumnsType } from "antd/es/table";
import { AnyObject } from "antd/es/_util/type";
import ReusableModal from "@/components/ui/ReusableModal";
import DeleteModal from "@/components/ui/DeleteModal";
import { FaPen, FaSpinner, FaTrash } from "react-icons/fa6";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import Swal from "sweetalert2";
import moment from "moment";
import { positions } from "./commiee";

const Committee = () => {
  const [data, setData] = useState<any[]>([]);
  const [memberData, setMemberData] = useState<any[]>([]);
  const [searchText, setSearchText] = useState("");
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
  const [form] = Form.useForm();

  // Fetch data
  const fetchMemberArray = async () => {
    setIsLoading(true);
    try {
      setIsLoading(true);
      const response = await axiosQuery({
        url: `/member/listofarray/`,
        method: "GET",
      });
      // console.log(response);
      if (response.success) {
        setMemberData(response.data);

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

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/committee/list/?page=${pagination.current_page}&page_size=${pagination.page_size}`,
        method: "GET",
      });

      if (response.success) {
        setData(response.data.results);
        setPagination((prev) => ({
          ...prev,
          page_size: response.data.page_size,
          current_page: response.data.current_page,
          total: response.data.total_data_count,
        }));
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
    fetchMemberArray();
  }, []);

  // Open Add/Edit modal
  const openModal = (record: null | AnyObject) => {
    form.setFieldsValue(null);
    setIsModalVisible(true);
    if (record) {
      const recordWithDateConverted = {
        ...record,
        function_date: record.function_date
          ? moment(record.function_date, "YYYY-MM-DD")
          : null,
      };
      setSelectedRecord(recordWithDateConverted);
      form.setFieldsValue(recordWithDateConverted);
    }
  };

  // add / edit data
  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      const values = await form.validateFields();

      if (selectedRecord) {
        const response = await axiosQuery({
          url: `/committee/${selectedRecord.id}/`,
          method: "PATCH",
          data: values,
        });

        if (response.success) {
          Swal.fire(
            "Committee Updated",
            "Committee updated successfully.",
            "success"
          );
          fetchData();
        } else {
          Swal.fire("Error", "Failed to update Committee.", "error");
        }
      } else {
        console.log("addd record");
        // Add mode
        const response = await axiosQuery({
          url: "/committee/create/",
          method: "POST",
          data: values,
        });

        if (response.success) {
          Swal.fire(
            "Committee Created",
            "Committee created successfully.",
            "success"
          );
          fetchData();
        } else {
          Swal.fire("Error", "Failed to create Committee.", "error");
        }
      }

      fetchData();
      handleReset();
    } catch (error) {
      console.error("Error submitting form:", error);
      Swal.fire("Error", "Failed to process request.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  // handle Delete data
  const handleDelete = async () => {
    try {
      setIsLoading(true);
      const response = await axiosQuery({
        url: `/committee/${selectedKey}/`,
        method: "DELETE",
      });

      if (response.success) {
        Swal.fire("Deleted", "Committee deleted successfully.", "success");
        fetchData();
      } else {
        Swal.fire("Error", "Failed to delete Committee.", "error");
      }
    } catch (error) {
      console.error("Error deleting Committee:", error);
      Swal.fire("Error", "Failed to delete Committee.", "error");
    } finally {
      handleReset();
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [pagination.current_page, pagination.page_size]);

  // Handle search
  const getMemberName = (memberId: number) => {
    const member = memberData.find((member) => member.id === memberId);
    return member ? member.eng_name : "Unknown";
  };

  const filteredData = data?.filter((item) => {
    const memberName = getMemberName(item.member);
    return memberName.toLowerCase().includes(searchText.toLowerCase());
  });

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
    setSelectedKey(null);
    form.resetFields();
  };

  const columns: ColumnsType<AnyObject> = [
    {
      title: "Member Name",
      dataIndex: "member_name",
      key: "member_name",
      fixed: "left",
      render: (_, record) => {
        const member = memberData?.find(
          (member) => member.id === record.member
        );
        return (
          <p>
            {member?.eng_name || "N/A"}{" "}
            {/* Display 'N/A' if no matching member is found */}
          </p>
        );
      },
    },
    {
      title: "Committee Status",
      dataIndex: "committee_status",
      key: "committee_status",
    },
    {
      title: "Start Year",
      dataIndex: "start_year",
      key: "start_year",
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
            onClick={() => openModal(record)}
            icon={<FaPen className="size-5 hover:text-blue-800" />}
          />
          <Button
            type="link"
            danger
            icon={<FaTrash className="size-5 hover:text-red-800" />}
            onClick={() => {
              setSelectedKey(record.id);
              setDeleteModalOpen(true);
            }}
          ></Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="relative">
      <h1 className="text-2xl font-bold text-center text-primary">
        Committee Management
      </h1>

      <div className="flex justify-between gap-5 items-center mb-5">
        <Button
          type="primary"
          className="bg-primary"
          icon={<PlusOutlined />}
          onClick={() => openModal(null)}
        >
          Add Committee
        </Button>
        <Input
          placeholder="Search by member name"
          onChange={(e) => setSearchText(e.target.value)}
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
        title={selectedRecord ? "Edit Committee" : "Add Committee"}
        visible={isModalVisible}
        onClose={() => handleReset()}
        onConfirm={handleSubmit}
        content={
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item
              name="title"
              label="Committee Title"
              rules={[
                {
                  required: true,
                  message: "Please select a Committee title",
                },
              ]}
            >
              <Select
                placeholder="Select Committee Title"
                style={{ width: "100%" }}
              >
                {positions.map((position) => (
                  <Select.Option key={position.value} value={position.value}>
                    {position.title}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              name="start_year"
              label="Start Year"
              rules={[{ required: true, message: "Please enter Start Year" }]}
            >
              <Input placeholder="Enter Committee Title" type="number" />
            </Form.Item>
            <Form.Item
              name="member"
              label="Member Name"
              rules={[
                {
                  required: true,
                  message: "Please select a Member",
                },
              ]}
            >
              <Select
                showSearch
                placeholder="Select Member Name"
                optionFilterProp="label"
                filterOption={(input, option) =>
                  option?.label.toLowerCase().includes(input.toLowerCase())
                }
                options={memberData?.map((member) => ({
                  label: member.eng_name,
                  value: member.id,
                }))}
              />
            </Form.Item>

            <Form.Item
              name="committee_status"
              label="Committee Status"
              rules={[
                {
                  required: true,
                  message: "Please select a Committee Status",
                },
              ]}
            >
              <Select
                placeholder="Select Committee Status"
                options={[
                  {
                    label: "AD_HOC_COMMITTEE ",
                    value: "AD_HOC_COMMITTEE ",
                  },
                  {
                    label: "EX_EXECUTIVE_COMMITTEE",
                    value: "EX_EXECUTIVE_COMMITTEE",
                  },
                ]}
              />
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
        title="Committee"
        loading={isLoading}
      />
    </div>
  );
};

export default Committee;
