"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Bar, BarChart, Line, LineChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { DollarSign, TrendingUp, CreditCard, Users } from "lucide-react"

// Mock payment data
const recentPayments = [
  {
    id: 1,
    member: "John Smith",
    amount: 99.99,
    status: "Completed",
    date: "2025-10-05",
    type: "Premium Membership",
  },
  {
    id: 2,
    member: "Sarah Johnson",
    amount: 49.99,
    status: "Completed",
    date: "2025-10-04",
    type: "Basic Membership",
  },
  {
    id: 3,
    member: "Michael Brown",
    amount: 99.99,
    status: "Pending",
    date: "2025-10-04",
    type: "Premium Membership",
  },
  {
    id: 4,
    member: "Emily Davis",
    amount: 69.99,
    status: "Failed",
    date: "2025-10-03",
    type: "Standard Membership",
  },
  {
    id: 5,
    member: "David Wilson",
    amount: 99.99,
    status: "Completed",
    date: "2025-10-03",
    type: "Premium Membership",
  },
  {
    id: 6,
    member: "Lisa Anderson",
    amount: 49.99,
    status: "Completed",
    date: "2025-10-02",
    type: "Basic Membership",
  },
  {
    id: 7,
    member: "James Taylor",
    amount: 69.99,
    status: "Completed",
    date: "2025-10-02",
    type: "Standard Membership",
  },
  {
    id: 8,
    member: "Jennifer Martinez",
    amount: 99.99,
    status: "Completed",
    date: "2025-10-01",
    type: "Premium Membership",
  },
]

const monthlyRevenueData = [
  { month: "Jan", revenue: 12500, members: 220 },
  { month: "Feb", revenue: 13200, members: 228 },
  { month: "Mar", revenue: 14800, members: 242 },
  { month: "Apr", revenue: 13900, members: 235 },
  { month: "May", revenue: 15600, members: 251 },
  { month: "Jun", revenue: 16200, members: 258 },
  { month: "Jul", revenue: 15800, members: 255 },
  { month: "Aug", revenue: 16900, members: 265 },
  { month: "Sep", revenue: 17500, members: 272 },
  { month: "Oct", revenue: 18200, members: 283 },
]

const paymentMethodData = [
  { method: "Credit Card", count: 156 },
  { method: "Debit Card", count: 89 },
  { method: "Bank Transfer", count: 38 },
  { method: "Cash", count: 12 },
]

export default function PaymentsPage() {
  const totalRevenue = monthlyRevenueData[monthlyRevenueData.length - 1].revenue
  const previousRevenue = monthlyRevenueData[monthlyRevenueData.length - 2].revenue
  const revenueGrowth = ((totalRevenue - previousRevenue) / previousRevenue) * 100

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-sans font-bold tracking-tight text-balance">Payments & Analytics</h2>
        <p className="text-muted-foreground">Track revenue, payment status, and financial trends.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue Growth</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{revenueGrowth.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">From last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Transactions</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">295</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paying Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">283</div>
            <p className="text-xs text-muted-foreground">Active subscriptions</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Monthly Revenue Trend */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Revenue & Member Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                revenue: {
                  label: "Revenue ($)",
                  color: "hsl(var(--chart-1))",
                },
                members: {
                  label: "Members",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[350px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyRevenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                  <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" />
                  <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="revenue"
                    stroke="var(--color-revenue)"
                    strokeWidth={2}
                    name="Revenue ($)"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="members"
                    stroke="var(--color-members)"
                    strokeWidth={2}
                    name="Members"
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Payment Methods */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Methods</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                count: {
                  label: "Transactions",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={paymentMethodData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                  <YAxis dataKey="method" type="category" stroke="hsl(var(--muted-foreground))" width={100} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" fill="var(--color-count)" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Recent Payments Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Member</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentPayments.slice(0, 6).map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-medium">{payment.member}</TableCell>
                      <TableCell>${payment.amount}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            payment.status === "Completed"
                              ? "default"
                              : payment.status === "Pending"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {payment.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Full Payment History */}
      <Card>
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Member</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentPayments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium">{payment.member}</TableCell>
                    <TableCell className="text-muted-foreground">{payment.type}</TableCell>
                    <TableCell className="font-medium">${payment.amount}</TableCell>
                    <TableCell className="text-muted-foreground">{payment.date}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          payment.status === "Completed"
                            ? "default"
                            : payment.status === "Pending"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {payment.status}
                      </Badge>
                    </TableCell>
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
