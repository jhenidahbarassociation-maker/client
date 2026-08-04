"use client";

import React, { useEffect, useState } from "react";
import { Button, Input, Table, Space, DatePicker, Skeleton } from "antd";
import { ColumnsType } from "antd/es/table";
import { FaSpinner, FaTrash } from "react-icons/fa6";
import DeleteModal from "@/components/ui/DeleteModal";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import Swal from "sweetalert2";
import { ITransaction } from "@/schema/transactions";
import DashboardCard from "@/components/ui/DashboardCard";
import moment from "moment";
import { MdFilterAlt, MdPrint } from "react-icons/md";
import { AnyObject } from "antd/es/_util/type";

const Transaction = ({ shouldRenderSale }: { shouldRenderSale: boolean }) => {
  const [data, setData] = useState<ITransaction[]>([]);
  const [filteredData, setFilteredData] = useState<ITransaction[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [selectedKey, setSelectedKey] = useState(null);
  const [isDeleteModalVisible, setDeleteModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mainBalance, setMainBalance] = useState(0);
  const [isPrinting, setIsPrinting] = useState(false);
  const [pagination, setPagination] = useState({
    total: 0,
    current_page: 1,
    page_size: 10,
  });
  const { RangePicker } = DatePicker;
  const [todayAmount, setTodayAmount] = useState(0);

  // Fetch members
  const fetchMember = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: "/member/list/",
        method: "GET",
        params: { key: "value" },
      });

      if (response.success) {
        setMembers(response.data.results);
        console.log("Members fetched successfully:", response.data.results);
      } else {
        console.error("Error fetching members:", response.error);
      }
    } catch (error) {
      console.error("Error fetching members:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch transactions data
  const fetchData = async () => {
    setIsLoading(true);
    const response = await axiosQuery({
      url: `/transaction/?page=${pagination.current_page}&page_size=${pagination.page_size}`,
      method: "GET",
    });

    if (response.success) {
      setData(response.data.results);
      setFilteredData(response.data.results);
      // set today amount from response.data.results
      setTodayAmount(
        response.data.results
          .filter((item: ITransaction) =>
            moment(item.created_at).isSame(moment(), "day")
          )
          .reduce(
            (sum: number, item: ITransaction) => sum + parseFloat(item.amount),
            0
          )
          .toFixed(2)
      );
      setPagination((prev) => ({
        ...prev,
        page_size: response.data.page_size,
        current_page: response.data.current_page,
        total: response.data.total_data_count,
      }));
      setIsLoading(false);
    } else {
      console.error("Error fetching transactions:", response.error);
      setIsLoading(false);
    }
  };

  // fetch main balance
  const fetchMainBalance = async () => {
    setIsLoading(true);
    const response = await axiosQuery({
      url: "/transaction/main_balance/",
      method: "GET",
    });
    if (response.success) {
      setMainBalance(response.data.results[0].total_balance);
    } else {
      console.error("Error fetching main balance:", response.error);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchData();
    fetchMember();
    fetchMainBalance();
  }, [shouldRenderSale]);

  const getAdvocateName = (advocateId: number) => {
    const member = members.find((member) => member.id === advocateId);
    return member ? member.eng_name : "Unknown";
  };

  // Delete data
  const handleDelete = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/transaction/delete/${selectedKey}/`,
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
        console.error("Error deleting data:", response.error);
        Swal.fire({
          title: "Failed to delete Product!",
          text: "Failed to delete Product. Something went wrong.",
          icon: "error",
        });
      }
    } catch (error) {
      console.error("Error deleting data:", error);
      Swal.fire({
        title: "Failed to delete Product!",
        text: "Failed to delete Product. Something went wrong.",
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
        item.advocate.toString().toLowerCase().includes(searchTerm) ||
        item.transaction_name.toString().toLowerCase().includes(searchTerm) ||
        item.transaction_id.toString().toLowerCase().includes(searchTerm)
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
    setDeleteModalOpen(false);
    setSelectedKey(null);
    setIsLoading(false);
  };

  // generate pdf
  const generatePdfAndPrint = async () => {
    try {
      setIsPrinting(true);

      // Send request to generate PDF
      const response = await fetch("/api/generate-transaction-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          html: document.getElementById("transaction-table")?.innerHTML, // Your content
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

  // Table columns
  const columns: ColumnsType<AnyObject> = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      render: (_, record, index) => index + 1,
      width: "10%",
    },
    {
      title: "Transaction ID",
      dataIndex: "transaction_id",
      key: "transaction_id",
      width: "10%",
    },
    {
      title: "Transaction Name",
      dataIndex: "transaction_name",
      key: "transaction_name",
      width: "15%",
    },
    {
      title: "Advocate Name",
      key: "advocate",
      render: (_, record) => getAdvocateName(record?.advocate),
      width: "15%",
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      width: "10%",
    },
    {
      title: "Commission",
      dataIndex: "comission_taka",
      key: "comission_taka",
      width: "10%",
    },
    {
      title: "Date",
      dataIndex: "created_at",
      key: "created_at",
      render: (_, record) => moment(record.created_at).format("DD MMM YYYY"),
      filterDropdown: ({
        setSelectedKeys,
        selectedKeys,
        confirm,
        clearFilters,
      }: any) => (
        <div style={{ padding: 8 }}>
          <RangePicker
            onOpenChange={() => {
              if (selectedKeys.length > 0) {
                setSelectedKeys([]);
              }
            }}
            onChange={(_, dateStrings: [string, string]) => {
              // Only set selectedKeys when both start and end dates are provided
              setSelectedKeys(
                dateStrings[0] && dateStrings[1] ? [dateStrings] : []
              );
            }}
            value={
              selectedKeys &&
              selectedKeys[0] && [
                moment(selectedKeys[0][0], "YYYY-MM-DD"),
                moment(selectedKeys[0][1], "YYYY-MM-DD"),
              ]
            }
            style={{ marginBottom: 8, display: "block" }}
          />
          <Space>
            <Button
              type="primary"
              onClick={() => confirm()}
              size="small"
              style={{ width: 90 }}
            >
              Search
            </Button>
            <Button
              onClick={() => {
                clearFilters?.(); // Ensure clearFilters works correctly
                setSelectedKeys([]); // Reset selectedKeys when clearing filters
              }}
              size="small"
              style={{ width: 90 }}
            >
              Reset
            </Button>
          </Space>
        </div>
      ),
      filterIcon: (filtered) => (
        <MdFilterAlt
          style={{
            color: filtered ? "#95ddff8a" : undefined, // Customize the active and default colors
          }}
          className="size-5 text-[#fff]"
        />
      ),
      onFilter: (value, record) => {
        if (!value) return false;
        const [start, end]: any = value;
        const recordDate = moment(record.created_at);
        return recordDate.isBetween(
          moment(start, "YYYY-MM-DD"),
          moment(end, "YYYY-MM-DD"),
          "day",
          "[]"
        );
      },
      width: "10%",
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
            danger
            icon={<FaTrash className="size-5 hover:text-red-800" />}
            onClick={() => {
              setSelectedKey(record.id);
              setDeleteModalOpen(true);
            }}
          ></Button>
        </Space>
      ),
      width: "10%",
      className: "actioniColumn",
    },
  ];

  // if (isLoading) {
  //   return (
  //     <div className="flex justify-center items-center h-[80vh]">
  //       <Spin />
  //     </div>
  //   );
  // }
  return (
    <div className="relative">
      <h1 className="text-2xl font-bold text-center text-primary">
        Transactions History
      </h1>
      <div className="flex justify-between gap-5 items-center mb-5">
        {/* show main balance  */}
        <DashboardCard title="Main Balance" data={mainBalance || 0.0} />
        <DashboardCard title="Today Balance" data={todayAmount} />
      </div>
      <div className="flex justify-between gap-5 items-center mb-5">
        <Input
          placeholder="Search by Advocate Name"
          onChange={(e) => handleSearch(e)}
          style={{ width: "300px" }}
        />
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
      </div>

      {/* Table */}
      <div id="transaction-table">
        {isLoading ? (
          <Skeleton active />
        ) : (
          <Table
            rowKey="id"
            columns={columns}
            pagination={{
              current: pagination.current_page,
              pageSize: pagination.page_size,
              total: pagination.total,
              showSizeChanger: true,
              pageSizeOptions: ["10", "25", "50", "100", "200", "300", "500"],
            }}
            onChange={handleTableChange}
            dataSource={filteredData ? filteredData : data}
            scroll={{ x: "max-content" }}
            className="custom-table"
            bordered={true}
            loading={isLoading}
          />
        )}
      </div>

      <DeleteModal
        isOpen={isDeleteModalVisible}
        onConfirm={() => handleDelete()}
        onClose={() => handleReset()}
        title="Transaction"
        loading={isLoading}
      />
    </div>
  );
};

export default Transaction;
