"use client";

import React, { useEffect, useState } from "react";
import { Button, Input, Table, Form, Space, Spin } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { ColumnsType } from "antd/es/table";
import { AnyObject } from "antd/es/_util/type";
import ReusableModal from "@/components/ui/ReusableModal";
import DeleteModal from "@/components/ui/DeleteModal";
import { FaPen, FaTrash } from "react-icons/fa6";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import Swal from "sweetalert2";
import moment from "moment";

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
  const [isDeleteModalVisible, setDeleteModalOpen] = useState(false);
  const [selectedKey, setSelectedKey] = useState<number | null>(null);
  const [form] = Form.useForm();

  // Fetch data
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/member/category/list/?page=${pagination.current_page}&page_size=${pagination.page_size}`,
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

  // handle Add data
  const handleAdd = async (values: any) => {
    try {
      const response = await axiosQuery({
        url: "/member/category/create/",
        method: "POST",
        data: values,
      });
      if (response.success) {
        Swal.fire(
          "Category Name Created",
          "Category Name created successfully.",
          "success"
        );
        fetchData();
      } else {
        Swal.fire("Error", "Failed to create Category Name.", "error");
      }
    } catch (error) {
      console.error("Error creating Category Name:", error);
      Swal.fire("Error", "Failed to create Category Name.", "error");
    } finally {
      handleReset();
    }
  };

  // handle Edit data
  const handleEdit = async (values: any) => {
    try {
      const response = await axiosQuery({
        url: `/member/category/${selectedRecord.id}/`,
        method: "PATCH",
        data: values,
      });

      if (response.success) {
        Swal.fire(
          "Category Name Updated",
          "Category Name updated successfully.",
          "success"
        );
        fetchData();
      } else {
        Swal.fire("Error", "Failed to update Category Name.", "error");
      }
    } catch (error) {
      console.error("Error updating Category Name:", error);
      Swal.fire("Error", "Failed to update Category Name.", "error");
    } finally {
      handleReset();
    }
  };

  // handle Delete data
  const handleDelete = async () => {
    try {
      const response = await axiosQuery({
        url: `/member/category/${selectedKey}/`,
        method: "DELETE",
      });

      if (response.success) {
        Swal.fire("Deleted", "Category Name deleted successfully.", "success");
        fetchData();
      } else {
        Swal.fire("Error", "Failed to delete Category Name.", "error");
      }
    } catch (error) {
      console.error("Error deleting Category Name:", error);
      Swal.fire("Error", "Failed to delete Category Name.", "error");
    } finally {
      handleReset();
    }
  };

  useEffect(() => {
    fetchData();
  }, [pagination.current_page, pagination.page_size]);

  // Handle search
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchTerm = e.target.value.toLowerCase();

    const filtered = data.filter(
      (item) =>
        item.id.toString().toLowerCase().includes(searchTerm) ||
        item.category_name.toLowerCase().includes(searchTerm)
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
    setSelectedKey(null);
    form.resetFields();
    setIsLoading(false);
  };

  const columns: ColumnsType<AnyObject> = [
    {
      title: "Id",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Category Name",
      dataIndex: "category_name",
      key: "category_name",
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
            onClick={() => {
              const recordWithDateConverted = {
                ...record,
                function_date: record.function_date
                  ? moment(record.function_date, "YYYY-MM-DD")
                  : null,
              };
              setSelectedRecord(record);
              form.setFieldsValue(recordWithDateConverted);
              setIsModalVisible(true);
            }}
          ></Button>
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
      {isLoading ? (
        <div className=" min-h-[400px]  flex justify-center items-center">
          <Spin />
        </div>
      ) : (
        <div>
          <h1 className="text-2xl font-bold text-center text-primary">
            Category Name Management
          </h1>

          <div className="flex justify-between gap-5 items-center mb-5">
            <Button
              type="primary"
              className="bg-primary"
              icon={<PlusOutlined />}
              onClick={() => {
                form.resetFields();
                setIsModalVisible(true);
              }}
            >
              Add Category Name
            </Button>
            <Input
              placeholder="Search by Category Name"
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
          />

          <ReusableModal
            className="lg:w-4xl md:w-3xl w-[90%]"
            title={selectedRecord ? "Edit Category Name" : "Add Category Name"}
            visible={isModalVisible}
            onClose={() => setIsModalVisible(false)}
            showCancelButton
            showConfirmButton
            onConfirm={() => {
              form
                .validateFields()
                .then((values) => {
                  if (selectedRecord) {
                    handleEdit(values);
                  } else {
                    handleAdd(values);
                  }
                })
                .catch(() => {});
            }}
            content={
              <Form form={form} layout="vertical">
                <Form.Item
                  name="category_name"
                  label="Category Name"
                  rules={[
                    {
                      required: true,
                      message: "Please enter the Category Name Category Name",
                    },
                  ]}
                >
                  <Input placeholder="Enter Category Name" />
                </Form.Item>
              </Form>
            }
          />

          <DeleteModal
            isOpen={isDeleteModalVisible}
            onConfirm={() => handleDelete()}
            onClose={handleReset}
            message="Are you sure you want to delete this Category Name?"
          />
        </div>
      )}
    </div>
  );
};

export default MemberCategoryManagementPage;
