"use client"

import type React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  LayoutDashboard,
  Users,
  Calendar,
  Stethoscope,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  ChevronDown,
  Heart,
} from "lucide-react"

interface SidebarNavProps {
  userRole: "admin" | "doctor" | "receptionist" | "patient"
  userName: string
  userEmail: string
}

export function SidebarNav({ userRole, userName, userEmail }: SidebarNavProps) {
  const pathname = usePathname()

  const getMenuItems = () => {
    switch (userRole) {
      case "admin":
        return [
          { title: "Dashboard", url: "/dashboard/admin", icon: LayoutDashboard },
          { title: "Doctors", url: "/dashboard/admin/doctors", icon: Stethoscope },
          { title: "Appointments", url: "/dashboard/admin/appointments", icon: Calendar },
          { title: "Patients", url: "/dashboard/admin/patients", icon: Users },
          { title: "Analytics", url: "/dashboard/admin/analytics", icon: BarChart3 },
          { title: "Content", url: "/dashboard/admin/content", icon: FileText },
          { title: "Settings", url: "/dashboard/admin/settings", icon: Settings },
        ]
      case "doctor":
        return [
          { title: "Dashboard", url: "/dashboard/doctor", icon: LayoutDashboard },
          { title: "Appointments", url: "/dashboard/doctor/appointments", icon: Calendar },
          { title: "Patients", url: "/dashboard/doctor/patients", icon: Users },
          { title: "Schedule", url: "/dashboard/doctor/schedule", icon: Calendar },
          { title: "Messages", url: "/dashboard/doctor/messages", icon: FileText },
        ]
      case "patient":
        return [
          { title: "Dashboard", url: "/dashboard/patient", icon: LayoutDashboard },
          { title: "Appointments", url: "/dashboard/patient/appointments", icon: Calendar },
          { title: "Medical Records", url: "/dashboard/patient/records", icon: FileText },
          { title: "Doctors", url: "/dashboard/patient/doctors", icon: Stethoscope },
        ]
      default:
        return []
    }
  }

  const menuItems = getMenuItems()

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center space-x-2 px-4 py-2">
          <div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-gray-900">MediCare</span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild isActive={pathname === item.url} className="w-full justify-start">
                <Link href={item.url}>
                  <item.icon className="w-4 h-4" />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton className="w-full justify-start">
                  <Avatar className="w-6 h-6">
                    <AvatarImage src="/placeholder.svg?height=24&width=24" />
                    <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col items-start">
                    <span className="text-sm font-medium">{userName}</span>
                    <span className="text-xs text-gray-500 capitalize">{userRole}</span>
                  </div>
                  <ChevronDown className="ml-auto w-4 h-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" className="w-[--radix-popper-anchor-width]">
                <DropdownMenuItem>
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}

export function DashboardLayout({
  children,
  userRole,
  userName,
  userEmail,
}: {
  children: React.ReactNode
  userRole: "admin" | "doctor" | "receptionist" | "patient"
  userName: string
  userEmail: string
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <SidebarNav userRole={userRole} userName={userName} userEmail={userEmail} />
        <div className="flex-1">
          <header className="border-b bg-white px-6 py-3">
            <SidebarTrigger />
          </header>
          <main className="flex-1">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  )
}
