"use client";

import { useState } from "react";

const metricsData = {
  revenue: { value: "$124,592", change: "+12.5%", positive: true },
  users: { value: "8,429", change: "+23.1%", positive: true },
  conversions: { value: "3.24%", change: "-0.8%", positive: false },
  orders: { value: "1,284", change: "+18.2%", positive: true },
};

const chartData = [
  { day: "Mon", value: 65 },
  { day: "Tue", value: 82 },
  { day: "Wed", value: 45 },
  { day: "Thu", value: 93 },
  { day: "Fri", value: 78 },
  { day: "Sat", value: 56 },
  { day: "Sun", value: 88 },
];

const activityData = [
  { id: 1, action: "New order placed", user: "Sarah K.", time: "2 min ago", type: "order" },
  { id: 2, action: "User signed up", user: "Mike R.", time: "5 min ago", type: "signup" },
  { id: 3, action: "Payment received", user: "Emma L.", time: "12 min ago", type: "payment" },
  { id: 4, action: "Refund processed", user: "John D.", time: "18 min ago", type: "refund" },
  { id: 5, action: "Product reviewed", user: "Lisa M.", time: "24 min ago", type: "review" },
];

const tableData = [
  { id: "ORD-001", customer: "Alice Johnson", product: "Pro Plan", amount: "$299", status: "completed" },
  { id: "ORD-002", customer: "Bob Smith", product: "Basic Plan", amount: "$99", status: "pending" },
  { id: "ORD-003", customer: "Carol White", product: "Enterprise", amount: "$999", status: "completed" },
  { id: "ORD-004", customer: "David Brown", product: "Pro Plan", amount: "$299", status: "failed" },
  { id: "ORD-005", customer: "Eve Wilson", product: "Basic Plan", amount: "$99", status: "completed" },
];

export default function Dashboard() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(column);
      setSortDirection("asc");
    }
  };

  const sortedTableData = [...tableData].sort((a, b) => {
    if (!sortColumn) return 0;
    const aVal = a[sortColumn as keyof typeof a];
    const bVal = b[sortColumn as keyof typeof b];
    if (sortDirection === "asc") {
      return aVal > bVal ? 1 : -1;
    }
    return aVal < bVal ? 1 : -1;
  });

  return (
    <div className="min-h-screen p-4 md:p-6">
      {/* Header */}
      <header className="brutal-card mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between p-4 gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-black flex items-center justify-center">
              <span className="font-display text-white text-2xl">B</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl tracking-wide">BRUTL</h1>
          </div>

          <nav className="flex flex-wrap gap-2">
            {["dashboard", "analytics", "orders", "users", "settings"].map((item) => (
              <button
                key={item}
                onClick={() => setActiveNav(item)}
                className={`brutal-btn text-xs md:text-sm ${
                  activeNav === item ? "brutal-btn-blue" : ""
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="brutal-input w-32 md:w-48 text-xs md:text-sm hidden md:block">
              <span className="opacity-50">Search...</span>
            </div>
            <div className="w-10 h-10 bg-coral border-4 border-black flex items-center justify-center">
              <span className="font-display text-white">JD</span>
            </div>
          </div>
        </div>
      </header>

      {/* Ticker Banner */}
      <div className="brutal-card brutal-card-blue mb-6 overflow-hidden">
        <div className="py-2 whitespace-nowrap">
          <div className="ticker inline-block">
            <span className="font-display text-lg md:text-xl tracking-widest px-4">
              SYSTEM STATUS: ALL SERVICES OPERATIONAL • LAST UPDATE: 2 MIN AGO • ACTIVE USERS: 1,284 • SERVER LOAD: 42% •
              SYSTEM STATUS: ALL SERVICES OPERATIONAL • LAST UPDATE: 2 MIN AGO • ACTIVE USERS: 1,284 • SERVER LOAD: 42% •
            </span>
          </div>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
        {/* Revenue Card - Large */}
        <div className="md:col-span-2 brutal-card brutal-card-coral">
          <div className="brutal-header brutal-header-coral">Revenue</div>
          <div className="p-6">
            <div className="data-large text-white">{metricsData.revenue.value}</div>
            <div className="mt-2 flex items-center gap-2">
              <span className={`brutal-badge ${metricsData.revenue.positive ? "brutal-badge-success" : "brutal-badge-error"}`}>
                {metricsData.revenue.change}
              </span>
              <span className="text-white/80 text-sm">vs last month</span>
            </div>
          </div>
        </div>

        {/* Users Card */}
        <div className="md:col-span-2 brutal-card brutal-card-blue">
          <div className="brutal-header brutal-header-blue">Active Users</div>
          <div className="p-6">
            <div className="data-large text-white">{metricsData.users.value}</div>
            <div className="mt-2 flex items-center gap-2">
              <span className={`brutal-badge ${metricsData.users.positive ? "brutal-badge-success" : "brutal-badge-error"}`}>
                {metricsData.users.change}
              </span>
              <span className="text-white/80 text-sm">vs last month</span>
            </div>
          </div>
        </div>

        {/* Quick Stats - Stacked */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="brutal-card brutal-card-yellow flex-1">
            <div className="p-4">
              <div className="text-xs uppercase tracking-wider font-semibold mb-1">Conversions</div>
              <div className="data-medium">{metricsData.conversions.value}</div>
              <span className={`brutal-badge mt-2 ${metricsData.conversions.positive ? "brutal-badge-success" : "brutal-badge-error"}`}>
                {metricsData.conversions.change}
              </span>
            </div>
          </div>
          <div className="brutal-card brutal-card-mint flex-1">
            <div className="p-4">
              <div className="text-xs uppercase tracking-wider font-semibold mb-1">Orders</div>
              <div className="data-medium">{metricsData.orders.value}</div>
              <span className={`brutal-badge mt-2 ${metricsData.orders.positive ? "brutal-badge-success" : "brutal-badge-error"}`}>
                {metricsData.orders.change}
              </span>
            </div>
          </div>
        </div>

        {/* Chart Area */}
        <div className="md:col-span-4 brutal-card">
          <div className="brutal-header">Weekly Performance</div>
          <div className="p-6">
            <div className="flex items-end justify-between h-48 gap-2 md:gap-4">
              {chartData.map((item, index) => (
                <div key={item.day} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full chart-bar border-4 border-black cursor-pointer"
                    style={{
                      height: `${item.value}%`,
                      background: index % 2 === 0 ? "#0066ff" : "#ff6b6b",
                    }}
                    title={`${item.value}%`}
                  />
                  <span className="text-xs font-semibold uppercase">{item.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="md:col-span-2 brutal-card">
          <div className="brutal-header">Recent Activity</div>
          <div className="divide-y-4 divide-black">
            {activityData.map((activity, index) => (
              <div
                key={activity.id}
                className="p-4 flex items-start gap-3 stagger-item"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div
                  className={`w-8 h-8 border-2 border-black flex items-center justify-center text-xs font-bold ${
                    activity.type === "order"
                      ? "bg-electric text-white"
                      : activity.type === "signup"
                      ? "bg-mint"
                      : activity.type === "payment"
                      ? "bg-yellow"
                      : activity.type === "refund"
                      ? "bg-coral text-white"
                      : "bg-cream"
                  }`}
                >
                  {activity.type[0].toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm truncate">{activity.action}</div>
                  <div className="text-xs opacity-70">
                    {activity.user} • {activity.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions - Grid Breaker */}
        <div className="md:col-span-3 lg:col-span-2 grid-breaker">
          <div className="brutal-card brutal-card-cream relative z-10">
            <div className="brutal-header">Quick Actions</div>
            <div className="p-4 grid grid-cols-2 gap-3">
              <button className="brutal-btn brutal-btn-blue text-xs">
                + New Order
              </button>
              <button className="brutal-btn brutal-btn-coral text-xs">
                + Add User
              </button>
              <button className="brutal-btn brutal-btn-yellow text-xs">
                Export Data
              </button>
              <button className="brutal-btn text-xs">
                View Reports
              </button>
            </div>
          </div>
        </div>

        {/* Progress Indicators */}
        <div className="md:col-span-2 brutal-card">
          <div className="brutal-header brutal-header-coral">Goals</div>
          <div className="p-4 space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Monthly Revenue</span>
                <span>75%</span>
              </div>
              <div className="h-6 border-4 border-black bg-white">
                <div className="h-full bg-coral" style={{ width: "75%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>New Users Target</span>
                <span>92%</span>
              </div>
              <div className="h-6 border-4 border-black bg-white">
                <div className="h-full bg-electric" style={{ width: "92%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>Order Fulfillment</span>
                <span>58%</span>
              </div>
              <div className="h-6 border-4 border-black bg-white">
                <div className="h-full bg-yellow" style={{ width: "58%" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Data Table - Full Width */}
        <div className="md:col-span-4 lg:col-span-6 brutal-card">
          <div className="brutal-header flex items-center justify-between">
            <span>Recent Orders</span>
            <button className="brutal-btn brutal-btn-yellow text-xs py-1">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="brutal-table">
              <thead>
                <tr>
                  {["id", "customer", "product", "amount", "status"].map((col) => (
                    <th
                      key={col}
                      onClick={() => handleSort(col)}
                      className="cursor-pointer hover:bg-electric transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        {col}
                        {sortColumn === col && (
                          <span>{sortDirection === "asc" ? "↑" : "↓"}</span>
                        )}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sortedTableData.map((row) => (
                  <tr key={row.id}>
                    <td className="font-semibold">{row.id}</td>
                    <td>{row.customer}</td>
                    <td>{row.product}</td>
                    <td className="font-semibold">{row.amount}</td>
                    <td>
                      <span
                        className={`brutal-badge ${
                          row.status === "completed"
                            ? "brutal-badge-success"
                            : row.status === "pending"
                            ? "brutal-badge-warning"
                            : "brutal-badge-error"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Stats Row */}
        <div className="md:col-span-2 brutal-card p-4 flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-wider font-semibold opacity-70">Uptime</div>
            <div className="font-display text-2xl">99.9%</div>
          </div>
          <div className="w-12 h-12 bg-mint border-4 border-black flex items-center justify-center">
            <span className="text-2xl">✓</span>
          </div>
        </div>

        <div className="md:col-span-2 brutal-card brutal-card-blue p-4 flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-wider font-semibold text-white/70">API Calls</div>
            <div className="font-display text-2xl text-white">2.4M</div>
          </div>
          <div className="w-12 h-12 bg-white border-4 border-black flex items-center justify-center">
            <span className="text-2xl">⚡</span>
          </div>
        </div>

        <div className="md:col-span-2 brutal-card brutal-card-coral p-4 flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-wider font-semibold text-white/70">Avg Response</div>
            <div className="font-display text-2xl text-white">42ms</div>
          </div>
          <div className="w-12 h-12 bg-white border-4 border-black flex items-center justify-center">
            <span className="text-2xl">◎</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-6 brutal-card p-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-display text-xl tracking-wider">BRUTL DASHBOARD v1.0</div>
          <div className="flex gap-3">
            <button className="brutal-btn text-xs">Docs</button>
            <button className="brutal-btn text-xs">Support</button>
            <button className="brutal-btn brutal-btn-blue text-xs">Upgrade</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
