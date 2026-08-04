"use client";

import React, { useEffect, useState } from "react";
import { Button, Input, Table, Space, Form } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { ColumnsType } from "antd/es/table";
import { AnyObject } from "antd/es/_util/type";
import ReusableModal from "@/components/ui/ReusableModal";
import { FaPen, FaSpinner, FaTrash } from "react-icons/fa6";
import DeleteModal from "@/components/ui/DeleteModal";
import { getEmbedUrl } from "@/utils/getEmbedUrl";
import { TVideos } from "@/schema";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import Swal from "sweetalert2";

const VideoGallery = () => {
  const [data, setData] = useState<TVideos[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [pagination, setPagination] = useState({
    total: 0,
    current_page: 1,
    page_size: 10,
  });
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isDeleteModalVisible, setDeleteModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);

  // fetch data
  const fetchData = async () => {
    setIsLoading(true);
    const response = await axiosQuery({
      url: `/gallery/videos/?page=${pagination.current_page}&page_size=${pagination.page_size}`,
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
      setIsLoading(false);
    } else {
      console.error("Error fetching data:", response.error);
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
    }
  };

  // add / edit data
  const handleSubmit = async () => {
    setIsLoading(true);
    const values = await form.validateFields();

    try {
      if (selectedRecord) {
        // Edit mode
        const response = await axiosQuery({
          url: `/gallery/video/${selectedRecord.id}/`,
          method: "PUT",
          data: values,
        });
        if (response.success) {
          Swal.fire("Video Updated", "Video updated successfully.", "success");
          fetchData();
        } else {
          Swal.fire("Error", "Failed to update Video.", "error");
        }
      } else {
        // Add mode
        const response = await axiosQuery({
          url: "/gallery/video/create/",
          method: "POST",
          data: values,
        });

        if (response.success) {
          Swal.fire(
            "Created successfully!",
            "Video created successfully.",
            "success"
          );
          fetchData();
        } else {
          Swal.fire("Error", "Failed to create Video.", "error");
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

  // delete data
  const handleDelete = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/gallery/video/${selectedRecord.id}/`,
        method: "DELETE",
      });

      if (response.success) {
        Swal.fire({
          title: "Deleted successfully!",
          text: "Video Deleted successfully.",
          icon: "success",
        });
        fetchData();
      } else {
        console.error("Error creating data:", response.error);
        Swal.fire({
          title: "Failed to delete Video!",
          text: "Failed to delete Video. Something went wrong.",
          icon: "error",
        });
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      Swal.fire({
        title: "Failed to delete Video!",
        text: "Failed to delete Video. Something went wrong.",
        icon: "error",
      });
    } finally {
      handleReset();
      setIsLoading(false);
    }
  };

  // fetch data
  useEffect(() => {
    fetchData();
  }, [pagination.current_page, pagination.page_size]);

  // Handle search
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchTerm = e.target.value.toLowerCase();

    const filtered = data.filter(
      (item) =>
        item.id.toString().toLowerCase().includes(searchTerm) ||
        item.video_title.toLowerCase().includes(searchTerm)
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
  // table columns
  const columns: ColumnsType<AnyObject> = [
    {
      title: "Video Title",
      dataIndex: "video_title",
      key: "video_title",
      width: "30%",
    },
    {
      title: "Video",
      dataIndex: "videos",
      key: "videos",
      render: (_, record) => (
        // render video muliple with map
        <iframe
          width="100%"
          height="80"
          src={getEmbedUrl(record.url)}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="rounded"
        ></iframe>
      ),
      width: "50%",
    },
    {
      title: "Actions",
      key: "actions",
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
      width: "20%",
    },
  ];

  return (
    <div className="relative">
      <h1 className="text-2xl font-bold text-center text-primary">
        Video Gallery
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
          Add Video
        </Button>
        <Input
          placeholder="Search by Video Title"
          onChange={(e) => handleSearch(e)}
          style={{ width: "300px" }}
        />
      </div>

      <Table
        rowKey="key"
        columns={columns}
        pagination={{
          current: pagination.current_page,
          pageSize: pagination.page_size,
          total: pagination.total,
          showSizeChanger: true,
          pageSizeOptions: ["10", "25", "50"],
        }}
        onChange={handleTableChange}
        scroll={{ x: "max-content" }}
        dataSource={filteredData}
        className="custom-table"
        bordered={true}
        loading={isLoading}
      />

      <ReusableModal
        className="lg:w-4xl md:w-3xl w-[90%]"
        title={selectedRecord ? "Edit Video" : "Add Video"}
        visible={isModalVisible}
        onClose={() => handleReset()}
        onConfirm={handleSubmit}
        content={
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item
              name="video_title"
              label="Video Title"
              rules={[{ required: true, message: "Please enter a title" }]}
              validateTrigger="onChange"
            >
              <Input placeholder="Enter video title" />
            </Form.Item>

            <Form.Item
              name="url"
              label="Video URL"
              rules={[{ required: true, message: "Please enter a video url" }]}
              validateTrigger="onChange"
            >
              <Input placeholder="Enter video url" />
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
        onClose={() => handleReset()}
        title="Video"
        loading={isLoading}
      />
    </div>
  );
};

export default VideoGallery;
