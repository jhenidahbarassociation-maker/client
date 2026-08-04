"use client";
import React, { useEffect, useState } from "react";
import { Menu, Spin } from "antd";
import Sider from "antd/es/layout/Sider";
import { MenuItems } from "./MenuItems";
import { useUser } from "@/context/UserContext";
import { SaleMenuItems } from "./SaleMenuItems";

type SidebarProps = {
  collapsed: boolean;
};

export default function SidebarItems({ collapsed }: SidebarProps) {
  const user = useUser();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user === undefined) {
      setLoading(true); // If user data is undefined, stay in loading state
    } else {
      setLoading(false); // When user data is fetched, set loading to false
    }
  }, [user]);

  // If still loading, show the loading spinner
  if (loading) {
    return (
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        style={{
          background: "#ffffff",
          padding: "5px",
          borderRight: "1px solid lightgray",
          boxShadow: "none",
          height: "100vh",
          minHeight: "100vh",
        }}
      >
        <Spin
          size="large"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        />
      </Sider>
    );
  }

  // Once loading is complete, render the menu
  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      style={{
        background: "#ffffff",
        padding: "5px",
        borderRight: "1px solid lightgray",
        boxShadow: "none",
        height: "100vh",
        minHeight: "100vh",
      }}
    >
      <Menu
        mode="inline"
        items={
          user?.role === "SUPER_ADMIN" || user?.role === "ADMIN"
            ? MenuItems
            : SaleMenuItems
        }
        style={{
          borderTop: 0,
          boxShadow: "none",
          border: "none",
          margin: 0,
          padding: 0,
        }}
      />
    </Sider>
  );
}
