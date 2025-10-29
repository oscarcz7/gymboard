"use client";

import type React from "react";
import { DashboardLayout } from "@/components/dashboard-layout";

export default function DashboardAreaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayout title="Gym Dashboard">{children}</DashboardLayout>;
}
