"use client";

import React, { useEffect, useState } from "react";
import { Button, Skeleton, Table } from "antd";
import type { TableColumnsType } from "antd";
import Link from "next/link";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import { TEvent } from "@/schema";
import moment from "moment";
import Image from "next/image";

const EventTable: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [pagination, setPagination] = useState({
    total: 0,
    current_page: 1,
    page_size: 10,
  });
  const [isLoading, setIsLoading] = useState(false);

  // fetch data
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/event/list/?page=${pagination.current_page}&page_size=${pagination.page_size}`,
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

  // Handle search
  // const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const searchTerm = e.target.value.toLowerCase();

  //   const filtered = data.filter(
  //     (item) =>
  //       item.id.toString().toLowerCase().includes(searchTerm) ||
  //       item.title.toLowerCase().includes(searchTerm)
  //   );

  //   setFilteredData(filtered);
  //   setPagination({ ...pagination, current_page: 1 });
  // };

  // Handle pagination change
  const handleTableChange = (paginationData: any) => {
    setPagination((prev) => ({
      ...prev,
      current_page: paginationData.current,
      page_size: paginationData.pageSize,
    }));
  };

  const columns: TableColumnsType<TEvent> = [
    {
      title: "Image",
      dataIndex: "image",
      key: "image",
      fixed: "left",
      width: 100,
      render: (_, record) => {
        return (
          <div>
            <Image
              src={record?.image}
              alt={record.title || "Event Image"}
              width={80}
              height={80}
            />
          </div>
        );
      },
    },

    {
      title: "Title",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Event Date",
      key: "function_date",
      render: (_, record) => {
        return <p>{`${moment(record.function_date).format("MMM Do YY")}`}</p>;
      },
      align: "start",
    },
    {
      title: "Registration Last Date",
      key: "function_date",
      render: (_, record) => {
        return <p>{`${moment(record.function_date).format("MMM Do YY")}`}</p>;
      },
      align: "start",
    },
    {
      title: "View",
      dataIndex: "view",
      width: "10%",
      render: (_, record: TEvent) => (
        <Link href={`/events/${record.id}`}>
          <Button
            type="default"
            style={{
              border: "none",
              backgroundColor: "#337ab7",
              color: "white",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#286090")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#337ab7")
            }
          >
            View
          </Button>
        </Link>
      ),
    },
  ];

  // is laoding
  if (isLoading) {
    return (
      <>
        <Skeleton active />
      </>
    );
  }

  return (
    <>
      <div style={{ overflowX: "auto" }}>
        <Table<TEvent>
          columns={columns}
          pagination={{
            current: pagination.current_page,
            pageSize: pagination.page_size,
            total: pagination.total,
            showSizeChanger: true,
            pageSizeOptions: ["10", "25", "50"],
          }}
          dataSource={filteredData ? filteredData : data}
          scroll={{ x: "max-content" }}
          onChange={handleTableChange}
          showSorterTooltip={{ target: "sorter-icon" }}
          bordered={true}
          // scroll={{ x: 1000 }}
        />
      </div>

      {/* <div className="mt-8 flex justify-center">
        <Pagination
          onChange={(value) => setPage(value)}
          current={page}
          pageSize={metaData?.limit}
          total={metaData?.total}
        />
      </div> */}
    </>
  );
};

export default EventTable;
