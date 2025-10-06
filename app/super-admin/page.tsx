"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Users, DollarSign, TrendingUp } from "lucide-react"
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Legend } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const platformStats = [
  { label: "Total Gyms", value: "48", change: "+12%", icon: Building2 },
  { label: "Total Members", value: "12,847", change: "+18%", icon: Users },
  { label: "Monthly Revenue", value: "$48,920", change: "+23%", icon: DollarSign },
  { label: "Active Subscriptions", value: "45", change: "+8%", icon: TrendingUp },
]

const monthlyRevenue = [
  { month: "Jan", revenue: 32400 },
  { month: "Feb", revenue: 35800 },
  { month: "Mar", revenue: 38200 },
  { month: "Apr", revenue: 41500 },
  { month: "May", revenue: 44800 },
  { month: "Jun", revenue: 48920 },
]

const gymGrowth = [
  { month: "Jan", gyms: 32, members: 8420 },
  { month: "Feb", gyms: 35, members: 9150 },
  { month: "Mar", gyms: 38, members: 9880 },
  { month: "Apr", gyms: 42, members: 10920 },
  { month: "May", gyms: 45, members: 11650 },
  { month: "Jun", gyms: 48, members: 12847 },
]

export default function SuperAdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Platform Overview</h1>
        <p className="text-muted-foreground">Monitor all gyms and platform performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {platformStats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-500">{stat.change}</span> from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                revenue: {
                  label: "Revenue",
                  color: "hsl(var(--primary))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyRevenue}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="var(--color-revenue)"
                    strokeWidth={2}
                    dot={{ fill: "var(--color-revenue)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Platform Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                gyms: {
                  label: "Gyms",
                  color: "hsl(var(--primary))",
                },
                members: {
                  label: "Members",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={gymGrowth}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Bar dataKey="gyms" fill="var(--color-gyms)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="members" fill="var(--color-members)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Gym Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { gym: "FitZone Downtown", action: "New subscription", time: "2 hours ago", status: "active" },
              { gym: "PowerHouse Gym", action: "Upgraded to Premium", time: "5 hours ago", status: "active" },
              { gym: "Yoga Studio Plus", action: "Added new branch", time: "1 day ago", status: "active" },
              { gym: "CrossFit Central", action: "Payment received", time: "1 day ago", status: "active" },
              { gym: "Elite Fitness", action: "Subscription expiring soon", time: "2 days ago", status: "warning" },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                <div className="space-y-1">
                  <p className="font-medium">{activity.gym}</p>
                  <p className="text-sm text-muted-foreground">{activity.action}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">{activity.time}</p>
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                      activity.status === "active"
                        ? "bg-green-500/10 text-green-500"
                        : "bg-yellow-500/10 text-yellow-500"
                    }`}
                  >
                    {activity.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
