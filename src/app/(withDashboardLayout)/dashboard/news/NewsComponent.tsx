"use client";

import React, { useEffect, useState } from "react";
import {
  Button,
  Input,
  Table,
  Form,
  Space,
  Spin,
  UploadProps,
  Upload,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { ColumnsType } from "antd/es/table";
import { AnyObject } from "antd/es/_util/type";
import ReusableModal from "@/components/ui/ReusableModal";
import DeleteModal from "@/components/ui/DeleteModal";
import { FaPen, FaSpinner, FaTrash } from "react-icons/fa6";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import Image from "next/image";
import Swal from "sweetalert2";
import imageUploadCloudinary from "@/utils/imageUploadCloudinary";
import dynamic from "next/dynamic";
const RichTextEditor = dynamic(
  () => import("@/components/form/RichTextEditor"),
  {
    ssr: false, // Disables SSR for this component
  }
);
const NewsManagementComponent = () => {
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
  const [fileList, setFileList] = useState<any[]>([]);
  const [form] = Form.useForm();
  const [editorContent, setEditorContent] = useState<string>("");
  const [title, setTitle] = useState<string>("");

  const handleContentChange = (newContent: string) => {
    setEditorContent(newContent);
  };

  // Handle file changes
  const handleUpload: UploadProps["onChange"] = ({ fileList }) => {
    setFileList(fileList);
  };

  // Fetch data
  const fetchData = async () => {
    setIsLoading(true);

    try {
      const response = await axiosQuery({
        url: `/news/list/?page=${pagination.current_page}&page_size=${pagination.page_size}`,
        method: "GET",
      });

      if (response.success) {
        setData(response.data.results);
        setFilteredData(response.data.results);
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

  // Open Add/Edit modal
  const openModal = (record: null | AnyObject) => {
    form.setFieldsValue(null);
    setIsModalVisible(true);
    if (record) {
      setSelectedRecord(record);
      form.setFieldsValue(record);
      setTitle(record?.title);
      handleContentChange(record?.description);
    }
  };

  // add / edit data
  const handleSubmit = async () => {
    setIsLoading(true);
    const values = await form.validateFields();
    let imageUrl = selectedRecord ? selectedRecord.image : "";

    if (fileList.length > 0) {
      const url = await imageUploadCloudinary(fileList[0].originFileObj);
      imageUrl = url;
    }
    const newData = {
      title: title,
      description: editorContent,
      image: imageUrl,
    };

    try {
      if (selectedRecord) {
        // Edit mode
        const response = await axiosQuery({
          url: `/news/${selectedRecord.id}/`,
          method: "PATCH",
          data: newData,
        });

        if (response.success) {
          Swal.fire("News Updated", "News updated successfully.", "success");
          fetchData();
        } else {
          Swal.fire("Error", "Failed to update news.", "error");
        }
      } else {
        // Add mode
        const response = await axiosQuery({
          url: "/news/",
          method: "POST",
          data: newData,
        });

        if (response.success) {
          Swal.fire("News Created", "News created successfully.", "success");
          fetchData();
        } else {
          Swal.fire("Error", "Failed to create news.", "error");
        }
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
  const handleDelete = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/news/${selectedRecord.id}/`,
        method: "DELETE",
      });

      if (response.success) {
        Swal.fire("Deleted", "News deleted successfully.", "success");
        fetchData();
      } else {
        Swal.fire("Error", "Failed to delete news.", "error");
      }
    } catch (error) {
      console.error("Error deleting news:", error);
      Swal.fire("Error", "Failed to delete news.", "error");
    } finally {
      handleReset();
      setIsLoading(false);
    }
  };

  // Handle pagination change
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
        item.title.toLowerCase().includes(searchTerm)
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
    setFileList([]);
    setIsLoading(false);
    setEditorContent("");
    setTitle("");
  };

  const columns: ColumnsType<AnyObject> = [
    {
      title: "Image",
      dataIndex: "image",
      key: "image",
      fixed: "left",
      width: 120,
      render: (_, record) => {
        return (
          <div>
            <Image
              src={record?.image}
              alt={record.title || "news Image"}
              width={80}
              height={80}
            />
          </div>
        );
      },
    },

    {
      title: "Title",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Description",
      key: "description",
      render: (_, record) => {
        return <p>{record.description.slice(0, 80)}...</p>;
      },
      align: "start",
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
      <div>
        <h1 className="text-2xl font-bold text-center text-primary">
          News Management
        </h1>

        <div className="flex justify-between gap-5 items-center mb-5">
          <Button
            type="primary"
            className="bg-primary"
            icon={<PlusOutlined />}
            onClick={() => {
              handleReset();
              setIsModalVisible(true);
            }}
          >
            Add News
          </Button>
          <Input
            placeholder="Search by Title or ID"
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
          className="lg:w-6xl md:w-5xl w-[90%]"
          title={selectedRecord ? "Edit News" : "Add News"}
          visible={isModalVisible}
          onClose={() => handleReset()}
          onConfirm={handleSubmit}
          content={
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
              <Form.Item
                name="title"
                label="News Title"
                rules={[
                  { required: true, message: "Please enter the News title" },
                ]}
              >
                <Input
                  placeholder="Enter News Title"
                  onChange={(e) => setTitle(e.target.value)}
                />
              </Form.Item>

              <RichTextEditor
                placeholder="Enter description"
                value={editorContent}
                onChange={handleContentChange}
                config={{ toolbar: true }}
              />

              <Form.Item
                name="images"
                label="Upload Images"
                valuePropName="fileList"
                getValueFromEvent={(e) => e && e.fileList}
                rules={
                  selectedRecord
                    ? []
                    : [{ required: true, message: "Please upload images" }]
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
          title="News"
          loading={isLoading}
        />
      </div>
    </div>
  );
};

export default NewsManagementComponent;
