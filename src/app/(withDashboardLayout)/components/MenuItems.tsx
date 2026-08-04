import { LucideGalleryThumbnails, Speech } from "lucide-react";
import Link from "next/link";
import { FaUserFriends } from "react-icons/fa";
import { FaDollarSign, FaFilterCircleDollar, FaUser } from "react-icons/fa6";
import { IoMdPaper, IoMdSettings } from "react-icons/io";
import {
  MdAdUnits,
  MdBarChart,
  MdEventAvailable,
  MdOutlineDashboard,
  MdOutlineEventNote,
  MdOutlineGroup,
  MdOutlinePhotoLibrary,
  MdOutlineShoppingCartCheckout,
  MdOutlineVideoLibrary,
  MdProductionQuantityLimits,
} from "react-icons/md";

export const MenuItems = [
  {
    key: "/",
    icon: <MdOutlineDashboard size={20} />,
    label: <Link href="/dashboard">Dashboard</Link>,
  },
  {
    key: "/allusers",
    icon: <FaUser size={20} />,
    label: <Link href="/dashboard/allusers">All Users</Link>,
  },
  {
    key: "/member",
    icon: <FaUserFriends size={20} />,
    label: "Members",
    children: [
      {
        key: "/members",
        icon: <FaUserFriends size={20} />,
        label: <Link href="/dashboard/members">Members</Link>,
      },
      // {
      //   key: "/members/category",
      //   icon: <FaUserFriends size={20} />,
      //   label: <Link href="/dashboard/members/category">Category</Link>,
      // },
      {
        key: "/members/balance",
        icon: <FaDollarSign size={20} />,
        label: <Link href="/dashboard/members/balance">Balance</Link>,
      },
    ],
  },
  {
    key: "/committee",
    icon: <MdOutlineGroup size={20} />,
    label: <Link href="/dashboard/committee">Committee</Link>,
  },
  {
    key: "/notices",
    icon: <MdOutlineEventNote size={20} />,
    label: <Link href="/dashboard/notices">Notices</Link>,
  },
  {
    key: "/events",
    icon: <MdEventAvailable size={20} />,
    label: <Link href="/dashboard/events">Events</Link>,
  },
  {
    key: "/news",
    icon: <MdOutlineEventNote size={20} />,
    label: <Link href="/dashboard/news">News</Link>,
  },
  {
    key: "/gallery",
    icon: <LucideGalleryThumbnails size={20} />,
    label: "Gallery",
    children: [
      {
        key: "/gallery/photo-gallery",
        icon: <MdOutlinePhotoLibrary size={20} />,
        label: (
          <Link href="/dashboard/gallery/photo-gallery">Photo Gallery</Link>
        ),
      },
      {
        key: "/gallery/video-gallery",
        icon: <MdOutlineVideoLibrary size={20} />,
        label: (
          <Link href="/dashboard/gallery/video-gallery">Video Gallery</Link>
        ),
      },
    ],
  },

  {
    key: "/products",
    icon: <MdOutlineShoppingCartCheckout size={20} />,
    label: <Link href="/dashboard/products">Products</Link>,
  },
  {
    key: "/sales",
    icon: <MdBarChart size={20} />,
    label: "Sales",
    children: [
      {
        key: "/sales/products/pos",
        icon: <MdAdUnits size={20} />,
        label: <Link href="/dashboard/sales/products/pos">POS</Link>,
      },
      {
        key: "/sales/sales-report",
        icon: <MdProductionQuantityLimits size={20} />,
        label: <Link href="/dashboard/sales/products">Product</Link>,
      },
      {
        key: "/sales/okalot-name",
        icon: <IoMdPaper size={20} />,
        label: <Link href="/dashboard/sales/okalot-name">Okalot Name</Link>,
      },
      {
        key: "/sales/transactions",
        icon: <FaFilterCircleDollar size={20} />,
        label: <Link href="/dashboard/sales/transactions">Transactions</Link>,
      },
    ],
  },
  {
    key: "/speech",
    icon: <Speech size={20} />,
    label: <Link href="/dashboard/speech">Speech</Link>,
  },
  {
    key: "/settings",
    icon: <IoMdSettings size={20} />,
    label: <Link href="/dashboard/settings">Settings</Link>,
  },
];
