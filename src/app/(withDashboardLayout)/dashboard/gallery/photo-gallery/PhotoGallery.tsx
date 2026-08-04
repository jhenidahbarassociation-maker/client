"use client";

import React, { useEffect, useState } from "react";
import {
  Button,
  Input,
  Table,
  Space,
  Upload,
  Form,
  UploadProps,
  Spin,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { ColumnsType } from "antd/es/table";
import { AnyObject } from "antd/es/_util/type";
import Image from "next/image";
import ReusableModal from "@/components/ui/ReusableModal";
import { FaPen, FaSpinner, FaTrash } from "react-icons/fa6";
import DeleteModal from "@/components/ui/DeleteModal";
import imageUploadCloudinary from "@/utils/imageUploadCloudinary";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { TPhotoGallery } from "@/schema/gallery.schema";
import Swal from "sweetalert2";

const PhotoGallery = () => {
  const [data, setData] = useState<TPhotoGallery[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [pagination, setPagination] = useState({
    total: 0,
    current_page: 1,
    page_size: 10,
  });
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [isDeleteModalVisible, setDeleteModalOpen] = useState(false);
  const [fileList, setFileList] = useState<any[]>([]);
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [isUploadingImages, setIsUploadingImages] = useState(false); // State for loading

  // fetch data
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/gallery/images/?page=${pagination.current_page}&page_size=${pagination.page_size}`,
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
      handleReset();
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  // Handle file changes
  const handleChange: UploadProps["onChange"] = ({ fileList }) => {
    setFileList(fileList);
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
        const currentImagesIds = selectedRecord.images.map(
          (image: any) => image.id
        );
        const editedImagesIds = values.images.map((image: any) => image.id);

        // Find IDs that exist in selectedRecord but not in values
        const removedImageIds = currentImagesIds.filter(
          (id: number) => !editedImagesIds.includes(id)
        );

        // Check if the folder name has changed
        const folderNameChanged =
          selectedRecord.folder_name !== values.folder_name;

        // Check if there are new images
        const hasNewImages = values.images.some((image: any) => !image.url);
        // Step 1: Handle removed images
        if (removedImageIds.length > 0) {
          await axiosQuery({
            url: `/gallery/img/${selectedRecord.id}/?delete_images=true`,
            method: "DELETE",
            data: { image_ids: removedImageIds },
          });
          Swal.fire({
            title: "Removed Images Successfully!",
            text: "Removed Images Successfully.",
            icon: "success",
          });
        }

        // Step 2: Handle folder name change without new images or removed images
        if (
          folderNameChanged &&
          !hasNewImages &&
          removedImageIds.length === 0
        ) {
          const updatedData = { folder_name: values.folder_name };

          const response = await axiosQuery({
            url: `/gallery/img/${selectedRecord.id}/`,
            method: "PUT",
            data: updatedData, // Only send folder_name
          });

          if (response.success) {
            Swal.fire({
              title: "Updated Successfully!",
              text: "Folder name updated successfully.",
              icon: "success",
            });
            fetchData();
          } else {
            throw new Error("Failed to update folder name.");
          }
          return; // Exit early as no further action is needed
        }

        // Step 3: Handle new images or folder name changes with new images
        if (hasNewImages || folderNameChanged) {
          setIsUploadingImages(true); // Set loading state to true

          // Upload new images and get their URLs
          const newImageUrls = await Promise.all(
            values.images.map(async (image: any) => {
              if (!image.url) {
                const uploadedUrl = await imageUploadCloudinary(
                  image.originFileObj
                );
                return uploadedUrl;
              }
              return null; // Skip existing images
            })
          );

          // Include only newly uploaded images
          const finalImages = newImageUrls
            .filter((url) => url)
            .map((url) => ({ url }));

          // Prepare updated data
          const updatedData: any = {
            folder_name: values.folder_name,
          };

          // Add images field only if there are new images
          if (finalImages.length > 0) {
            updatedData.images = finalImages;
          }

          // Send PUT request
          const response = await axiosQuery({
            url: `/gallery/img/${selectedRecord.id}/`,
            method: "PUT",
            data: updatedData,
          });

          if (response.success) {
            Swal.fire({
              title: "Updated Successfully!",
              text: "New images and folder name have been updated successfully.",
              icon: "success",
            });
          } else {
            throw new Error("Failed to update images and folder name.");
          }
          setIsUploadingImages(false);
        }

        fetchData();
      } else {
        // Add mode
        let imageUrls: string[] = [];
        if (values.images && values.images.length > 0) {
          setIsUploadingImages(true);
          imageUrls = await Promise.all(
            values.images.map(async (image: any) => {
              return await imageUploadCloudinary(image.originFileObj);
            })
          );
        }
        // store the form data
        const newData = {
          ...values,
          image_urls: imageUrls,
        };

        const response = await axiosQuery({
          url: "/gallery/img/create/",
          method: "POST",
          data: newData,
        });

        if (response.success) {
          setIsUploadingImages(false);
          console.log("Photo created successfully:", response.data);
          Swal.fire({
            title: "Photo Gallery Created successfully!",
            text: "Photo Gallery Created successfully.",
            icon: "success",
          });
          fetchData();
        } else {
          console.error("Error creating data:", response.error);
          Swal.fire({
            title: "Failed to create Photo Gallery!",
            text: "Failed to create Photo Gallery. Something went wrong.",
            icon: "error",
          });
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
        url: `/gallery/img/${selectedRecord.id}/`,
        method: "DELETE",
      });

      if (response.success) {
        // console.log("Data Deleted successfully:", response.data);
        Swal.fire({
          title: "Data Deleted successfully.",
          text: "Data Deleted successfully.",
          icon: "success",
        });
        fetchData();
      } else {
        Swal.fire({
          title: "Failed to delete Photo!",
          text: "Failed to delete Photo. Something went wrong.",
          icon: "error",
        });
        // console.error("Error deleting data:", response.error);
      }
    } catch (error) {
      console.error("Error deleting data:", error);
      Swal.fire({
        title: "Failed to delete Photo!",
        text: "Failed to delete Photo. Something went wrong.",
        icon: "error",
      });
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
        item.folder_name.toLowerCase().includes(searchTerm)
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
  };
  // table columns
  const columns: ColumnsType<AnyObject> = [
    {
      title: "Folder Name",
      dataIndex: "folder_name",
      key: "folder_name",
    },
    {
      title: "Images",
      dataIndex: "images",
      key: "images",
      render: (images) => (
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {images.map((image: { id: string; url: string }) => (
            <Image
              key={image.id}
              src={image.url}
              alt="Gallery"
              width={50}
              height={50}
              style={{ objectFit: "cover" }}
            />
          ))}
        </div>
      ),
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
      <>
        <h1 className="text-2xl font-bold text-center text-primary">
          Photo Gallery
        </h1>

        <div className="flex justify-between gap-5 items-center mb-5">
          <Button
            type="primary"
            className="bg-primary"
            icon={<PlusOutlined />}
            onClick={() => openModal(null)}
          >
            Add Photo
          </Button>
          <Input
            placeholder="Search by Gallery Name"
            onChange={(e) => handleSearch(e)}
            style={{ width: "300px" }}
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
          title={selectedRecord ? "Edit Photo" : "Add Photo"}
          visible={isModalVisible}
          onClose={() => handleReset()}
          onConfirm={handleSubmit}
          content={
            <Form form={form} layout="vertical" onFinish={handleSubmit}>
              <Form.Item
                name="folder_name"
                label="Folder Name"
                rules={[{ required: true, message: "Please enter a title" }]}
              >
                <Input placeholder="Enter gallery title" />
              </Form.Item>

              <Form.Item
                name="images"
                label="Upload Images"
                valuePropName="fileList"
                getValueFromEvent={(e) => e && e.fileList}
                rules={[{ required: true, message: "Please upload images" }]}
              >
                <Upload
                  listType="picture-card"
                  fileList={fileList}
                  onChange={handleChange}
                  beforeUpload={() => false}
                  multiple
                >
                  {fileList.length < 10 && (
                    <div>
                      <PlusOutlined />
                      <div style={{ marginTop: 8 }}>Upload</div>
                    </div>
                  )}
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
          title="Gallery"
          loading={isLoading}
        />
      </>
    </div>
  );
};

export default PhotoGallery;
