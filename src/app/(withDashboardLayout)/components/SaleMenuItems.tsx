import Link from "next/link";
import { IoMdSettings } from "react-icons/io";
import { MdAdUnits } from "react-icons/md";

export const SaleMenuItems = [
  {
    key: "/seller/sales/products/pos",
    icon: <MdAdUnits size={20} />,
    label: <Link href="/dashboard/sales/products/pos">POS</Link>,
  },

  {
    key: "/settings",
    icon: <IoMdSettings size={20} />,
    label: <Link href="/dashboard/settings">Settings</Link>,
  },
];
