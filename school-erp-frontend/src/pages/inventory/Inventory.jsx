import { Select, SelectItem } from "../../components/ui/Select";
import {useState} from "react";
import AdminInventoryPage from "./AdminInventoryPage";
import { useUser } from "../../context/UserContext";

export default function Inventory() {

  const {user}=useUser();

  switch(user.role){
    case "ADMIN":
      return<AdminInventoryPage/>
  }

  
}
