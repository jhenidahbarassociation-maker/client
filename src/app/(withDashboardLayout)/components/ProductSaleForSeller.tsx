"use client";

import React, { useEffect, useState } from "react";
import { Input, Table, Skeleton } from "antd";
import { ColumnsType } from "antd/es/table";
import { AnyObject } from "antd/es/_util/type";
import DeleteModal from "@/components/ui/DeleteModal";

import { TSales } from "@/schema";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import Swal from "sweetalert2";

const ProductSaleForSeller = ({
  shouldRenderSale,
}: {
  shouldRenderSale: boolean;
}) => {
  const [data, setData] = useState<TSales[]>([]);
  const [filteredData, setFilteredData] = useState<TSales[]>([]);
  const [selectedKey, setSelectedKey] = useState(null);
  const [isDeleteModalVisible, setDeleteModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [pagination, setPagination] = useState({
    total: 0,
    current_page: 1,
    page_size: 10,
  });

  // get product
  const fetchProduct = async () => {
    try {
      const response = await axiosQuery({
        url: `/product/?page=${pagination.current_page}&page_size=${pagination.page_size}`,
        method: "GET",
      });

      if (response.success) {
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
        url: `/product/sale/list/?page=${pagination.current_page}&page_size=${pagination.page_size}`,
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
    fetchProduct();
  }, [shouldRenderSale]);

  // Handle pagination change
  useEffect(() => {
    if (pagination.current_page && pagination.page_size) {
      fetchData();
      fetchProduct();
    }
  }, [pagination.current_page, pagination.page_size, shouldRenderSale]);

  // delete data
  const handleDelete = async () => {
    try {
      setIsLoading(true);
      const response = await axiosQuery({
        url: `/product/sale/delete/`,
        method: "DELETE",
        data: {
          sale_ids: [selectedKey],
        },
      });

      if (response.success) {
        Swal.fire({
          title: "Sale Deleted successfully!",
          text: "Sale Deleted successfully.",
          icon: "success",
        });
        fetchData();
      } else {
        Swal.fire({
          title: "Failed to delete Sale!",
          text: "Failed to delete Sale. Something went wrong.",
          icon: "error",
        });
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      Swal.fire({
        title: "Failed to delete Sale!",
        text: "Failed to delete Sale. Something went wrong.",
        icon: "error",
      });
    } finally {
      handleReset();
    }
  };

  // Handle pagination change
  useEffect(() => {
    fetchData();
  }, [pagination.current_page, pagination.page_size]);

  // Handle search
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchTerm = e.target.value.toLowerCase();

    const filtered = data.filter(
      (item) =>
        item.client_name.toLowerCase().includes(searchTerm) ||
        item.phone_no.toLowerCase().includes(searchTerm)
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
  // table columns
  const columns: ColumnsType<AnyObject> = [
    {
      title: "Client Name",
      dataIndex: "client_name",
      key: "client_name",
    },
    {
      title: "Address",
      dataIndex: "addr",
      key: "addr",
    },
    {
      title: "Phone No",
      dataIndex: "phone_no",
      key: "phone_no",
    },
    {
      title: "Product",
      dataIndex: "items",
      key: "items",
      render: (_, record) => {
        return (
          <div className="flex gap-3 flex-col items-center">
            {record.items.map((item: any, index: number) => (
              <div key={index}>
                {item.product.title} - {item.qty}
              </div>
            ))}
          </div>
        );
      },
    },
    // {
    //   title: "Actions",
    //   key: "actions",
    //   fixed: "right",
    //   align: "center",
    //   render: (_, record) => (
    //     <Space>
    //       {/* <Button
    //         type="link"
    //         icon={<FaPen className="size-5 hover:text-blue-800" />}
    //         onClick={() => {
    //           setCurrentData(record);
    //           form.setFieldsValue(record);
    //           setIsModalVisible(true);
    //         }}
    //       ></Button> */}
    //       <Button
    //         type="link"
    //         danger
    //         icon={<FaTrash className="size-5 hover:text-red-800" />}
    //         onClick={() => {
    //           setSelectedKey(record.id);
    //           setDeleteModalOpen(true);
    //         }}
    //       ></Button>
    //     </Space>
    //   ),
    //   width: "20%",
    // },
  ];

  if (isLoading) {
    return (
      <>
        <Skeleton />
      </>
    );
  }

  return (
    <div className="relative mt-7">
      <h1 className="text-2xl font-bold text-center text-primary">
        Prouct Sale List
      </h1>

      <div className="flex justify-between gap-5 items-center mb-5">
        <Input
          placeholder="Search by name"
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

export default ProductSaleForSeller;
