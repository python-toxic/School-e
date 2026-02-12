import { Select, SelectItem } from "../../components/ui/Select";
import { useState } from "react";
import AdminInventoryPage from "./AdminInventoryPage";
import { useUser } from "../../context/UserContext";

export default function Inventory() {

  const { user } = useUser();

  if (!user) return null;

  switch (user.role?.toUpperCase()) {
    case "ADMIN":
      return <AdminInventoryPage />
    default:
      return <div className="p-6">Access Denied</div>;
  }


}
