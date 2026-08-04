"use client";
import React, { useState } from "react";
import Button from "./Button";

const MemberSearchForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    member_id: "",
    phone: "",
    blood_group: "",
  });

  // Handle form input changes
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Construct query parameters based on form data
    const queryParams = new URLSearchParams();

    Object.entries(formData).forEach(([key, value]) => {
      if (value) {
        queryParams.append(key, value);
      }
    });

    // Redirect to the new URL
    const newUrl = `/member-search/?${queryParams.toString()}`;
    window.location.href = newUrl;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name Input */}
      <div className="flex items-center space-x-2">
        <label htmlFor="name" className="text-[#4E4C4C] font-normal w-24">
          Name
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="Name"
          className="flex-1 border border-gray-300 rounded-md px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Member ID Input */}
      <div className="flex items-center space-x-2">
        <label htmlFor="member_id" className="text-[#4E4C4C] font-normal w-24">
          Member ID
        </label>
        <input
          type="text"
          name="member_id"
          value={formData.member_id}
          onChange={handleInputChange}
          placeholder="Member ID"
          className="flex-1 border border-gray-300 rounded-md px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Phone Input */}
      <div className="flex items-center space-x-2">
        <label htmlFor="phone" className="text-[#4E4C4C] font-normal w-24">
          Phone
        </label>
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleInputChange}
          placeholder="Phone"
          className="flex-1 border border-gray-300 rounded-md px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Blood Group Select */}
      <div className="flex items-center space-x-2">
        <label
          htmlFor="blood_group"
          className="text-[#4E4C4C] font-normal w-24"
        >
          Blood Group
        </label>
        <select
          name="blood_group"
          value={formData.blood_group}
          onChange={handleInputChange}
          className="flex-1 border border-gray-300 text-[#4E4C4C] rounded-md px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        >
          <option value="">Select Blood Group</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
        </select>
      </div>

      {/* Submit Button */}
      <div className="flex justify-center my-3">
        <Button type="submit">Search</Button>
      </div>
    </form>
  );
};

export default MemberSearchForm;
