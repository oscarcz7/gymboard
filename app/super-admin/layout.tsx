"use client"

import type React from "react"
import { DashboardLayout, NavItem } from "@/components/dashboard-layout"
import { Building2, LayoutDashboard, CreditCard, Settings, Users } from "lucide-react"

const superAdminNav: NavItem[] = [
  { label: "Dashboard", href: "/super-admin", icon: LayoutDashboard },
  { label: "Gyms", href: "/super-admin/gyms", icon: Building2 },
  { label: "Subscriptions", href: "/super-admin/subscriptions", icon: CreditCard },
  { label: "Settings", href: "/super-admin/settings", icon: Settings },
]

export default function SuperAdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout navItems={superAdminNav} title="Super Admin" showBranchPicker={false}>
      {children}
    </DashboardLayout>
  )
}
