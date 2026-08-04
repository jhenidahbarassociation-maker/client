"use client";

import { Button, Table } from "antd";
import { DownloadIcon } from "lucide-react";
import Link from "next/link";
import { ColumnsType } from "antd/es/table";
import { AnyObject } from "antd/es/_util/type";
import { useEffect, useState } from "react";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { Spin } from "antd";

const NoticeTable = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<any[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [pagination, setPagination] = useState({
    total: 0,
    current_page: 1,
    page_size: 10,
  });

  // Fetch data
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/notice/list/?page=${pagination.current_page}&page_size=${pagination.page_size}`,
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

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    fetchData();
  }, [pagination.current_page, pagination.page_size]);

  const handleTableChange = (paginationData: any) => {
    setPagination((prev) => ({
      ...prev,
      current_page: paginationData.current,
      page_size: paginationData.pageSize,
    }));
  };

  // is laoding
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-96">
        <Spin />
      </div>
    );
  }

  const handleDownload = (url: string) => {
    // Create an anchor element
    const link = document.createElement("a");
    link.href = url;
    link.download = url.split("/").pop() || "download"; // Extract file name from URL
    document.body.appendChild(link);

    // Simulate a click to trigger download
    link.click();

    // Remove the link from the DOM
    document.body.removeChild(link);
  };

  const columns: ColumnsType<AnyObject> = [
    {
      title: "Notice Title",
      dataIndex: "title",
      width: "50%",
    },
    {
      title: "Function Date",
      dataIndex: "function_date",
      width: "20%",
    },
    {
      title: "Attachment",
      dataIndex: "image",
      render: (_, record) => (
        <Button
          type="default"
          style={{
            border: "none",
            backgroundColor: "#197659",
            color: "white",
          }}
          onClick={() => handleDownload(record.image)}
        >
          Download <DownloadIcon className="w-4 h-4" />
        </Button>
      ),
      width: "20%",
    },
    {
      title: "View",
      dataIndex: "id",
      render: (id) => (
        <Link href={`/notice/${id}`}>
          <Button
            type="default"
            style={{
              border: "none",
              backgroundColor: "#337ab7",
              color: "white",
            }}
          >
            View
          </Button>
        </Link>
      ),
      width: "10%",
    },
  ];

  return (
    <>
      <div style={{ overflowX: "auto" }} className="mb-5">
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
        />
      </div>
    </>
  );
};

export default NoticeTable;
