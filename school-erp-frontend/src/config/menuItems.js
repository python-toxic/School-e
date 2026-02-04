import {
  LayoutDashboard,
  Users,
  DollarSign,
  Calendar,
  BookOpen,
  ClipboardList,
  FileText,
  UserCog,
  Bell,
  Settings,
  Bus,
  Home,
  Library,
  Package,
  ShieldCheck
} from "lucide-react";

import { ROLES } from "../constants/roles";

export const menuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    roles: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.TEACHER,
      ROLES.STUDENT,
      ROLES.PARENT
    ]
  },


  {
    id: "super-admin",
    label: "Super Admin",
    icon: ShieldCheck,
    roles: [ROLES.SUPER_ADMIN],
    children:[
      {
      id: "sa-dashboard",
      label: "Overview",
      roles: [ROLES.SUPER_ADMIN]
    },
    {
      id: "schools",
      label: "Schools",
      roles: [ROLES.SUPER_ADMIN]
    },
    {
      id: "subscriptions",
      label: "Subscriptions",
      roles: [ROLES.SUPER_ADMIN]
    },
    {
      id: "school-admins",
      label: "School Admins",
      roles: [ROLES.SUPER_ADMIN]
    },
    {
      id: "security",
      label: "Security & Access",
      roles: [ROLES.SUPER_ADMIN]
    },
    {
      id: "audit-logs",
      label: "Audit Logs",
      roles: [ROLES.SUPER_ADMIN]
    },
    {
      id: "platform-settings",
      label: "Platform Settings",
      roles: [ROLES.SUPER_ADMIN]
    }

   ]
  },

  {
    id: "students",
    label: "Students",
    icon: Users,
    roles: [
      
      ROLES.ADMIN,
      ROLES.TEACHER
    ]
  },

  {
    id: "fees",
    label: "Fees Collection",
    icon: DollarSign,
    roles: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      
    ]
  },
  {
    id:"fees",
    label:"Fees Payment",
    icon:DollarSign,
    roles:[
      ROLES.PARENT
    ]
  },

  {
    id: "academics",
    label: "Academics",
    icon: BookOpen,
    roles: [
      
      ROLES.ADMIN,
      ROLES.TEACHER,
      ROLES.STUDENT,
      ROLES.PARENT
      
    ]
  },

  {
    id: "attendance",
    label: "Attendance",
    icon: Calendar,
    roles: [
      
      ROLES.ADMIN,
      ROLES.TEACHER,
      ROLES.STUDENT,
      ROLES.PARENT
    ]
  },

  {
    id: "homework",
    label: "Homework",
    icon: FileText,
    roles: [
      
    
      ROLES.TEACHER,
      ROLES.STUDENT,
      ROLES.PARENT
    ]
  },

  {
    id: "examination",
    label: "Examination",
    icon: ClipboardList,
    roles: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.TEACHER
    ]
  },

  {
    id: "library",
    label: "Library",
    icon: Library,
    roles: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.STUDENT,
      
      ROLES.TEACHER
    ]
  },

  {
    id: "transport",
    label: "Transport",
    icon: Bus,
    roles: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.STUDENT,
      ROLES.PARENT
    ]
  },

  {
    id: "hostel",
    label: "Hostel",
    icon: Home,
    roles: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.STUDENT,
      ROLES.PARENT
    ]
  },

  {
    id: "inventory",
    label: "Inventory",
    icon: Package,
    roles: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN
    ]
  },

  {
    id: "hr",
    label: "Human Resources",
    icon: UserCog,
    roles: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN
    ]
  },

  {
    id: "communication",
    label: "Communication",
    icon: Bell,
    roles: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.TEACHER
    ]
  }

  
  
// {
//     id: "settings",
//     label: "Settings",
//     icon: Settings,
//     roles: [
//       ROLES.SUPER_ADMIN,
//       ROLES.ADMIN
//     ]
//   }

];
