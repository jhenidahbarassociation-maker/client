"use client";

import React, { useEffect, useState } from "react";
import { Button, Input, Table, Form, Space, Spin } from "antd";
import { ColumnsType } from "antd/es/table";
import { AnyObject } from "antd/es/_util/type";
import ReusableModal from "@/components/ui/ReusableModal";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import Swal from "sweetalert2";
import { FaSpinner } from "react-icons/fa6";

const MemberCategoryManagementPage = () => {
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

  const [form] = Form.useForm();

  // Fetch data
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/member/balance/?page=${pagination.current_page}&page_size=${pagination.page_size}`,
        method: "GET",
      });
      console.log("response: " + response);
      if (response) {
        setData(response.data.results);
        setFilteredData(response.data.results);
        setPagination((prev) => ({
          ...prev,
          page_size: response.data.page_size,
          current_page: response.data.current_page,
          total: response.data.total_data_count,
        }));
        console.log("Data fetched successfully:", response.data.message);
      } else {
        console.error("Error fetching data:");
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
    const values = await form.validateFields();
    const updatedData = {
      advocate: selectedRecord?.advocate,
      amount: Number(values.amount),
    };
    try {
      if (selectedRecord) {
        // Edit mode
        const response = await axiosQuery({
          url: `/member/partial-payment/`,
          method: "POST",
          data: updatedData,
        });

        if (response.success) {
          Swal.fire(
            "Balance Updated",
            "Balance updated successfully.",
            "success"
          );
          fetchData();
        } else {
          Swal.fire("Error", "Failed to update Balance.", "error");
        }
      } else {
        // Add mode
        // const response = await axiosQuery({
        //   url: "/event/create/",
        //   method: "POST",
        //   data: newData,
        // });

        // if (response.success) {
        //   Swal.fire("Event Created", "Event created successfully.", "success");
        //   fetchData();
        //   handleReset();
        // } else {
        //   Swal.fire("Error", "Failed to create Event.", "error");
        // }
        console.error("Error updating Balance:");
        Swal.fire("Error", "Failed to update Balance.", "error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      Swal.fire("Error", "Failed to process request.", "error");
      handleReset();
    } finally {
      setIsLoading(false);
      handleReset();
    }
  };

  // handle Delete data
  // const handleDelete = async () => {
  //   try {
  //     const response = await axiosQuery({
  //       url: `/member/category/${selectedKey}/`,
  //       method: "DELETE",
  //     });

  //     if (response.success) {
  //       Swal.fire("Deleted", "Balance deleted successfully.", "success");
  //       fetchData();
  //     } else {
  //       Swal.fire("Error", "Failed to delete Balance.", "error");
  //     }
  //   } catch (error) {
  //     console.error("Error deleting Balance:", error);
  //     Swal.fire("Error", "Failed to delete Balance.", "error");
  //   } finally {
  //     handleReset();
  //   }
  // };

  useEffect(() => {
    fetchData();
  }, [pagination.current_page, pagination.page_size]);

  // Handle search
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchTerm = e.target.value.toLowerCase();

    const filtered = data.filter(
      (item) =>
        item.id.toString().toLowerCase().includes(searchTerm) ||
        item.commission_taka.toLowerCase().includes(searchTerm) ||
        item.advocate_name.toLowerCase().includes(searchTerm)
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
    setSelectedRecord(null);
    form.resetFields();
    setIsLoading(false);
  };

  const columns: ColumnsType<AnyObject> = [
    {
      title: "Advocate Name",
      dataIndex: "advocate_name",
      key: "advocate_name",
    },
    {
      title: "Commission Paid",
      dataIndex: "commission_taka",
      key: "commission_taka",
      render(_, record) {
        return <div>{record?.commission_taka || 0.0} Taka</div>;
      },
    },
    {
      title: "Payable",
      dataIndex: "payable",
      key: "payable",
      render(_, record) {
        return <div>{record?.payable || 0.0} Taka</div>;
      },
    },
    {
      title: "Actions",
      key: "actions",
      width: 100,
      fixed: "right",
      align: "center",
      render: (_, record) => (
        <div>
          {record?.payable > 0 ? (
            <Button
              onClick={() => openModal(record)}
              className="border-primary rounded-lg px-4 py-2 hover:bg-primary hover:text-white"
            >
              Pay Commission
            </Button>
          ) : (
            <Button
              disabled
              onClick={() => openModal(record)}
              className="border-primary rounded-lg px-4 py-2 bg-gray-500 text-gray-700"
            >
              Pay Commission
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="relative">
      <div>
        <h1 className="text-2xl font-bold text-center text-primary">
          Balance Management
        </h1>

        <div className="flex justify-end gap-5 items-center mb-5">
          <Input
            placeholder="Search by Advocate Name or Commission"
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
          title={selectedRecord ? "Pay Commission" : "Add Balance"}
          visible={isModalVisible}
          onClose={() => handleReset()}
          onConfirm={handleSubmit}
          content={
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
              <Form.Item
                name="advocate_name"
                label="Advocate Name"
                rules={[
                  {
                    required: true,
                    message: "Please enter the Advocate Name",
                  },
                ]}
              >
                <Input placeholder="Enter Advocate Name" disabled />
              </Form.Item>
              <Form.Item
                name="amount"
                label="Amount"
                rules={[
                  {
                    required: true,
                    message: "Please enter the Amount",
                    min: 1,
                    max: selectedRecord?.payable,
                  },
                ]}
              >
                <Input
                  placeholder="Enter Amount"
                  type="number"
                  max={selectedRecord?.payable}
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

        {/* <DeleteModal
            isOpen={isDeleteModalVisible}
            onConfirm={() => handleDelete()}
            onClose={handleReset}
            message="Are you sure you want to delete this Balance?"
          /> */}
      </div>
    </div>
  );
};

export default MemberCategoryManagementPage;
