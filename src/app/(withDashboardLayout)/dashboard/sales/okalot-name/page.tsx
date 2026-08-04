"use client";

import React, { useEffect, useState } from "react";
import { Button, Table, Space, Form, Select, Input, Spin } from "antd";
import { ColumnsType } from "antd/es/table";
import { AnyObject } from "antd/es/_util/type";
import ReusableModal from "@/components/ui/ReusableModal";
import { FaFileInvoiceDollar, FaSpinner, FaTrash } from "react-icons/fa6";
import DeleteModal from "@/components/ui/DeleteModal";
import { PlusOutlined } from "@ant-design/icons";
import { TSales } from "@/schema";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import Swal from "sweetalert2";
import { QRCodeSVG } from "qrcode.react";
import { MdPrint } from "react-icons/md";

const OkalotNamePage = () => {
  const [isClient, setIsClient] = useState(false);
  const [data, setData] = useState<TSales[]>([]);
  const [filteredData, setFilteredData] = useState<TSales[] | any>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [selectedKey, setSelectedKey] = useState(null);
  const [isDeleteModalVisible, setDeleteModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [members, setMembers] = useState<any[]>([]);
  const [currentMember, setCurrentMember] = useState<any>(null);
  const [isPrinting, setIsPrinting] = useState(false);
  const [form] = Form.useForm();
  const [pagination, setPagination] = useState({
    total: 0,
    current_page: 1,
    page_size: 10,
  });

  // get memeber
  const fetchMember = async () => {
    try {
      const response = await axiosQuery({
        url: "/member/list/",
        method: "GET",
        params: { key: "value" },
      });

      if (response.success) {
        setMembers(response.data.results);
        // console.log("Data fetched successfully:", response.data.results);
      } else {
        console.error("Error fetching data:", response.error);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      handleReset();
    }
  };

  // get sales
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/product/okalotnama/list/?page=${pagination.current_page}&page_size=${pagination.page_size}`,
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
        console.log("Data fetched successfully:", response.data.results);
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
    setIsClient(true);
  }, []);

  useEffect(() => {
    fetchData();
    fetchMember();
  }, []);

  // delete data
  const handleDelete = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/product/okalotnama/sale/delete/${selectedKey}/`,
        method: "DELETE",
      });

      if (response.success) {
        console.log("Sale created successfully:", response.data);
        Swal.fire({
          title: "Sale Deleted successfully!",
          text: "Sale Deleted successfully.",
          icon: "success",
          draggable: true,
          timer: 2500,
          showConfirmButton: false,
        });
        fetchData();
      } else {
        console.error("Error creating data:", response.error);
        Swal.fire({
          title: "Failed to delete Sale!",
          text: "Failed to delete Sale. Something went wrong.",
          icon: "error",
          draggable: true,
          timer: 2500,
          showConfirmButton: false,
        });
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      Swal.fire({
        title: "Failed to delete Sale!",
        text: "Failed to delete Sale. Something went wrong.",
        icon: "error",
        draggable: true,
        timer: 2500,
        showConfirmButton: false,
      });
    } finally {
      handleReset();
    }
  };

  // handle reset field
  const handleReset = () => {
    setIsModalVisible(false);
    setIsAddModalVisible(false);
    setDeleteModalOpen(false);
    setSelectedKey(null);
    form.resetFields();
    setIsLoading(false);
  };

  // Fetch product
  const generatePdfAndPrint = async () => {
    try {
      setIsPrinting(true);

      // Send request to generate PDF
      const response = await fetch("/api/generate-okalat-nama", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          html: document.getElementById("okalot-nama-container")?.innerHTML, // Your content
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
      setIsPrinting(false);
    }
  };

  //  add okalot nama
  const handleAdd = async (values: any) => {
    // get member id from members array
    const memberId = members.find((member) => member.id === values.advocate);
    const newData = {
      qr_code: memberId?.id,
      ...values,
    };
    try {
      setIsLoading(true);
      const response = await axiosQuery({
        url: "/product/okalotnama/sale/",
        method: "POST",
        data: newData,
      });

      if (response.success) {
        Swal.fire({
          title: "Created Successfully!",
          text: "Okalot Name created successfully.",
          icon: "success",
          draggable: true,
          timer: 2500,
          showConfirmButton: false,
        });
        fetchData();
      } else {
        Swal.fire({
          title: "Error",
          text: "Failed to create Okalot Name.",
          icon: "error",
          draggable: true,
          timer: 2500,
          showConfirmButton: false,
        });
      }
    } catch (error: any) {
      Swal.fire({
        title: "Error",
        text: error?.response?.data?.message,
        icon: "error",
        draggable: true,
        timer: 2500,
        showConfirmButton: false,
      });
    } finally {
      form.resetFields();
      setIsLoading(false);
    }
  };
  // Open Add/Edit modal
  const openModal = (record: null | AnyObject) => {
    form.setFieldsValue(null);
    setIsAddModalVisible(true);
    if (record) {
      // setSelectedRecord(record);
      form.setFieldsValue(record);
    }
  };

  // add / edit data
  const handleSubmit = async () => {
    setIsLoading(true);
    const values = await form.validateFields();
    // get member id from members array
    const memberId = members.find((member) => member.id === values.advocate);
    const newData = {
      qr_code: memberId?.id,
      ...values,
    };
    try {
      setIsLoading(true);
      const response = await axiosQuery({
        url: "/product/okalotnama/sale/",
        method: "POST",
        data: newData,
      });

      if (response.success) {
        Swal.fire({
          title: "Created Successfully!",
          text: "Okalot Name created successfully.",
          icon: "success",
          draggable: true,
          timer: 2500,
          showConfirmButton: false,
        });
        fetchData();
      } else {
        Swal.fire({
          title: "Error",
          text: "Failed to create Okalot Name.",
          icon: "error",
          draggable: true,
          timer: 2500,
          showConfirmButton: false,
        });
      }
    } catch (error: any) {
      Swal.fire({
        title: "Error",
        text: error?.response?.data?.message,
        icon: "error",
        draggable: true,
        timer: 2500,
        showConfirmButton: false,
      });
    } finally {
      form.resetFields();
      setIsLoading(false);
    }
  };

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
        item.client_name.toLowerCase().includes(searchTerm)
    );

    setFilteredData(filtered);
    setPagination({ ...pagination, current_page: 1 });
  };

  // Handle pagination change
  const handleTableChange = (pagination: any) => {
    setPagination({
      ...pagination,
      current_page: pagination.current,
      page_size: pagination.pageSize,
    });
  };
  // table columns
  const columns: ColumnsType<AnyObject> = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Per Amount",
      dataIndex: "per_amount",
      key: "per_amount",
    },
    {
      title: "Quantity",
      dataIndex: "qty",
      key: "qty",
    },
    {
      title: "Commission Rate",
      dataIndex: "commissionrate",
      key: "commissionrate",
    },
    {
      title: "Advocate",
      dataIndex: "advocate",
      key: "advocate",
      render: (_, record) => {
        const advocate = members.find(
          (member: any) => member?.id === record?.advocate
        );
        return advocate?.eng_name;
      },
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
            title="Sale"
            icon={
              <FaFileInvoiceDollar className="size-5 hover:text-blue-800" />
            }
            onClick={() => {
              setIsModalVisible(true);
              setCurrentMember(record?.advocate);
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
      width: "20%",
    },
  ];

  return (
    <div className="relative">
      <h1 className="text-2xl font-bold text-center text-primary">
        Okalot Nama Management
      </h1>
      <div className="flex justify-between gap-5 items-center mb-5">
        <Button
          type="primary"
          className="bg-primary"
          icon={<PlusOutlined />}
          onClick={() => openModal(null)}
        >
          Add Okalot Nama
        </Button>
        <Input
          placeholder="Search by Advocate name"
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
        modalWidth="70%"
        className=" w-[90%]"
        title={"Sale Okalot Name"}
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        content={
          <>
            <div id="okalot-nama-container">
              <div
                style={{
                  fontFamily: "Arial, sans-serif",
                  margin: 0,
                  padding: 0,
                  backgroundColor: "#00a4e4",
                  color: "black",
                  width: "100%",
                  height: "100%",
                  minHeight: "95vh",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                {/* top bar */}
                <div>
                  {/* Header */}
                  <div
                    style={{
                      paddingTop: 20,
                      paddingBottom: 20,
                      paddingLeft: 20,
                      paddingRight: 20,
                      textAlign: "center",
                      color: "black",
                    }}
                  >
                    <h1 style={{ margin: 0, fontSize: 28 }}>ওকালত নামা</h1>
                    <p style={{ marginBottom: 10, fontSize: 16 }}>
                      <strong>
                        ..................................................
                      </strong>
                      আদালত, ঝিনাইদহ ।
                    </p>
                    <div
                      style={{
                        margin: 0,
                        fontSize: 16,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span>বাদী/ছায়েল/দরখাস্তকারী/আপীল্যান্ট</span>{" "}
                      <span>বিবাদী/তরফছানী/আসামী/রেসপন্ডেন্ট </span>
                    </div>
                  </div>
                  {/* okalot nama body */}
                  <div
                    style={{
                      display: "flex",
                      padding: 20,
                      alignItems: "center",
                      gap: 20,
                    }}
                  >
                    {/* show advocate nname in bangla with filter member name */}
                    <p>
                      উকিল নামঃ{" "}
                      {
                        members.find((member) => member.id === currentMember)
                          ?.bangla_name
                      }
                    </p>
                    {isClient && (
                      <QRCodeSVG
                        style={{ margin: "0px " }}
                        value={`${window.location.origin}/member/${currentMember}`}
                        title={"okalot nama qr code"}
                        size={80}
                        bgColor={"#ffffff"}
                        fgColor={"#000000"}
                        level={"L"}
                        minVersion={10}
                      />
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div
                  style={{
                    padding: 20,
                    backgroundColor: "#00a4e4",
                    color: "black",
                  }}
                >
                  <p style={{ margin: 0 }}>সাধারণ সম্পাদক ও স্বাক্ষর </p>
                </div>
              </div>
            </div>
            <Button
              onClick={generatePdfAndPrint}
              className="bg-blue-500 text-white mt-10 rounded-none  mr-2 mb-2 px-4 py-2 flex items-center"
            >
              <MdPrint className="i-Checkout mr-2" />

              {/* md loading icon */}
              {isPrinting ? (
                <div className="flex items-center gap-2">
                  Printing <FaSpinner className="animate-spin" />
                </div>
              ) : (
                "Print"
              )}
            </Button>
          </>
        }
      />

      {/* create okalot nama modal */}
      <ReusableModal
        className="lg:w-4xl md:w-3xl w-[90%]"
        title={"Add Okalot Nama"}
        visible={isAddModalVisible}
        onClose={() => handleReset()}
        onConfirm={handleSubmit}
        content={
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item
              name="advocate"
              label="Advocate"
              rules={[
                {
                  required: true,
                  message: "Please select the Advocate",
                },
              ]}
            >
              <Select
                showSearch
                placeholder="Select Advocate"
                optionFilterProp="label"
                filterOption={(input, option) =>
                  option?.label.toLowerCase().includes(input.toLowerCase())
                }
                options={members?.map((member) => ({
                  label: member.eng_name,
                  value: member.id,
                }))}
              />
            </Form.Item>
            <Form.Item
              name="per_amount"
              label="Per Amount"
              rules={[{ required: true, message: "Please enter per amount" }]}
            >
              <Input type="number" placeholder="Enter Per Amount" />
            </Form.Item>
            <Form.Item
              name="qty"
              label="Quantity"
              rules={[{ required: true, message: "Please enter quantity" }]}
            >
              <Input type="number" placeholder="Enter Quantity" />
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
                    {/* {selectedRecord ? "Updating" : "Creating"}{" "} */}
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
        title="Okalot Nama"
        loading={isLoading}
      />
    </div>
  );
};

export default OkalotNamePage;
