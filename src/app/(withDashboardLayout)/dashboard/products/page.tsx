"use client";

import React, { useEffect, useState } from "react";
import { Button, Input, Table, Space, Form, Spin, Card } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { ColumnsType } from "antd/es/table";
import { AnyObject } from "antd/es/_util/type";
import ReusableModal from "@/components/ui/ReusableModal";
import { FaPen, FaSpinner, FaTrash } from "react-icons/fa6";
import DeleteModal from "@/components/ui/DeleteModal";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { TProducts } from "@/schema";
import Swal from "sweetalert2";
import Barcode from "react-barcode";
import { MdPrint, MdScanner } from "react-icons/md";

const ProductsPage = () => {
  const [checkedData, setCheckedData] = useState<TProducts[]>([]);
  const [data, setData] = useState<TProducts[]>([]);
  const [filteredData, setFilteredData] = useState<TProducts[]>([]);
  const [pagination, setPagination] = useState({
    total: 0,
    current_page: 1,
    page_size: 10,
  });
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isBarCodeModalVisible, setBarCodeModalVisible] = useState(false);
  const [isDeleteModalVisible, setDeleteModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const [printLoadingState, setPrintLoadingState] = useState<any>({});

  const fetchData = async () => {
    setIsLoading(true);
    const response = await axiosQuery({
      url: `/product/?page=${pagination.current_page}&page_size=${pagination.page_size}`,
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
    setIsLoading(false);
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

    try {
      if (selectedRecord) {
        // Edit mode
        const response = await axiosQuery({
          url: `/product/${selectedRecord.id}/`,
          method: "PATCH",
          data: values,
        });

        if (response.success) {
          Swal.fire({
            title: "Updated successfully!",
            text: "Updated successfully.",
            icon: "success",
          });
          fetchData();
        } else {
          console.error("Error creating data:", response.error);
          Swal.fire({
            title: "Failed to update Product!",
            text: "Failed to update Product. Something went wrong.",
            icon: "error",
          });
        }
      } else {
        // Add mode
        const response = await axiosQuery({
          url: "/product/add/",
          method: "POST",
          data: values,
        });

        if (response.success) {
          Swal.fire({
            title: "Created successfully!",
            text: "Product Created successfully.",
            icon: "success",
          });
          fetchData();
        } else {
          console.error("Error creating data:", response.error);
          Swal.fire({
            title: "Failed to create Product!",
            text: "Failed to create Product. Something went wrong.",
            icon: "error",
          });
        }
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      Swal.fire("Error", "Failed to process request.", "error");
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
        url: `/product/${selectedRecord.id}/`,
        method: "DELETE",
      });

      if (response.success) {
        Swal.fire({
          title: "Deleted successfully!",
          text: "Deleted successfully.",
          icon: "success",
        });
        fetchData();
      } else {
        console.error("Error creating data:", response.error);
        Swal.fire({
          title: "Failed to delete Product!",
          text: "Failed to delete Product. Something went wrong.",
          icon: "error",
        });
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      Swal.fire({
        title: "Failed to delete Product!",
        text: "Failed to delete Product. Something went wrong.",
        icon: "error",
      });
    } finally {
      handleReset();
      setIsLoading(false);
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
        item.title.toLowerCase().includes(searchTerm) ||
        item.amount.toLowerCase().includes(searchTerm)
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

  // hanlde check box
  const handleCheckboxChange = (data: TProducts) => {
    setCheckedData((prev) => {
      const isAlreadyChecked = prev.some((item) => item.id === data.id);
      return isAlreadyChecked
        ? prev.filter((item) => item.id !== data.id)
        : [...prev, data];
    });
  };

  // Fetch product
  const generateBarPdfPrint = async (content: string, butonId: string) => {
    setPrintLoadingState((prevState: any) => ({
      ...prevState,
      [butonId]: true, // Set loading state for the clicked button
    }));

    try {
      // Send request to generate PDF
      const response = await fetch("/api/generate-bar-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          html: content, // Your content
        }),
      });

      const data = await response.json();

      if (data.pdf) {
        const pdfData = data.pdf;

        // Convert base64 string to Blob
        const byteCharacters = atob(pdfData); // Decode base64 to raw binary data
        const byteArray = new Uint8Array(byteCharacters.length);

        for (let i = 0; i < byteCharacters.length; i++) {
          byteArray[i] = byteCharacters.charCodeAt(i);
        }

        // Create a Blob object
        const blob = new Blob([byteArray], { type: "application/pdf" });

        // Create an object URL for the Blob
        const pdfUrl = URL.createObjectURL(blob);

        // Open the PDF in a new window for printing
        const printWindow = window.open(pdfUrl, "_blank");

        if (printWindow) {
          // Automatically trigger print dialog
          printWindow.print();
          printWindow.onafterprint = () => {
            // Close the window after printing is done
            printWindow.close();
          };
        }
      }
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setPrintLoadingState((prevState: any) => ({
        ...prevState,
        [butonId]: false, // Set loading state for the clicked button
      }));
    }
  };

  // hanlde click
  const handlePrintButtonClick = (e: any, buttonId: string) => {
    // Find the closest .barCodeWrapper for the clicked button
    const barCodeWrapper = e.target.closest(".barCodeWrapper");

    if (!barCodeWrapper) {
      console.error("Could not find the .barCodeWrapper element");
      return;
    }

    // Extract the content of .barCodeWrapper
    const content = barCodeWrapper.innerHTML;

    console.log("Content of .barCodeWrapper:", content);

    // Pass the content to your function to generate the PDF
    generateBarPdfPrint(content, buttonId);
  };

  // table columns
  const columns: ColumnsType<AnyObject> = [
    {
      title: "",
      dataIndex: "selectedRowKeys",
      key: "selectedRowKeys",
      width: "5%",
      render: (_, record) => (
        <Input
          value={record.id}
          className="border-none outline-none"
          type="checkbox"
          checked={checkedData.some((item) => item.id === record.id)} // Dynamically set based on state
          onChange={() => handleCheckboxChange(record as TProducts)}
        />
      ),
    },
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: "5%",
    },
    {
      title: "Product Title",
      dataIndex: "title",
      key: "title",
      width: "35%",
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      width: "18%",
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
      <h1 className="text-2xl font-bold text-center text-primary">Product</h1>

      <div className="flex justify-between gap-5 items-center mt-5 mb-5">
        <Button
          type="primary"
          className="bg-primary"
          icon={<PlusOutlined />}
          onClick={() => {
            handleReset();
            setIsModalVisible(true);
          }}
        >
          Add Product
        </Button>
        <Button
          type="primary"
          className="bg-red-500"
          icon={<MdScanner />}
          onClick={() => {
            setBarCodeModalVisible(true);
          }}
        >
          Print Bar Code
        </Button>
        <Input
          placeholder="Search by Title or Price"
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
        title={selectedRecord ? "Edit Product" : "Add Product"}
        visible={isModalVisible}
        onClose={() => handleReset()}
        onConfirm={handleSubmit}
        content={
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item
              name="title"
              label="Product Title"
              rules={[{ required: true, message: "Please enter a title" }]}
            >
              <Input placeholder="Enter product title" />
            </Form.Item>

            <Form.Item
              name="amount"
              label="Amount"
              rules={[
                {
                  required: true,
                  message: "Please enter a product amount",
                },
              ]}
            >
              <Input placeholder="Enter product amount" type="number" />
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

      {/* create okalot nama modal */}
      <ReusableModal
        modalWidth={"w-[90%]"}
        className="lg:w-4xl md:w-3xl w-[90%]"
        title={"Print Bar Code"}
        visible={isBarCodeModalVisible}
        onClose={() => setBarCodeModalVisible(false)}
        content={
          <div>
            <div className="flex gap-4 flex-wrap">
              {checkedData?.map((item) => (
                <div className="barCodeWrapper" key={item?.id}>
                  <Card>
                    <h2
                      style={{
                        color: "black",
                        fontSize: "14px",
                        fontWeight: "bold",
                        textAlign: "center",
                        textTransform: "capitalize",
                        marginBottom: "5px",
                      }}
                    >
                      {item?.title}
                    </h2>
                    <h4
                      style={{
                        color: "#5B6670",
                        textAlign: "center",
                        fontSize: "12px",
                        marginBottom: "5px",
                      }}
                    >
                      Price: ${item?.amount}
                    </h4>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Barcode
                        value={item?.id.toString()}
                        displayValue={false}
                        width={2}
                        height={50}
                        background="#ffffff"
                        lineColor="#000000"
                      />
                      <Button
                        loading={printLoadingState[`buttonId-${item?.id}`]}
                        onClick={(e) =>
                          handlePrintButtonClick(e, `buttonId-${item?.id}`)
                        }
                        className="printButton bg-blue-500 text-white  rounded-none   mb-2 py-2 flex items-center"
                      >
                        <MdPrint className="i-Checkout mr-2" />
                        Print
                      </Button>
                    </div>
                  </Card>
                </div>
              ))}

              {/* print button */}
            </div>
          </div>
        }
      />

      <DeleteModal
        isOpen={isDeleteModalVisible}
        onConfirm={() => handleDelete()}
        onClose={() => handleReset()}
        title="Product"
        loading={isLoading}
      />
    </div>
  );
};

export default ProductsPage;
