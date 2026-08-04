"use client";

import React, { useEffect, useState } from "react";
import {
  Button,
  Input,
  Table,
  Form,
  Space,
  UploadProps,
  Upload,
  DatePicker,
  Select,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { ColumnsType } from "antd/es/table";
import { AnyObject } from "antd/es/_util/type";
import ReusableModal from "@/components/ui/ReusableModal";
import DeleteModal from "@/components/ui/DeleteModal";
import { FaPen, FaSpinner, FaTrash } from "react-icons/fa6";
import { axiosQuery } from "@/helpers/axios/axiosBaseQuery";
import Image from "next/image";
import Swal from "sweetalert2";
import imageUploadCloudinary from "@/utils/imageUploadCloudinary";
import moment from "moment";
import {
  bloodGroupOptions,
  divisionOptions,
  genderOptions,
  memberTypeOptions,
  religionOptions,
  statusOptions,
} from "../../../(withCommonLayout)/registration/constant";
import { dcAddress } from "@/utils/dcAdress";

export type updazilaType = {
  upazila: string;
  district: string;
  division: string;
};

const Member = () => {
  const [data, setData] = useState<any[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [pagination, setPagination] = useState({
    total: 0,
    current_page: 1,
    page_size: 10,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isDeleteModalVisible, setDeleteModalOpen] = useState(false);
  const [fileList, setFileList] = useState<any[]>([]);
  const [form] = Form.useForm();
  const num1 = Math.floor(Math.random() * 10) + 1;
  const num2 = Math.floor(Math.random() * 10) + 1;

  //  permanent address state
  const [permanentDivision, setPermanentDivision] = useState<string>();
  const [permanentDistrict, setPermanentDistrict] = useState<string>();

  //  present address state
  const [presentDivision, setPresentDivision] = useState<string>();
  const [presentDistrict, setPresentDistrict] = useState<string>();

  //  permanent district and upazila data
  const permanentDistrictData = dcAddress.districtsOf(permanentDivision as any);
  const permanentUpazilaData = dcAddress.upazilasOf(
    permanentDistrict as string
  );

  //  present district and upazila data
  const presentDistrictData = dcAddress.districtsOf(presentDivision as any);
  const presentUpazilaData = dcAddress.upazilasOf(presentDistrict as string);

  //  permanent district and upazila options
  const permanentDistrictOptions = permanentDistrictData.map(
    (item: string) => ({
      label: item,
      value: item,
    })
  );
  const permanentUpazilaOptions = permanentUpazilaData.map(
    (upazila: string) => ({
      label: upazila,
      value: upazila,
    })
  );

  //  present district and upazila options
  const presentDistrictOptions = presentDistrictData.map((item: string) => ({
    label: item,
    value: item,
  }));
  const presentUpazilaOptions = presentUpazilaData.map((upazila: string) => ({
    label: upazila,
    value: upazila,
  }));

  /* ========================= */
  // Handle file changes
  const handleUpload: UploadProps["onChange"] = ({ fileList }) => {
    setFileList(fileList);
  };

  // Fetch data
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/member/list/`,
        method: "GET",
        params: {
          page: pagination.current_page,
          page_size: pagination.page_size,
        },
      });

      if (response?.success) {
        setData(response?.data?.results);
        setFilteredData(response?.data?.results);
        setPagination((prev) => ({
          ...prev,
          page_size: response.data.page_size,
          current_page: response.data.current_page,
          total: response.data.total_data_count,
        }));
        // console.log("Data fetched successfully:", response.data);
      } else {
        console.error("Error fetching data:", response?.data?.error);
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

  // Open Add/Edit modal
  const openModal = (record: null | AnyObject) => {
    console.log("record", record);
    form.setFieldsValue(null);
    setIsModalVisible(true);
    if (record) {
      const recordWithDateConverted = {
        ...record,
        bod: record.bod ? moment(record.bod, "YYYY-MM-DD") : null,
        bar_enroll_date: record.bar_enroll_date
          ? moment(record.bar_enroll_date, "YYYY-MM-DD")
          : null,
        present_division: record?.present?.[0]?.division || "",
        present_district: record?.present?.[0]?.district || "",
        present_upazila: record?.present?.[0]?.upazila || "",
        present_post_code: record?.present?.[0]?.post_code || "",
        present_village: record?.present?.[0]?.village || "",
        present_house_road: record?.present?.[0]?.house_road || "",
        permanent_division: record?.parmanent?.[0]?.division || "",
        permanent_district: record?.parmanent?.[0]?.district || "",
        permanent_upazila: record?.parmanent?.[0]?.upazila || "",
        permanent_post_code: record?.parmanent?.[0]?.post_code || "",
        permanent_village: record?.parmanent?.[0]?.village || "",
        permanent_house_road: record?.parmanent?.[0]?.house_road || "",
      };
      setSelectedRecord(recordWithDateConverted);
      form.setFieldsValue(recordWithDateConverted);
    }
  };

  // add / edit data
  const handleSubmit = async () => {
    setIsLoading(true);
    const values = await form.validateFields();
    let imageUrl = selectedRecord
      ? selectedRecord.photo
      : "https://cdn-icons-png.flaticon.com/512/21/21104.png";

    if (fileList.length > 0) {
      const url = await imageUploadCloudinary(fileList[0].originFileObj);
      imageUrl = url;
    }
    console.log("values", values);

    try {
      if (selectedRecord) {
        const updatedData = {
          captcha_question: `${num1} + ${num2}`,
          captcha_answer: Number(values.captcha_ans || 0),
          member_id: values.member_id,
          bangla_name: values.bangla_name,
          eng_name: values.eng_name,
          father_bangla_name: values.father_bangla_name,
          father_eng_name: values.father_eng_name,
          mother_name: values.mother_name,
          husband_bangla_name: values.husband_bangla_name,
          husband_eng_name: values.husband_eng_name,
          gender: values.gender,
          nid_number: values.nid_number,
          bod: values.bod ? moment(values.bod).format("YYYY-MM-DD") : null,
          religion: values.religion,
          blood_group: values.blood_group,
          email: values.email,
          phone: values.phone,
          whatsapp: values.whatsapp,
          nominee_name: values.nominee_name,
          relation_nominee: values.relation_nominee,
          nominee_nid: values.nominee_nid,
          present_inenglish: values.present_inenglish,
          bar_enroll_date: moment(new Date()).format("YYYY-MM-DD"),
          sanad_number: values.sanad_number,
          bar_exam_roll: values.bar_exam_roll,
          educations: values.educations,
          // educations: {
          //   ...values.educations.map((item: any) => {
          //     return {
          //       member: selectedRecord.id,
          //       degree: item.degree,
          //       institution: item.institution,
          //       passing_year: item.passing_year,
          //       department: item.department,
          //       grade: item.grade,
          //     };
          //   }),
          // },
          present: [
            {
              id: selectedRecord.id,
              division: values.present_division,
              district: values.present_district,
              upazila: values.present_upazila,
              post_code: values.present_post_code,
              village: values.present_village,
              house_road: values.present_house_road,
            },
          ],
          parmanent: [
            {
              id: selectedRecord.id,
              division: values.permanent_division,
              district: values.permanent_district,
              upazila: values.permanent_upazila,
              post_code: values.permanent_post_code,
              village: values.permanent_village,
              house_road: values.permanent_house_road,
            },
          ],
          photo: imageUrl,
          status: values.status,
          member_status: values.member_status,
        };

        console.log("updateddata", updatedData);
        // Edit mode
        const response = await axiosQuery({
          url: `/member/${selectedRecord.id}/`,
          method: "PATCH",
          data: updatedData,
        });

        if (response.success) {
          Swal.fire(
            "Member Updated",
            "Member updated successfully.",
            "success"
          );
          fetchData();
          handleReset();
        } else {
          Swal.fire("Error", "Failed to update Member.", "error");
        }
      } else {
        const newData = {
          captcha_question: `${num1} + ${num2}`,
          captcha_answer: Number(values.captcha_ans),
          member_id: values.member_id,
          bangla_name: values.bangla_name,
          eng_name: values.eng_name,
          father_bangla_name: values.father_bangla_name,
          father_eng_name: values.father_eng_name,
          mother_name: values.mother_name,
          husband_bangla_name: values.husband_bangla_name,
          husband_eng_name: values.husband_eng_name,
          gender: values.gender,
          nid_number: values.nid_number,
          bod: values.bod ? moment(values.bod).format("YYYY-MM-DD") : null,
          religion: values.religion,
          blood_group: values.blood_group,
          email: values.email,
          phone: values.phone,
          whatsapp: values.whatsapp,
          nominee_name: values.nominee_name,
          relation_nominee: values.relation_nominee,
          nominee_nid: values.nominee_nid,
          present_inenglish: values.present_inenglish,
          bar_enroll_date: moment(new Date()).format("YYYY-MM-DD"),
          sanad_number: values.sanad_number,
          bar_exam_roll: values.bar_exam_roll,
          educations: values.educations,
          present: [
            {
              division: values.present_division,
              district: values.present_district,
              upazila: values.present_upazila,
              post_code: values.present_post_code,
              village: values.present_village,
              house_road: values.present_house_road,
            },
          ],
          parmanent: [
            {
              division: values.permanent_division,
              district: values.permanent_district,
              upazila: values.permanent_upazila,
              post_code: values.permanent_post_code,
              village: values.permanent_village,
              house_road: values.permanent_house_road,
            },
          ],
          photo: imageUrl,
        };
        const response = await axiosQuery({
          url: "/member/registration/",
          method: "POST",
          data: newData,
        });

        console.log(response);
        if (response.success) {
          Swal.fire(
            "Member Created",
            "Member created successfully.",
            "success"
          );
          fetchData();
          handleReset();
        } else {
          Swal.fire("Error", "Failed to create Member.", "error");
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

  // handle Delete data
  const handleDelete = async () => {
    setIsLoading(true);
    try {
      const response = await axiosQuery({
        url: `/member/${selectedRecord.id}/`,
        method: "DELETE",
      });

      if (response.success) {
        Swal.fire("Deleted", "Member deleted successfully.", "success");
        fetchData();
      } else {
        Swal.fire("Error", "Failed to delete Member.", "error");
      }
    } catch (error) {
      console.error("Error deleting Member:", error);
      Swal.fire("Error", "Failed to delete Member.", "error");
    } finally {
      handleReset();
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
        item.member_id.toString().toLowerCase().includes(searchTerm) ||
        item.bangla_name.toLowerCase().includes(searchTerm) ||
        item.eng_name.toLowerCase().includes(searchTerm) ||
        item.blood_group.toLowerCase().includes(searchTerm) ||
        item.email.toLowerCase().includes(searchTerm) ||
        item.phone.toLowerCase().includes(searchTerm)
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
    // reset form
    const resetAllFieldsToNull = () => {
      const fields = form.getFieldsValue(); // Get all fields' names
      const resetFields = Object.keys(fields).reduce((acc: any, key: any) => {
        acc[key] = null; // Set each field to null
        return acc;
      }, {});
      form.setFieldsValue(resetFields); // Update form fields
    };
    resetAllFieldsToNull();
    setIsModalVisible(false);
    setDeleteModalOpen(false);
    setSelectedRecord(null);
    setIsLoading(false);
  };

  const columns: ColumnsType<AnyObject> = [
    {
      title: "Image",
      dataIndex: "image",
      key: "image",
      fixed: "left",
      width: 100,
      render: (_, record) => {
        return record?.photo ? (
          <Image
            src={record.photo}
            alt={record?.title || "Member Image"}
            width={80}
            height={80}
          />
        ) : (
          <div>No Image</div>
        );
      },
    },
    {
      title: "Id",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Bar Member ID",
      dataIndex: "member_id",
      key: "member_id",
    },
    {
      title: "Name",
      dataIndex: "eng_name",
      key: "eng_name",
    },
    {
      title: "Phone Number",
      key: "phone",
      render: (_, record) => {
        return record?.phone ? <p>{record.phone}</p> : <p>N/A</p>;
      },
      align: "start",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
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
            icon={<FaPen className="size-5 hover:text-blue-800" />}
            onClick={() => openModal(record)}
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
      <div>
        <h1 className="text-2xl font-bold text-center text-primary">
          Member Management
        </h1>
        <div className="flex justify-between gap-5 items-center mb-5">
          <Button
            type="primary"
            className="bg-primary"
            icon={<PlusOutlined />}
            onClick={() => openModal(null)}
          >
            Add Member
          </Button>
          <Input
            placeholder="Search by Name or ID or Phone"
            onChange={(e) => handleSearch(e)}
            style={{ maxWidth: "250px", width: "30%" }}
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
          className="member-modal "
          title={selectedRecord ? "Edit Member" : "Add Member"}
          visible={isModalVisible}
          onClose={() => handleReset()}
          onConfirm={handleSubmit}
          content={
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
              initialValues={{
                educations: [
                  {
                    degree: "",
                    institution: "",
                    passing_year: "",
                    department: "",
                    grade: "",
                  },
                ],
              }}
            >
              {/* Personal Information */}
              <div>
                <h2 className="text-primary text-center font-semibold text-2xl ">
                  Personal Information
                </h2>
                <div className="grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 gap-x-5">
                  <Form.Item
                    name="member_id"
                    label="Bar Member ID"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please enter Bar Member ID",
                      },
                    ]}
                  >
                    <Input placeholder="Enter Bar Member ID" type="number" />
                  </Form.Item>
                  <Form.Item
                    name="bangla_name"
                    label="Bangla Name"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please enter Bangla Name",
                      },
                    ]}
                  >
                    <Input placeholder="Enter Bangla Name" />
                  </Form.Item>

                  <Form.Item
                    name="eng_name"
                    label="English Name"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please enter English Name",
                      },
                    ]}
                  >
                    <Input placeholder="Enter English Name" />
                  </Form.Item>

                  <Form.Item
                    name="father_bangla_name"
                    label="Father's Bangla Name"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please enter Father's Bangla Name",
                      },
                    ]}
                  >
                    <Input placeholder="Enter Father's Bangla Name" />
                  </Form.Item>

                  <Form.Item
                    name="father_eng_name"
                    label="Father's English Name"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please enter Father's English Name",
                      },
                    ]}
                  >
                    <Input placeholder="Enter Father's English Name" />
                  </Form.Item>

                  <Form.Item name="mother_name" label="Mother's Name">
                    <Input placeholder="Enter Mother's Name" />
                  </Form.Item>

                  <Form.Item
                    name="husband_bangla_name"
                    label="Husband's Bangla Name"
                  >
                    <Input placeholder="Enter Husband's Bangla Name" />
                  </Form.Item>
                  <Form.Item
                    name="husband_eng_name"
                    label="Husband's English Name"
                  >
                    <Input placeholder="Enter Husband's English Name" />
                  </Form.Item>

                  <Form.Item
                    name="gender"
                    label="Gender"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please select Gender",
                      },
                    ]}
                  >
                    <Select
                      placeholder="Select Gender"
                      options={genderOptions}
                    ></Select>
                  </Form.Item>

                  <Form.Item name="nid_number" label="NID Number">
                    <Input placeholder="Enter NID Number" />
                  </Form.Item>

                  <Form.Item
                    name="bod"
                    label="Date of Birth"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please select Date of Birth",
                      },
                    ]}
                  >
                    <DatePicker
                      placeholder="Select Date of Birth"
                      className="w-full"
                    />
                  </Form.Item>

                  <Form.Item
                    name="religion"
                    label="Religion"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please enter Religion",
                      },
                    ]}
                  >
                    <Select
                      placeholder="Select Religion"
                      options={religionOptions}
                    ></Select>
                  </Form.Item>

                  <Form.Item name="blood_group" label="Blood Group">
                    <Select
                      placeholder="Select Religion"
                      options={bloodGroupOptions}
                    ></Select>
                  </Form.Item>

                  <Form.Item name="email" label="Email">
                    <Input placeholder="Enter Email" />
                  </Form.Item>

                  <Form.Item
                    name="phone"
                    label="Phone"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please enter Phone Number",
                      },
                    ]}
                  >
                    <Input placeholder="Enter Phone Number" type="number" />
                  </Form.Item>

                  <Form.Item name="whatsapp" label="WhatsApp">
                    <Input placeholder="Enter WhatsApp Number" type="number" />
                  </Form.Item>
                  <Form.Item name="telephone" label="Telephone">
                    <Input placeholder="Enter Telephone Number" type="number" />
                  </Form.Item>
                  <Form.Item
                    name="present_inenglish"
                    label="Present Address in English"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please enter Present Address in English",
                      },
                    ]}
                  >
                    <Input placeholder="Enter Present Address in English" />
                  </Form.Item>
                  {/* <Form.Item name="bar_enroll_date" label="Bar Enroll Date">
                    <DatePicker
                      placeholder="Select Bar Enroll Date"
                      className="w-full"
                    />
                  </Form.Item> */}
                  <Form.Item
                    name="sanad_number"
                    label="Sanad/Licence Number"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please Sanad/Licence Number",
                      },
                    ]}
                  >
                    <Input placeholder="Enter Sanad/Licence Number" />
                  </Form.Item>
                </div>
              </div>

              {/* Education */}
              <div>
                <h2 className="text-primary text-center font-semibold text-2xl mt-3">
                  Education Information
                </h2>
                <div className="w-full">
                  <Form.List name="educations">
                    {(fields, { add, remove }) => (
                      <>
                        {fields.map(({ key, name, ...restField }, index) => (
                          <div key={key} className="flex gap-4 pb-1">
                            <Form.Item
                              {...restField}
                              name={[name, "degree"]}
                              rules={[
                                {
                                  required: true,
                                  message: "Please enter degree",
                                },
                              ]}
                            >
                              <Input placeholder="Degree" />
                            </Form.Item>
                            <Form.Item
                              {...restField}
                              name={[name, "institution"]}
                              rules={[
                                {
                                  required: true,
                                  message: "Please enter institution",
                                },
                              ]}
                            >
                              <Input placeholder="Institution" />
                            </Form.Item>
                            <Form.Item
                              {...restField}
                              name={[name, "passing_year"]}
                              rules={[
                                {
                                  required: true,
                                  message: "Please enter passing year",
                                },
                                { max: 4, message: "Year should be 4 digits" },
                              ]}
                            >
                              <Input placeholder="Passing Year" type="number" />
                            </Form.Item>
                            <Form.Item
                              {...restField}
                              name={[name, "department"]}
                              rules={[
                                {
                                  required: true,
                                  message: "Please enter department",
                                },
                              ]}
                            >
                              <Input placeholder="Department" />
                            </Form.Item>
                            <Form.Item
                              {...restField}
                              name={[name, "grade"]}
                              rules={[
                                {
                                  required: true,
                                  message: "Please enter grade",
                                },
                              ]}
                            >
                              <Input placeholder="Grade" type="text" />
                            </Form.Item>
                            {index !== 0 && (
                              <Button
                                type="link"
                                danger
                                icon={
                                  <FaTrash className="size-5 hover:text-red-800" />
                                }
                                onClick={() => remove(name)}
                              ></Button>
                            )}
                          </div>
                        ))}
                        <Button onClick={() => add()}>Add Education</Button>
                      </>
                    )}
                  </Form.List>
                </div>
              </div>

              {/* Nominee Info */}
              <div>
                <h2 className="text-primary text-center font-semibold text-2xl ">
                  Nominee Information
                </h2>
                <div className="grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 gap-x-5">
                  <Form.Item name="nominee_name" label="Nominee Name">
                    <Input placeholder="Enter Nominee Name" />
                  </Form.Item>
                  <Form.Item name="nominee_nid" label="Nominee NID">
                    <Input placeholder="Enter Nominee NID" />
                  </Form.Item>
                  <Form.Item name="relation_nominee" label="Relation Nominee">
                    <Input placeholder="Enter Nominee Relation" />
                  </Form.Item>
                </div>
              </div>

              {/* Present Address */}
              <div>
                <h2 className="text-primary text-center font-semibold text-2xl">
                  Present Address
                </h2>
                <div className="grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 gap-x-5">
                  <Form.Item
                    name={"present_division"}
                    label="Division"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please select a division",
                      },
                    ]}
                  >
                    {divisionOptions ? (
                      <Select
                        placeholder="Select Division"
                        options={divisionOptions}
                        onChange={(value) => {
                          setPresentDivision(value);
                        }}
                      />
                    ) : (
                      <Input placeholder="Enter Division" />
                    )}
                    {/* <Input placeholder="Enter Division" /> */}
                  </Form.Item>
                  <Form.Item
                    name={"present_district"}
                    label="District"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please select a district",
                      },
                    ]}
                  >
                    {presentDistrictOptions ? (
                      <Select
                        placeholder="Select District"
                        options={presentDistrictOptions}
                        onChange={(value) => {
                          setPresentDistrict(value);
                        }}
                      />
                    ) : (
                      <Input placeholder="Enter District" />
                    )}
                    {/* <Input placeholder="Enter District" /> */}
                  </Form.Item>
                  <Form.Item
                    name={"present_upazila"}
                    label="Upazila"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please select an upazila",
                      },
                    ]}
                  >
                    {presentUpazilaOptions ? (
                      <Select
                        placeholder="Select Upazila"
                        options={presentUpazilaOptions}
                      />
                    ) : (
                      <Input placeholder="Enter Upazila" />
                    )}
                    {/* <Input placeholder="Enter Upazila" /> */}
                  </Form.Item>
                  <Form.Item name={"present_house_road"} label="House & Road">
                    <Input placeholder="Enter house & road" />
                  </Form.Item>
                  <Form.Item
                    name={"present_village"}
                    label="Village"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please select an upazila",
                      },
                    ]}
                  >
                    <Input placeholder="Enter village" />
                  </Form.Item>
                  <Form.Item name={"present_post_code"} label="Post Code">
                    <Input placeholder="Enter Post code" />
                  </Form.Item>
                </div>
              </div>

              {/* permanent address */}
              <div>
                <h2 className="text-primary text-center font-semibold text-2xl mt-8">
                  Permanent Address
                </h2>
                <div className="grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 gap-x-5">
                  <Form.Item
                    name={"permanent_division"}
                    label="Division"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please select a division",
                      },
                    ]}
                  >
                    {divisionOptions ? (
                      <Select
                        placeholder="Select Division"
                        options={divisionOptions}
                        onChange={(value) => {
                          setPermanentDivision(value);
                        }}
                      />
                    ) : (
                      <Input placeholder="Enter Division" />
                    )}
                    {/* <Input placeholder="Enter Division" /> */}
                  </Form.Item>
                  <Form.Item
                    name={"permanent_district"}
                    label="District"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please select a district",
                      },
                    ]}
                  >
                    {permanentDistrictOptions ? (
                      <Select
                        placeholder="Select District"
                        options={permanentDistrictOptions}
                        onChange={(value) => {
                          setPermanentDistrict(value);
                        }}
                      />
                    ) : (
                      <Input placeholder="Enter District" />
                    )}
                    {/* <Input placeholder="Enter District" /> */}
                  </Form.Item>
                  <Form.Item
                    name={"permanent_upazila"}
                    label="Upazila"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please select an upazila",
                      },
                    ]}
                  >
                    {permanentUpazilaOptions ? (
                      <Select
                        placeholder="Select Upazila"
                        options={permanentUpazilaOptions}
                      />
                    ) : (
                      <Input placeholder="Enter Upazila" />
                    )}
                    {/* <Input placeholder="Enter Upazila" /> */}
                  </Form.Item>
                  <Form.Item name={"permanent_house_road"} label="House & Road">
                    <Input placeholder="Enter house & road" />
                  </Form.Item>
                  <Form.Item
                    name={"permanent_village"}
                    label="Village"
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please select an upazila",
                      },
                    ]}
                  >
                    <Input placeholder="Enter village" />
                  </Form.Item>
                  <Form.Item name={"permanent_post_code"} label="Post Code">
                    <Input placeholder="Enter Post code" />
                  </Form.Item>
                </div>
              </div>

              {/* Captcha Answer */}
              <div>
                <h2 className="text-primary text-center font-semibold text-2xl mt-8">
                  Others Info
                </h2>
                <div className="grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 gap-x-5">
                  <Form.Item name={"status"} label="Member Status">
                    <Select
                      placeholder="Select Status"
                      options={statusOptions}
                    />
                  </Form.Item>
                  <Form.Item name={"member_status"} label="Member Type">
                    <Select
                      placeholder="Select Member Type"
                      options={memberTypeOptions}
                    />
                  </Form.Item>

                  <Form.Item
                    name="images"
                    label="Upload Images"
                    valuePropName="fileList"
                    getValueFromEvent={(e) => e && e.fileList}
                    rules={
                      selectedRecord
                        ? []
                        : [
                            {
                              required: true,
                              message: "Please upload images",
                            },
                          ]
                    }
                  >
                    <Upload
                      listType="picture-card"
                      fileList={fileList}
                      onChange={handleUpload}
                      beforeUpload={() => false}
                    >
                      <div>
                        <PlusOutlined />
                        <div style={{ marginTop: 8 }}>Upload</div>
                      </div>
                    </Upload>
                  </Form.Item>
                  <Form.Item
                    name="captcha_ans"
                    label={`Captcha Answer ${num1} + ${num2} = ?`}
                    rules={[
                      {
                        required: selectedRecord ? false : true,
                        message: "Please enter captcha answer",
                      },
                    ]}
                  >
                    <Input placeholder="Enter Captcha Answer" type="number" />
                  </Form.Item>
                </div>
              </div>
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
          title="Member?"
          loading={isLoading}
        />
      </div>
    </div>
  );
};

export default Member;
