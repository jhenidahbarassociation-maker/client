"use client";

import React, { useEffect, useState } from "react";
import { Button, Input, Table, Space } from "antd";
import { ColumnsType } from "antd/es/table";
import { FaTrash } from "react-icons/fa6";
import DeleteModal from "@/components/ui/DeleteModal";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import Swal from "sweetalert2";
import { ITransaction } from "@/schema/transactions";
import DashboardCard from "@/components/ui/DashboardCard";

const TransactionPage = () => {
  const [data, setData] = useState<ITransaction[]>([]);
  const [filteredData, setFilteredData] = useState<ITransaction[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [selectedKey, setSelectedKey] = useState(null);
  const [isDeleteModalVisible, setDeleteModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mainBalance, setMainBalance] = useState(0);
  const [pagination, setPagination] = useState({
    total: 0,
    current_page: 1,
    page_size: 10,
  });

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
        // console.log("Members fetched successfully:", response.data.results);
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
  }, []);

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
          draggable: true,
          timer: 2500,
          showConfirmButton: false,
        });
        fetchData();
      } else {
        console.error("Error deleting data:", response.error);
        Swal.fire({
          title: "Failed to delete Product!",
          text: "Failed to delete Product. Something went wrong.",
          icon: "error",
          draggable: true,
          timer: 2500,
          showConfirmButton: false,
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
  // Table columns
  const columns: ColumnsType<any> = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: "15%",
      render: (_, record, index) => index + 1,
    },
    {
      title: "Transaction ID",
      dataIndex: "transaction_id",
      key: "transaction_id",
      width: "15%",
    },
    {
      title: "Transaction Name",
      dataIndex: "transaction_name",
      key: "transaction_name",
      width: "25%",
    },
    {
      title: "Advocate Name",
      key: "advocate",
      render: (_, record) => getAdvocateName(record.advocate),
      width: "20%",
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      width: "15%",
    },
    {
      title: "Commission",
      dataIndex: "comission_taka",
      key: "comission_taka",
      width: "15%",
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
    },
  ];

  return (
    <div className="relative">
      <h1 className="text-2xl font-bold text-center text-primary">
        Transactions History
      </h1>
      <div className="flex justify-between gap-5 items-center mb-5">
        {/* show main balance  */}
        <DashboardCard title="Main Balance" data={mainBalance || 0.0} />
      </div>
      <div className="flex justify-between gap-5 items-center mb-5">
        <Input
          placeholder="Search by Advocate Name"
          onChange={(e) => handleSearch(e)}
          style={{ width: "300px" }}
        />
      </div>

      {/* Table */}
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

export default TransactionPage;
