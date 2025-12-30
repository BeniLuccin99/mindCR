"use client";
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  CreditCard,
  FileText,
  UserCheck,
  Settings,
  TrendingUp,
  DollarSign,
  Receipt,
  Star,
  AlertTriangle,
  Bell,
  Download,
  Filter,
  Search,
  User
} from "lucide-react";

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState("dashboard");

  const stats = [
    { title: "Today's Sales", value: "RWF 1,250,000", change: "+12%", icon: DollarSign, color: "text-green-400" },
    { title: "Total Revenue", value: "RWF 18,650,000", change: "+18%", icon: TrendingUp, color: "text-blue-400" },
    { title: "Total Invoices Issued", value: "56", change: "+5", icon: Receipt, color: "text-purple-400" },
    { title: "Top Selling Product", value: "Cooking Oil 5L", change: "#1", icon: Star, color: "text-yellow-400" }
  ];

  const lowStockItems = [
    { name: "Cooking Oil 2L", stock: 5, minStock: 20, status: "critical" },
    { name: "Denim Jackets", stock: 8, minStock: 15, status: "low" },
    { name: "Toothpaste", stock: 12, minStock: 25, status: "low" }
  ];

  const recentCustomers = [
    { name: "John Uwimana", invoice: "INV-001", amount: "RWF 45,000", date: "Today" },
    { name: "Marie Mukamana", invoice: "INV-002", amount: "RWF 78,500", date: "Today" },
    { name: "Paul Nkurunziza", invoice: "INV-003", amount: "RWF 32,000", date: "Yesterday" },
    { name: "Grace Uwase", invoice: "INV-004", amount: "RWF 125,000", date: "Yesterday" }
  ];

  const salesData = [
    { date: "Feb 1", sales: 850000 },
    { date: "Feb 2", sales: 920000 },
    { date: "Feb 3", sales: 780000 },
    { date: "Feb 4", sales: 1100000 },
    { date: "Feb 5", sales: 950000 },
    { date: "Feb 6", sales: 1200000 },
    { date: "Feb 7", sales: 1050000 },
    { date: "Feb 8", sales: 1300000 },
    { date: "Feb 9", sales: 980000 },
    { date: "Feb 10", sales: 1150000 },
    { date: "Feb 11", sales: 1250000 },
    { date: "Feb 12", sales: 1400000 },
    { date: "Feb 13", sales: 1180000 },
    { date: "Feb 14", sales: 1250000 }
  ];

  const topProducts = [
    { name: "Cooking Oil 5L", sales: 35, percentage: 35 },
    { name: "Rice 25kg", sales: 28, percentage: 28 },
    { name: "Sugar 2kg", sales: 18, percentage: 18 },
    { name: "Soap Bars", sales: 12, percentage: 12 },
    { name: "Milk Powder", sales: 7, percentage: 7 }
  ];

  const employeeSales = [
    { name: "Alice Mutoni", sales: 2500000 },
    { name: "Bob Hakizimana", sales: 2200000 },
    { name: "Carol Nyiramana", sales: 1800000 },
    { name: "David Nshimiyimana", sales: 1500000 }
  ];

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "products", label: "Products", icon: Package },
    { id: "sales", label: "Sales", icon: ShoppingCart },
    { id: "customers", label: "Customers", icon: Users },
    { id: "payments", label: "Payments", icon: CreditCard },
    { id: "reports", label: "Reports", icon: FileText },
    { id: "users", label: "Users", icon: UserCheck },
    { id: "settings", label: "Settings", icon: Settings }
  ];

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card key={index} className="bg-white shadow-lg border-0 hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    <p className={`text-sm font-medium mt-1 ${stat.color}`}>{stat.change}</p>
                  </div>
                  <div className={`p-3 rounded-full bg-gray-100`}>
                    <IconComponent className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Sales Chart */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader className="pb-4">
            <CardTitle className="text-gray-900 flex items-center justify-between">
              Daily Sales (Feb 1-14)
              <Button size="sm" variant="outline" className="text-gray-600">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-1">
              {salesData.map((day, index) => {
                const height = (day.sales / 1400000) * 100;
                return (
                  <div key={index} className="flex flex-col items-center flex-1">
                    <div 
                      className="bg-gradient-to-t from-yellow-500 to-yellow-400 rounded-t w-full min-h-[20px] hover:from-yellow-600 hover:to-yellow-500 transition-colors cursor-pointer"
                      style={{ height: `${height}%` }}
                      title={`${day.date}: RWF ${day.sales.toLocaleString()}`}
                    ></div>
                    <span className="text-xs text-gray-500 mt-2 transform -rotate-45 origin-left">
                      {day.date.split(' ')[1]}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Top Products Pie Chart */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader className="pb-4">
            <CardTitle className="text-gray-900">Top 5 Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: `hsl(${index * 72}, 70%, 50%)` }}></div>
                    <span className="text-gray-700 font-medium">{product.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 h-2 bg-gray-200 rounded-full">
                      <div 
                        className="h-2 rounded-full" 
                        style={{ 
                          width: `${product.percentage}%`,
                          backgroundColor: `hsl(${index * 72}, 70%, 50%)`
                        }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-8">{product.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sales by Employee & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Employee Sales */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader className="pb-4">
            <CardTitle className="text-gray-900">Sales by Employee</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {employeeSales.map((employee, index) => {
                const maxSales = Math.max(...employeeSales.map(e => e.sales));
                const percentage = (employee.sales / maxSales) * 100;
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium">{employee.name}</span>
                      <span className="text-gray-600">RWF {employee.sales.toLocaleString()}</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full">
                      <div 
                        className="h-2 bg-gradient-to-r from-yellow-500 to-yellow-400 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Low Stock Alert */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader className="pb-4">
            <CardTitle className="text-gray-900 flex items-center">
              <AlertTriangle className="w-5 h-5 text-red-500 mr-2" />
              Low Stock Alert
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {lowStockItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-600">Stock: {item.stock} / Min: {item.minStock}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.status === 'critical' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Customers */}
      <Card className="bg-white shadow-lg border-0">
        <CardHeader className="pb-4">
          <CardTitle className="text-gray-900">Recent Customers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Customer Name</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Invoice Number</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Amount Spent</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentCustomers.map((customer, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-900">{customer.name}</td>
                    <td className="py-3 px-4 text-gray-600">{customer.invoice}</td>
                    <td className="py-3 px-4 font-medium text-gray-900">{customer.amount}</td>
                    <td className="py-3 px-4 text-gray-600">{customer.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderPlaceholder = (title: string, icon: any) => (
    <div className="text-center py-12">
      {React.createElement(icon, { className: "w-16 h-16 text-gray-400 mx-auto mb-4" })}
      <h3 className="text-xl text-gray-700 mb-2">{title}</h3>
      <p className="text-gray-500">This section is under development...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white flex-shrink-0">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-yellow-400">KANGA LTD</h1>
          <p className="text-gray-400 text-sm mt-1">Smart Business Management</p>
        </div>
        
        <nav className="mt-8">
          {sidebarItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center px-6 py-3 text-left transition-colors ${
                  activeSection === item.id
                    ? "bg-yellow-500 text-black font-medium"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <IconComponent className="w-5 h-5 mr-3" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">KANGA Smart Business Management System</h1>
              <p className="text-gray-600 mt-1">Your business is safe with us.</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" className="text-gray-600">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
              </Button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700 font-medium">Admin User</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6">
          {activeSection === "dashboard" && renderDashboard()}
          {activeSection === "products" && renderPlaceholder("Products Management", Package)}
          {activeSection === "sales" && renderPlaceholder("Sales Management", ShoppingCart)}
          {activeSection === "customers" && renderPlaceholder("Customer Management", Users)}
          {activeSection === "payments" && renderPlaceholder("Payment Management", CreditCard)}
          {activeSection === "reports" && renderPlaceholder("Reports & Analytics", FileText)}
          {activeSection === "users" && renderPlaceholder("User Management", UserCheck)}
          {activeSection === "settings" && renderPlaceholder("System Settings", Settings)}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;