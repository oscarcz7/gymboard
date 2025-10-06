"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Building2, DollarSign, Calendar, TrendingUp } from "lucide-react"

const subscriptionStats = [
  { label: "Active Subscriptions", value: "45", icon: TrendingUp },
  { label: "Monthly Revenue", value: "$48,920", icon: DollarSign },
  { label: "Expiring This Month", value: "3", icon: Calendar },
  { label: "Total Gyms", value: "48", icon: Building2 },
]

const subscriptions = [
  {
    id: "1",
    gymName: "FitZone Downtown",
    plan: "Pro",
    status: "Active",
    startDate: "2024-01-15",
    nextBilling: "2025-01-15",
    amount: 299,
  },
  {
    id: "2",
    gymName: "PowerHouse Gym",
    plan: "Enterprise",
    status: "Active",
    startDate: "2023-11-20",
    nextBilling: "2024-11-20",
    amount: 499,
  },
  {
    id: "3",
    gymName: "Yoga Studio Plus",
    plan: "Basic",
    status: "Active",
    startDate: "2024-03-10",
    nextBilling: "2025-03-10",
    amount: 99,
  },
  {
    id: "4",
    gymName: "CrossFit Central",
    plan: "Pro",
    status: "Active",
    startDate: "2024-02-01",
    nextBilling: "2025-02-01",
    amount: 299,
  },
  {
    id: "5",
    gymName: "Elite Fitness",
    plan: "Basic",
    status: "Expiring Soon",
    startDate: "2024-04-15",
    nextBilling: "2024-10-15",
    amount: 99,
  },
]

export default function SubscriptionsPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-500/10 text-green-500"
      case "Expiring Soon":
        return "bg-yellow-500/10 text-yellow-500"
      case "Expired":
        return "bg-red-500/10 text-red-500"
      default:
        return "bg-gray-500/10 text-gray-500"
    }
  }

  const getPlanColor = (plan: string) => {
    switch (plan) {
      case "Basic":
        return "bg-blue-500/10 text-blue-500"
      case "Pro":
        return "bg-purple-500/10 text-purple-500"
      case "Enterprise":
        return "bg-orange-500/10 text-orange-500"
      default:
        return "bg-gray-500/10 text-gray-500"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Subscriptions</h1>
        <p className="text-muted-foreground">Monitor all gym subscriptions and billing</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {subscriptionStats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Subscriptions Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Subscriptions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Gym Name</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>Next Billing</TableHead>
                  <TableHead>Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {subscriptions.map((sub) => (
                  <TableRow key={sub.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        {sub.gymName}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getPlanColor(sub.plan)}>{sub.plan}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(sub.status)}>{sub.status}</Badge>
                    </TableCell>
                    <TableCell>{sub.startDate}</TableCell>
                    <TableCell>{sub.nextBilling}</TableCell>
                    <TableCell className="font-medium">${sub.amount}/mo</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
