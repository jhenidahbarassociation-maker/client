"use client";

import React, { useEffect, useState } from "react";
import { Button, Input, Table, Form, Space, Select } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { ColumnsType } from "antd/es/table";
import { AnyObject } from "antd/es/_util/type";
import { FaPen, FaSpinner, FaTrash } from "react-icons/fa6";
import Swal from "sweetalert2";
import moment from "moment";
import { speechType } from "./speech";
import TextArea from "antd/es/input/TextArea";
import { axiosQuery } from "../../../../helpers/axios/axiosBaseQuery";
import ReusableModal from "@/components/ui/ReusableModal";
import DeleteModal from "@/components/ui/DeleteModal";

const Speech = () => {
  const [data, setData] = useState<any[]>([]);
  const [memberData, setMemberData] = useState<any[]>([]);
  const [committeeData, setCommitteeData] = useState<any[]>([]);
  const [committeeList, setCommitteeList] = useState<any[]>([]);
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
  const [form] = Form.useForm();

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

  // Fetch committee data
  const fetchCommitteeArray = async () => {
    setIsLoading(true);
    try {
      setIsLoading(true);
      const response = await axiosQuery({
        url: `/committee/list/`,
        method: "GET",
      });
      // console.log(response);
      if (response.success) {
        setCommitteeData(response.data.results);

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
        url: `/speech/`,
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
    fetchCommitteeArray();
    fetchMemberArray();
  }, []);

  useEffect(() => {
    if (committeeData.length > 0 && memberData.length > 0) {
      const filteredMembers = committeeData
        .map((committee) => {
          // Find the member in memberData whose ID matches the committee's member field
          const member = memberData.find((m) => m.id === committee.member);
          if (member) {
            return {
              id: committee.id, // Use committee.id here
              eng_name: member.eng_name,
            };
          }
          return undefined;
        })
        .filter((item) => item !== undefined); // Remove undefined items if any
      console.log(filteredMembers);
      // Set the result to state
      setCommitteeList(filteredMembers);
    }
  }, [committeeData, memberData]);

  // handle Add data
  const handleAdd = async (values: any) => {
    try {
      setIsLoading(true);
      const response = await axiosQuery({
        url: "/speech/create/",
        method: "POST",
        data: values,
      });

      if (response.success) {
        Swal.fire("Speech Created", "Speech created successfully.", "success");
        fetchData();
      } else {
        Swal.fire("Error", "Failed to create Speech.", "error");
      }
    } catch (error) {
      console.error("Error creating Speech:", error);
      Swal.fire("Error", "Failed to create Speech.", "error");
    } finally {
      handleReset();
      setIsLoading(false);
    }
  };

  // handle Edit data
  const handleEdit = async (values: any) => {
    try {
      setIsLoading(true);
      const response = await axiosQuery({
        url: `/speech/${selectedRecord.id}/`,
        method: "PATCH",
        data: values,
      });

      if (response.success) {
        Swal.fire("Speech Updated", "Speech updated successfully.", "success");
        fetchData();
      } else {
        Swal.fire("Error", "Failed to update Speech.", "error");
      }
    } catch (error) {
      console.error("Error updating Speech:", error);
      Swal.fire("Error", "Failed to update Speech.", "error");
    } finally {
      handleReset();
      setIsLoading(false);
    }
  };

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
      setSelectedRecord(record);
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
          url: `/speech/${selectedRecord.id}/`,
          method: "PATCH",
          data: values,
        });

        if (response.success) {
          Swal.fire(
            "Speech Updated",
            "Speech updated successfully.",
            "success"
          );
          fetchData();
        } else {
          Swal.fire("Error", "Failed to update Speech.", "error");
        }
      } else {
        console.log("addd record");
        // Add mode
        const response = await axiosQuery({
          url: "/speech/create/",
          method: "POST",
          data: values,
        });

        if (response.success) {
          Swal.fire(
            "Speech Created",
            "Speech created successfully.",
            "success"
          );
          fetchData();
        } else {
          Swal.fire("Error", "Failed to create Speech.", "error");
        }
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      Swal.fire("Error", "Failed to process request.", "error");
    } finally {
      handleReset();
    }
  };

  // handle Delete data
  const handleDelete = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/speech/${selectedRecord.id}/`,
        method: "DELETE",
      });

      if (response.success) {
        Swal.fire("Deleted", "Speech deleted successfully.", "success");
        fetchData();
      } else {
        Swal.fire("Error", "Failed to delete Speech.", "error");
      }
    } catch (error) {
      console.error("Error deleting Speech:", error);
      Swal.fire("Error", "Failed to delete Speech.", "error");
    } finally {
      handleReset();
    }
  };

  useEffect(() => {
    fetchData();
  }, [pagination.current_page, pagination.page_size]);

  // Handle search
  const getMemberName = (memberId: number) => {
    const member = memberData?.find((member) => member.id === memberId);
    return member ? member.eng_name : "Unknown";
  };

  const filteredData = data?.filter((item) => {
    const memberName = getMemberName(item.member);
    return memberName.toLowerCase().includes(searchText.toLowerCase());
  });

  // Handle pagination change
  // const handleTableChange = (paginationData: any) => {
  //   setPagination((prev) => ({
  //     ...prev,
  //     current_page: paginationData.current,
  //     page_size: paginationData.pageSize,
  //   }));
  // };

  // handle reset field
  const handleReset = () => {
    setIsModalVisible(false);
    setDeleteModalOpen(false);
    setSelectedRecord(null);
    form.resetFields();
  };

  const columns: ColumnsType<AnyObject> = [
    {
      title: "Committee",
      dataIndex: "committee",
      key: "committee",
      width: 250,
      fixed: "left",
      render: (_, record) => {
        const member = committeeList?.find(
          (member) => member.id === record.committee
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
      title: "Speech Title",
      dataIndex: "speech_person_title",
      key: "speech_person_title",
      width: 200,
    },
    {
      title: "Speech",
      dataIndex: "description",
      key: "description",
      render: (_, record) => {
        return <p>{record?.description.slice(0, 70)}...</p>;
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
          <Button
            type="link"
            danger
            icon={<FaTrash className="size-5 hover:text-red-800" />}
            onClick={() => {
              setSelectedRecord(record);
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
        Speech Management
      </h1>

      <div className="flex justify-between gap-5 items-center mb-5">
        <Button
          type="primary"
          className="bg-primary"
          icon={<PlusOutlined />}
          onClick={() => openModal(null)}
        >
          Add Speech
        </Button>
        {/* <Input
          placeholder="Search by Speech Title"
          onChange={(e) => setSearchText(e.target.value)}
          style={{ maxWidth: "250px", width: "30%" }}
        /> */}
      </div>

      <Table
        rowKey="id"
        columns={columns}
        // pagination={{
        //   current: pagination.current_page,
        //   pageSize: pagination.page_size,
        //   total: pagination.total,
        //   showSizeChanger: true,
        //   pageSizeOptions: ["10", "25", "50"],
        // }}
        // onChange={handleTableChange}
        pagination={false}
        dataSource={filteredData ? filteredData : data}
        scroll={{ x: "max-content" }}
        className="custom-table"
        bordered={true}
        loading={isLoading}
      />

      <ReusableModal
        className="lg:w-4xl md:w-3xl w-[90%]"
        title={selectedRecord ? "Edit Speech" : "Add Speech"}
        visible={isModalVisible}
        onClose={() => handleReset()}
        onConfirm={handleSubmit}
        content={
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item
              name="speech_person_title"
              label="Speech Title"
              rules={[
                {
                  required: true,
                  message: "Please select a Speech title",
                },
              ]}
            >
              <Select
                placeholder="Select Speech Title"
                style={{ width: "100%" }}
              >
                {speechType?.map((item) => (
                  <Select.Option key={item.value} value={item.value}>
                    {item.title}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item
              name="committee"
              label="Committee"
              rules={[
                {
                  required: true,
                  message: "Please select a Committee",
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
                options={committeeList?.map((member) => ({
                  label: member.eng_name,
                  value: member.id,
                }))}
              />
            </Form.Item>
            <Form.Item
              name="description"
              label="Speech"
              rules={[{ required: true, message: "Please enter Speech" }]}
            >
              <TextArea placeholder="Enter Speech" rows={5} />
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
        title="Speech"
        loading={isLoading}
      />
    </div>
  );
};

export default Speech;
