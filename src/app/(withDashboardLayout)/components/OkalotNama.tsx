"use client";

import React, { useEffect, useState } from "react";
import { Button, Table, Space, Form, Select, Input, Spin } from "antd";
import { ColumnsType } from "antd/es/table";
import { AnyObject } from "antd/es/_util/type";
import ReusableModal from "@/components/ui/ReusableModal";
import { FaFileInvoiceDollar, FaSpinner, FaTrash } from "react-icons/fa6";
import DeleteModal from "@/components/ui/DeleteModal";
import { PlusOutlined } from "@ant-design/icons";
import logoImg from "@/assets/file (1).png";

import { TSales } from "@/schema";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import Swal from "sweetalert2";
import { QRCodeSVG } from "qrcode.react";
import { MdPrint } from "react-icons/md";
import Image from "next/image";

const OkalotNama = () => {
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
  const [isBrowser, setIsBrowser] = useState(false);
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
    fetchData();
    fetchMember();
  }, []);

  // set window
  useEffect(() => {
    // Set isBrowser to true once the component has mounted in the browser
    setIsBrowser(typeof window !== "undefined");
  }, []);

  // delete data
  const handleDelete = async () => {
    try {
      setIsLoading(true);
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
    setDeleteModalOpen(false);
    setSelectedKey(null);
    form.resetFields();
    setIsLoading(false);
  };

  // generate pdf
  const generatePdfAndPrint = async () => {
    if (!isBrowser) return;

    try {
      setIsPrinting(true);

      // Utility: Convert image to Base64 with a grayscale filter
      const convertImageToBase64WithGrayscale = async (
        imageId: string,
        width: number,
        height: number
      ): Promise<string | null> => {
        const imgElement = document.getElementById(
          imageId
        ) as HTMLImageElement | null;

        if (imgElement && imgElement.tagName === "IMG") {
          const canvas = document.createElement("canvas");
          const context = canvas.getContext("2d");

          if (!context) {
            console.error("Failed to get canvas context");
            return null;
          }

          canvas.width = width || imgElement.naturalWidth;
          canvas.height = height || imgElement.naturalHeight;

          // Draw the image on the canvas
          context.drawImage(imgElement, 0, 0, canvas.width, canvas.height);

          // Apply grayscale filter
          const imageData = context.getImageData(
            0,
            0,
            canvas.width,
            canvas.height
          );
          const data = imageData.data;

          for (let i = 0; i < data.length; i += 4) {
            const red = data[i];
            const green = data[i + 1];
            const blue = data[i + 2];

            // Convert to grayscale using the luminosity method
            const gray = 0.3 * red + 0.59 * green + 0.11 * blue;

            data[i] = gray; // Red
            data[i + 1] = gray; // Green
            data[i + 2] = gray; // Blue
          }

          // Update the canvas with grayscale image data
          context.putImageData(imageData, 0, 0);

          // Convert canvas to Base64
          return canvas.toDataURL("image/png");
        }

        console.error(
          `Image element with id "${imageId}" not found or is not an <img> element.`
        );
        return null;
      };

      // Utility: Replace images in HTML with Base64 and grayscale
      const replaceImagesWithBase64AndGrayscale = async (
        html: string,
        images: { id: string; width: number; height: number }[]
      ): Promise<string> => {
        for (const image of images) {
          const base64 = await convertImageToBase64WithGrayscale(
            image.id,
            image.width,
            image.height
          );

          if (base64) {
            const regex = new RegExp(`<img[^>]*id="${image.id}"[^>]*>`, "g");
            html = html.replace(
              regex,
              `<img src="${base64}" id="${image.id}" style="width: ${image.width}px; height: ${image.height}px; object-fit: cover;" />`
            );
          }
        }
        return html;
      };

      // Get the raw HTML content
      const rawHtml = document.getElementById(
        "okalot-nama-container"
      )?.innerHTML;
      if (!rawHtml) {
        console.error("Container HTML not found!");
        setIsPrinting(false);
        return;
      }

      // Prepare the HTML with grayscale Base64 images
      const updatedHtml = await replaceImagesWithBase64AndGrayscale(rawHtml, [
        { id: "logo-img", width: 80, height: 80 },
        { id: "advocate-img", width: 50, height: 50 },
      ]);

      // Send request to generate PDF
      const response = await fetch("/api/generate-okalat-nama", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ html: updatedHtml }),
      });

      const data = await response.json();

      if (data.pdf) {
        const pdfData = data.pdf;

        // Convert Base64 string to Blob
        const byteCharacters = atob(pdfData); // Decode Base64 to raw binary data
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
          printWindow.print();
          printWindow.onafterprint = () => {
            // Close the window after printing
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

  useEffect(() => {
    fetchData();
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
              setCurrentMember(record);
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

  console.log(currentMember);

  // get member name and photo  from id
  const getMemberInfo = (id: number | any, data: string) => {
    const member = members.find((member) => member.id === id);
    if (data === "name") {
      return member ? member.eng_name : "N/A";
    }
    if (data === "photo") {
      return member ? member.photo : "https://placehold.co/80x80.png";
    }
    if (data === "id") {
      return member ? member.id : "";
    }
    if (data === "status") {
      return member ? member.status : "";
    }

    return member;
  };

  // 6 digit number
  const generateSixDigitNumber = () =>
    Math.floor(100000 + Math.random() * 900000);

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
          onClick={() => {
            form.resetFields();
            setIsAddModalVisible(true);
          }}
        >
          Add Okalot Name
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
                  backgroundColor: "#ffffff",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    margin: "auto",
                    backgroundColor: "#fffffff",
                    position: "relative",
                  }}
                >
                  {/* Header Section */}
                  <div
                    style={{
                      textAlign: "center",
                      fontSize: "20px",
                      fontWeight: "bold",
                    }}
                  >
                    ঝিনাইদহ আইনজীবী সমিতি
                    <br />
                    <span style={{ fontSize: "18px" }}>ওকালতনামা</span>
                  </div>

                  <div
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    {/* Image and Member Info Section */}
                    <div
                      style={{
                        border: "1px dotted #000",
                        backgroundPosition: "center",
                        padding: "15px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: "40px",
                      }}
                    >
                      {/* logo */}
                      <div style={{ position: "relative" }}>
                        <Image
                          width={100}
                          height={100}
                          id="logo-img"
                          alt="logo"
                          src={logoImg}
                          style={{
                            width: "80px",
                            height: "80px",
                            objectFit: "cover",
                          }}
                        />
                        <h4
                          style={{
                            transform: "rotate(-90deg)",
                            margin: 0,
                            fontSize: "12px",
                            fontWeight: "bold",
                            position: "absolute",
                            top: "20%",
                            left: "80%",
                            width: "100px",
                          }}
                        >
                          TK.: {currentMember && Number(currentMember?.amount)}
                        </h4>
                      </div>

                      <div style={{ marginBottom: "25px" }}>
                        <p
                          style={{
                            fontSize: "12px",
                            margin: 0,
                          }}
                        >
                          Member ID: {currentMember && currentMember?.id}
                        </p>
                        <p
                          style={{
                            fontSize: "12px",
                            margin: 0,
                          }}
                        >
                          Name:{" "}
                          {currentMember &&
                            getMemberInfo(currentMember?.advocate, "name")}
                        </p>
                      </div>

                      {/* qu code and image */}
                      <div
                        style={{
                          width: "100%",
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        {isBrowser && (
                          <QRCodeSVG
                            style={{ margin: "0px " }}
                            value={`${window.location.origin}/member/${currentMember?.id}`}
                            title={"okalot nama qr code"}
                            size={50}
                            bgColor={"#ffffff"}
                            fgColor={"#000000"}
                            level={"L"}
                            minVersion={10}
                          />
                        )}

                        {getMemberInfo(currentMember?.advocate, "photo") && (
                          <Image
                            width={50}
                            height={50}
                            id="advocate-img"
                            alt={"advocate-img"}
                            src={getMemberInfo(
                              currentMember?.advocate,
                              "photo"
                            )}
                            style={{
                              width: "50px",
                              height: "50px",
                              objectFit: "cover",
                              filter: "grayscale(100%)",
                            }}
                          />
                        )}
                      </div>
                    </div>

                    {/* Details Section */}
                    <div style={{ marginTop: "20px", fontSize: "14px" }}>
                      <p>জেলা: ___________</p>
                      <p>বিষয়: __________________________</p>
                      <p>মোকাদ্দমা/ মামলার নং: ___________</p>
                      <p>ধারা: ____________________________</p>
                      <p>বাদী/ দরখাস্তকারী/প্রতিপক্ষকারী: _________________</p>
                    </div>
                  </div>

                  {/* Main Content Section */}
                  <div
                    style={{
                      marginTop: "100px",
                      width: "95%",
                      fontSize: "14px",
                      marginLeft: "auto",
                    }}
                  >
                    <p style={{ lineHeight: "1.8rem" }}>
                      আমি আমার নিম্ন বর্ণিত বিজ্ঞ এডভোকেট সাহেব/সাহেবগণকে
                      আমার/আামাদের উপরোল্লিখিত মোকদ্দমা পরিচালনা করিবার জন্য
                      আইনজীবী নিযুক্ত করিলাম এবং মোকদ্দমার মঙ্গলার্থে সমস্ত বৈধ
                      কার্যক্রম গ্রহণ করা প্রয়োজন তাহা এবং আমার/আমাদের পক্ষে
                      টাকা জমা দেওয়া ও উঠানো, মোকদ্দমার দলিল, কাগজপত্রাদি জমা
                      দেওয়া, উঠানো যাবতীয় কার্যক্রম গ্রহণ করিবার সর্বময় ক্ষমতা
                      অর্পণ করিলাম। আরও অঙ্গীকার করিতেছি যে, আমার/আমাদের এবং
                      এডভোকেট সাহের/সাহেবগণের মধ্যে স্থিরীকৃত নির্ধারিত ফি যথা
                      সময়ে প্রথান করিতে বাধ্য রহিলাম। অন্যথায় আপনি বা আপনারা
                      আমার প্রতিনিধিদ্ধ করিতে বাধ্য নহেন। <br /> এতদ্বার্থে
                      স্বোচ্ছায় অত্র ওকালতনামায় স্বাক্ষর/টিপসহি প্রদান বাঁলাম।
                      ইতি, তারিখ--------------------- ২০ ---------
                    </p>
                  </div>

                  {/* Signature Section */}
                  <div style={{ width: "95%", marginLeft: "auto" }}>
                    {/* <div
                      style={{
                        display: "flex",
                        gap: "15px",
                        marginBottom: "10px",
                        marginTop: "20px",
                      }}
                    >
                      <p>ক্ষমতা প্রাপ্ত আইনজীবী মহোদয়</p>
                      <p>উপস্থাপনকারীর স্বাক্ষর</p>
                      <p>সম্পর্ক </p>
                    </div> */}
                    <div>
                      <div style={{ display: "flex", gap: "15px" }}>
                        <p>নাম </p>
                        <p>সদস্য নং</p>
                        <p>মোবাইল নং </p>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "15px",
                        }}
                      >
                        <span>১ ।</span>
                        <span>২ ।</span>
                        <span>৩ ।</span>
                        <span>৪ ।</span>
                        <span>৫ ।</span>
                      </div>
                    </div>
                  </div>

                  {/* Stamp Section */}
                  <div
                    style={{
                      marginTop: "30px",
                      textAlign: "center",
                    }}
                  >
                    <p style={{ fontSize: "12px" }}>
                      Serial No: {generateSixDigitNumber()}
                    </p>
                  </div>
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
        onClose={() => setIsAddModalVisible(false)}
        showCancelButton
        showConfirmButton
        onConfirm={() => {
          form
            .validateFields()
            .then((values) => {
              handleAdd(values);
            })
            .catch(() => {});
        }}
        content={
          <Form form={form} layout="vertical">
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
                options={members.map((member) => ({
                  label: member.bangla_name,
                  value: member.id,
                }))}
                placeholder="Select Advocate"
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
          </Form>
        }
      />

      <DeleteModal
        isOpen={isDeleteModalVisible}
        onConfirm={() => handleDelete()}
        onClose={() => handleReset()}
        title="Okalotnama"
        loading={isLoading}
      />
    </div>
  );
};

export default OkalotNama;
