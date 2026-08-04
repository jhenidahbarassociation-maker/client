"use client";

import ProductCard from "@/app/(withDashboardLayout)/components/ProductCard";
import ReusableModal from "@/components/ui/ReusableModal";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { TProducts } from "@/schema";
import { Alert, Button, Form, Input, Select, Skeleton } from "antd";
import Image from "next/image";
import { QRCodeSVG } from "qrcode.react";
import { useEffect, useState } from "react";
import { FaSpinner } from "react-icons/fa6";
import { MdClose, MdPowerOff, MdPrint, MdShoppingCart } from "react-icons/md";
import Swal from "sweetalert2";
import BarScanner from "./BarScanner";
import barCodeImg from "@/assets/scan.png";
import ProductSaleForSeller from "@/app/(withDashboardLayout)/components/ProductSaleForSeller";

const POSPageComponent = () => {
  const [form] = Form.useForm();
  const [productForm] = Form.useForm();
  const [members, setMembers] = useState<any[]>([]);
  const [isMemberLoading, setIsMemberLoading] = useState(false);
  const [products, setProducts] = useState<TProducts[]>([]);
  const [tableData, setTableData] = useState<any[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isProductModalVisible, setIsProductModalVisible] = useState(false);
  const [isScannerModal, setIsScannerModal] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const [shouldRenderSale, setShouldRenderSale] = useState(true);
  const [scannerLastId, setScannerLastId] = useState("");
  const [productLoading, setIsProductLoading] = useState(true);
  // const [printPhone, setPrintPhone] = useState(true);
  // const [printClientName, setClientName] = useState(true);
  // const [printAdvocate, setAdvocate] = useState(true);

  // Fetch product
  const fetchProduct = async () => {
    setIsProductLoading(true);

    try {
      const response = await axiosQuery({
        url: "/product/",
        method: "GET",
        params: { key: "value" },
      });

      if (response.success) {
        setIsProductLoading(false);

        setProducts(response.data.results);
      } else {
        console.error("Error fetching products:", response.error);
      }
    } catch (error) {
      setIsProductLoading(false);

      console.error("Error fetching products:", error);
    }
  };

  // Fetch member
  const fetchMember = async () => {
    setIsMemberLoading(true);
    try {
      const response = await axiosQuery({
        url: "/member/list/",
        method: "GET",
        params: { key: "value" },
      });

      if (response.success) {
        setMembers(response.data.results);
      } else {
        console.error("Error fetching members:", response.error);
      }
    } catch (error) {
      console.error("Error fetching members:", error);
    } finally {
      setIsMemberLoading(false);
    }
  };

  // Handle product click
  const handleProductClick = (product: TProducts) => {
    const audio = new Audio("/audio/pos-click.mp3"); // Path to your sound file
    audio.play();

    setTableData((prevData) => {
      const existingProduct = prevData.find((item) => item.id === product.id);

      if (existingProduct) {
        // If the product already exists, update the quantity and subtotal
        return prevData.map((item) =>
          item.id === product.id
            ? {
                ...item,
                qty: item.qty + 1,
                subtotal: Number((item.qty + 1) * item.price).toFixed(2), // Convert to number
              }
            : item
        );
      } else {
        // Add the product to the table
        return [
          ...prevData,
          {
            id: product.id,
            title: product.title,
            price: product.amount,
            qty: 1,
            subtotal: Number(product.amount).toFixed(2),
          },
        ];
      }
    });
  };

  // Handle product removal
  const handleRemoveProduct = (productId: number) => {
    // if id
    // if (String(productId) === scannerLastId) {
    //   setScannerLastId("0");
    // }
    setTableData((prevData) =>
      prevData.filter((item) => item.id !== productId)
    );
  };

  // get form values
  const handleSubmit = async () => {
    // if tableData then show aler
    if (tableData.length === 0) {
      return;
    }

    const formData = {
      client_name: form.getFieldValue("advocate")?.split("-")[1],
      advocate: form.getFieldValue("advocate")?.split("-")[0],
      addr: form.getFieldValue("addr"),
      phone_no: form.getFieldValue("phone_no"),
      items: tableData.map((item) => ({
        product: item.id,
        qty: item.qty,
      })),
    };

    try {
      setShouldRenderSale((prev) => !prev);
      const response = await axiosQuery({
        url: "/product/sale/",
        method: "POST",
        data: formData,
      });

      if (response.success) {
        Swal.fire({
          title: "Sale Created successfully!",
          text: "Sale Created successfully.",
          icon: "success",
        });

        fetchProduct();
      } else {
        console.error("Error creating data:", response.error);
        Swal.fire({
          title: "Failed to create Sale!",
          text: "Failed to create Sale. Something went wrong.",
          icon: "error",
        });
      }
    } catch (error: any) {
      console.error("Error fetching data:", error);
      Swal.fire({
        title: "Failed to create Sale!",
        text: error?.response?.data?.message,
        icon: "error",
      });
    }
  };

  // Fetch product
  const generatePdfAndPrint = async () => {
    try {
      setIsPrinting(true);

      // Send request to generate PDF
      const response = await fetch("/api/generate-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          html: document.getElementById("pdf-container")?.innerHTML, // Your content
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
          // reset form and table
          form.resetFields();
          setTableData([]);
          setIsModalVisible(false);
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

  // handle scanner
  const handleScanner = (id: string) => {
    // get product by id
    const produdOfFind = products.find(
      (product) => String(product.id) === String(id)
    );
    if (produdOfFind) {
      handleProductClick(produdOfFind);
    }

    console.log("current id of scanner ==>", id);
  };

  // add data
  const handleAddProduct = async (values: any) => {
    console.log("add product value ==>", values);
    setIsProductLoading(true);
    const newData = {
      ...values,
    };
    try {
      const response = await axiosQuery({
        url: "/product/add/",
        method: "POST",
        data: newData,
      });

      if (response.success) {
        Swal.fire({
          title: "Created successfully!",
          text: "Product Created successfully.",
          icon: "success",
          draggable: true,
          timer: 2500,
          showConfirmButton: false,
        });
        fetchProduct();
      } else {
        console.error("Error creating data:", response.error);
        Swal.fire({
          title: "Failed to create Product!",
          text: "Failed to create Product. Something went wrong.",
          icon: "error",
          draggable: true,
          timer: 2500,
          showConfirmButton: false,
        });
      }
    } catch (error) {
      setIsProductLoading(false);
      console.error("Error fetching data:", error);
      Swal.fire({
        title: "Failed to create Product!",
        text: "Failed to create Product. Something went wrong.",
        icon: "error",
        draggable: true,
        timer: 2500,
        showConfirmButton: false,
      });
    } finally {
      setIsProductLoading(false);
      handleReset();
    }
  };

  // handle reset field
  const handleReset = () => {
    form.resetFields();
  };

  // Call fetch functions on component mount
  useEffect(() => {
    fetchMember();
    fetchProduct();
  }, []);

  return (
    <>
      <div className="flex bg-[#fcfcfc] gap-5">
        {/* Left side */}
        <div className="w-1/2 shadow-md p-4">
          <Form form={form} layout="vertical">
            <Form.Item
              name="client_name"
              label="Client Name"
              rules={[
                { required: true, message: "Please enter a client name" },
              ]}
            >
              <Input placeholder="Enter client name" />
            </Form.Item>
            <Form.Item
              name="advocate"
              label="Advocate"
              rules={[
                { required: true, message: "Please enter an advocate name" },
              ]}
            >
              <Select
                loading={isMemberLoading}
                options={members.map((member) => ({
                  label: member.eng_name,
                  value: member.id + "-" + member.eng_name,
                }))}
                placeholder="Select member"
              />
            </Form.Item>

            <Form.Item
              name="phone_no"
              label="Phone No"
              rules={[
                { required: true, message: "Please enter a phone number" },
              ]}
            >
              <Input placeholder="Enter phone number" />
            </Form.Item>

            {/* Table */}
            <div className="overflow-y-auto overflow-x-auto mt-5">
              <table
                id="productTable"
                className="min-w-full border-collapse border border-gray-300"
              >
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left text-gray-600 font-semibold border border-gray-300">
                      Product
                    </th>
                    <th className="px-4 py-2 text-left text-gray-600 font-semibold border border-gray-300">
                      Price
                    </th>
                    <th className="px-4 py-2 text-center text-gray-600 font-semibold border border-gray-300">
                      Qty
                    </th>
                    <th className="px-4 py-2 text-center text-gray-600 font-semibold border border-gray-300">
                      Subtotal
                    </th>
                    <th className="px-4 py-2 text-center text-gray-600 font-semibold border border-gray-300">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody id="productTableBody">
                  {tableData.length > 0 ? (
                    tableData.map((item) => (
                      <tr key={item.id} className="border-b">
                        <td className="py-4 px-6">{item.title}</td>
                        <td className="py-4 px-6 text-gray-700">
                          ${item.price}
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center">
                            <button
                              onClick={() =>
                                setTableData((prevData) =>
                                  prevData.map((data) =>
                                    data.id === item.id && data.qty > 1
                                      ? {
                                          ...data,
                                          qty: data.qty - 1,
                                          subtotal: Number(
                                            (data.qty - 1) * data.price
                                          ).toFixed(2),
                                        }
                                      : data
                                  )
                                )
                              }
                              className="bg-blue-500 text-white text-sm px-2 py-1 rounded-l-md hover:bg-blue-600"
                            >
                              -
                            </button>
                            <input
                              type="text"
                              className="w-12 text-center outline-none border-none"
                              value={item.qty}
                              readOnly
                            />
                            <button
                              onClick={() =>
                                setTableData((prevData) =>
                                  prevData.map((data) =>
                                    data.id === item.id
                                      ? {
                                          ...data,
                                          qty: data.qty + 1,
                                          subtotal: Number(
                                            (data.qty + 1) * data.price
                                          ).toFixed(2),
                                        }
                                      : data
                                  )
                                )
                              }
                              className="bg-blue-500 text-white text-sm px-2 py-1 rounded-r-md hover:bg-blue-600"
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-center text-gray-700">
                          ${Number(item.subtotal).toFixed(2)}
                        </td>
                        <td className="py-4 px-6 text-center">
                          <MdClose
                            onClick={() => handleRemoveProduct(item.id)}
                            className="text-red-500 text-2xl cursor-pointer"
                          />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-4 py-3 text-center text-gray-500"
                      >
                        <Alert
                          message="Please add at least 1 product"
                          type="error"
                          showIcon
                        />
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            {/* Total amount */}
            <div className="bg-teal-400 mt-5 text-lg font-extrabold h-10 mb-5 p-1 flex items-center justify-center">
              <span>
                Total Payable : $
                {Number(
                  tableData.reduce(
                    (acc, item) => acc + Number(item.subtotal),
                    0
                  )
                ).toFixed(2)}
              </span>
            </div>
            {/* Action buttons */}
            <div className="flex mt-2 mb-0 w-full flex-wrap">
              <button
                onClick={() => setTableData([])}
                type="button"
                className="bg-red-500 text-white rounded-full ripple mr-2 mb-2 px-4 py-2 flex items-center"
              >
                <MdPowerOff className="i-Power-2 mr-2" />
                Reset
              </button>
              <button
                type="submit"
                disabled={tableData.length === 0}
                onClick={() => {
                  if (tableData.length === 0) {
                    return;
                  }
                  setIsModalVisible(true);
                  handleSubmit();
                }}
                className={`${
                  tableData.length === 0
                    ? "bg-gray-500 text-white"
                    : "bg-green-500 text-white"
                } rounded-full ripple mr-2 mb-2 px-4 py-2 flex items-center`}
              >
                <MdShoppingCart className="i-Checkout mr-2" />
                Pay Now
              </button>
            </div>
          </Form>
        </div>

        {/* Right side */}
        <div className="w-1/2 shadow-md p-4">
          <div className="flex gap-5 items-center">
            <div
              className="w-[50px] h-[50px] cursor-pointer"
              onClick={() => setIsScannerModal(true)}
            >
              <Image
                className="w-full h-full object-cover "
                src={barCodeImg}
                width={50}
                height={50}
                alt="bar code"
              />
            </div>
            <Button onClick={() => setIsProductModalVisible(true)}>
              Add Product
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 p-4">
            {productLoading ? (
              <>
                <Skeleton />
                <Skeleton />
                <Skeleton />
                <Skeleton />
              </>
            ) : (
              products?.map((product: TProducts) => (
                <ProductCard
                  id={product.id.toString()}
                  key={product.id}
                  title={product.title}
                  amount={product.amount}
                  onClick={() => handleProductClick(product)}
                />
              ))
            )}
          </div>
        </div>

        {/* product add modal */}
        <ReusableModal
          className="lg:w-4xl md:w-3xl w-[90%]"
          title={"Add Product"}
          visible={isProductModalVisible}
          onClose={() => setIsProductModalVisible(false)}
          showCancelButton
          showConfirmButton
          onConfirm={() => {
            productForm
              .validateFields()
              .then((values) => {
                if (values) {
                  handleAddProduct(values);
                }
              })
              .catch(() => {});
          }}
          content={
            <Form form={productForm} layout="vertical">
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
            </Form>
          }
        />

        {/* scanner modal */}
        <ReusableModal
          className="lg:w-4xl md:w-3xl w-[90%]"
          title={"Scann Bar Code"}
          visible={isScannerModal}
          onClose={() => setIsScannerModal(false)}
          content={
            <>
              <BarScanner
                handleScanner={handleScanner}
                setIsScannerModal={setIsScannerModal}
                scannerLastId={scannerLastId}
                setScannerLastId={setScannerLastId}
              />
            </>
          }
        />

        {/* print modal  */}
        <ReusableModal
          className="lg:w-4xl md:w-3xl w-[90%]"
          title={"Invoice Sale"}
          visible={isModalVisible}
          onClose={() => {
            setIsModalVisible(false);
          }}
          content={
            <>
              <div
                id="pdf-container"
                style={{ fontFamily: "Arial, sans-serif" }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#fff",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      backgroundColor: "#fff",
                    }}
                  >
                    {/* Logo Section */}
                    <div style={{ textAlign: "center", marginBottom: "16px" }}>
                      <p
                        style={{
                          fontSize: "14px",
                          textAlign: "left",
                          color: "#4b5563",
                        }}
                      >
                        <strong>Date</strong>: {new Date().toLocaleDateString()}
                        <br />
                        <br />
                        <strong>Phone</strong>: {form.getFieldValue("phone_no")}
                        <br />
                        <strong>Client Name</strong>:{" "}
                        {form.getFieldValue("client_name")}
                        <br />
                        <strong>Advocate</strong>:{" "}
                        {form.getFieldValue("advocate")?.split("-")[1]}
                      </p>
                    </div>

                    {/* Items Section */}
                    <table
                      style={{
                        width: "100%",
                        fontSize: "14px",
                        textAlign: "left",
                        color: "#4b5563",
                        marginBottom: "16px",
                      }}
                    >
                      <tbody>
                        {tableData.map((item, index) => (
                          <tr
                            style={{ borderBottom: "2px dotted #e5e7eb" }}
                            key={index}
                          >
                            <td colSpan={3} style={{ padding: "8px 0" }}>
                              {item.title}
                              <br />
                              {item.qty} X {item.price}
                            </td>
                            <td style={{ textAlign: "right" }}>
                              {item.subtotal}
                            </td>
                          </tr>
                        ))}
                        <tr
                          style={{
                            borderTop: "1px solid #e5e7eb",
                            fontWeight: "bold",
                          }}
                        >
                          <td colSpan={3} style={{ padding: "8px 0" }}>
                            Grand Total
                          </td>
                          <td style={{ textAlign: "right" }}>
                            {Number(
                              tableData.reduce(
                                (acc, item) => acc + Number(item.subtotal),
                                0
                              )
                            ).toFixed(2)}
                          </td>
                        </tr>
                      </tbody>
                    </table>

                    {/* Payment Details Section */}
                    <table
                      style={{
                        width: "100%",
                        fontSize: "14px",
                        padding: "0 16px",
                        marginBottom: "16px",
                      }}
                    >
                      <thead style={{ width: "100%" }}>
                        <tr style={{ backgroundColor: "#e5e7eb" }}>
                          <th
                            style={{ padding: "8px 16px", textAlign: "left" }}
                          >
                            Paid By:
                          </th>
                          <th
                            style={{ padding: "8px 16px", textAlign: "center" }}
                          >
                            Amount:
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: "2px dotted #e5e7eb" }}>
                          <td style={{ padding: "8px 16px" }}>Cash</td>
                          <td
                            style={{ padding: "8px 16px", textAlign: "center" }}
                          >
                            {Number(
                              tableData.reduce(
                                (acc, item) => acc + Number(item.subtotal),
                                0
                              )
                            ).toFixed(2)}{" "}
                            Tk
                          </td>
                        </tr>
                      </tbody>
                    </table>

                    {/* Footer Section */}
                    <div
                      style={{
                        textAlign: "center",
                        fontSize: "14px",
                        color: "#4b5563",
                      }}
                    >
                      <p style={{ fontWeight: "bold", marginBottom: "8px" }}>
                        Thank You
                      </p>
                      <QRCodeSVG
                        style={{ margin: "20px auto" }}
                        value={`Print Date: ${new Date().toLocaleDateString()} |
                          Print Time: ${new Date().toLocaleTimeString()} | 
                          Address: ${form.getFieldValue("addr")} |
                          Phone: ${form.getFieldValue("phone_no")} |
                          Advocate: ${
                            form.getFieldValue("advocate")?.split("-")[1]
                          } |
                          Total Payable: ${Number(
                            tableData.reduce(
                              (acc, item) => acc + Number(item.subtotal),
                              0
                            )
                          ).toFixed(2)} |
                          Paid By: Cash | Paid Amount: ${Number(
                            tableData.reduce(
                              (acc, item) => acc + Number(item.subtotal),
                              0
                            )
                          ).toFixed(2)} |
                          Product: ${tableData
                            .map((item, index) => `${index + 1}. ${item.title}`)
                            .join(", ")}`}
                        title={"Title for my QR Code"}
                        size={80}
                        bgColor={"#ffffff"}
                        fgColor={"#000000"}
                        level={"L"}
                        minVersion={10}
                      />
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
                  "Print PDF"
                )}
              </Button>
            </>
          }
        />
      </div>

      <div className="mt-10">
        <ProductSaleForSeller shouldRenderSale={shouldRenderSale} />
      </div>
    </>
  );
};

export default POSPageComponent;
