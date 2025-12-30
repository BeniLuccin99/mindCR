"use client";
import React, { useState,useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PWAInstaller from "@/components/PWAInstaller";
import NotificationManager from "@/components/NotificationManager";
import LiveStream from "../../components/LiveStream";
import Swal from 'sweetalert2';
import * as XLSX from 'xlsx';
import { 
  LayoutDashboard,
  Monitor,
  Camera,
  Users,
  GraduationCap,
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
  User,
  Search,
  ChartBar,
  Wallet,
  Menu,
  X,
  BookOpen,
  School,
  Video,
  BarChart3
} from "lucide-react";

const page = () => {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [historyType, setHistoryType] = useState('');
  const [historyData, setHistoryData] = useState<any[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Expenses state
  const [expensesData, setExpensesData] = useState<any[]>([]);
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [expenseName, setExpenseName] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [expenseDate, setExpenseDate] = useState('');
  const [expenseCategory, setExpenseCategory] = useState('');

  const [dashboardData, setDashboardData] = useState({
    totalStudents: 1250,
    totalTeachers: 85,
    activeClasses: 42,
    attendanceRate: '94.2%',
    lowAttendanceClasses: [
      { name: "Grade 9B - History", attendance: 78, target: 85, status: "low" },
      { name: "Grade 10C - Geography", attendance: 72, target: 85, status: "critical" },
      { name: "Grade 8A - Art", attendance: 80, target: 85, status: "low" }
    ],
    recentActivities: [
      { studentName: "Alice Uwimana", activity: "Math Quiz", score: "95%", date: "2024-02-14" },
      { studentName: "Bob Hakizimana", activity: "Physics Lab", score: "88%", date: "2024-02-14" },
      { studentName: "Carol Nyiramana", activity: "English Essay", score: "92%", date: "2024-02-13" },
      { studentName: "David Mugisha", activity: "Chemistry Test", score: "87%", date: "2024-02-13" },
      { studentName: "Emma Uwase", activity: "Biology Project", score: "94%", date: "2024-02-12" }
    ]
  });

  const stats = [
    { title: "Total Students", value: (dashboardData?.totalStudents || 0).toString(), change: "+12 this month", icon: Users, color: "text-green-400" },
    { title: "Total Teachers", value: (dashboardData?.totalTeachers || 0).toString(), change: "+3 this month", icon: GraduationCap, color: "text-blue-400" },
    { title: "Active Classes", value: (dashboardData?.activeClasses || 0).toString(), change: "+2 this semester", icon: School, color: "text-purple-400" },
    { title: "Attendance Rate", value: dashboardData?.attendanceRate || '0%', change: "+2.1% this week", icon: BarChart3, color: "text-yellow-400" }
  ];





  const attendanceData = [
    { date: "Feb 1", attendance: 92 },
    { date: "Feb 2", attendance: 95 },
    { date: "Feb 3", attendance: 88 },
    { date: "Feb 4", attendance: 97 },
    { date: "Feb 5", attendance: 94 },
    { date: "Feb 6", attendance: 96 },
    { date: "Feb 7", attendance: 93 },
    { date: "Feb 8", attendance: 98 },
    { date: "Feb 9", attendance: 91 },
    { date: "Feb 10", attendance: 95 },
    { date: "Feb 11", attendance: 97 },
    { date: "Feb 12", attendance: 99 },
    { date: "Feb 13", attendance: 94 },
    { date: "Feb 14", attendance: 96 }
  ];

  const topPerformingClasses = [
    { name: "Grade 12A - Mathematics", performance: 95, percentage: 95 },
    { name: "Grade 11B - Physics", performance: 88, percentage: 88 },
    { name: "Grade 10A - Chemistry", performance: 82, percentage: 82 },
    { name: "Grade 9C - Biology", performance: 78, percentage: 78 },
    { name: "Grade 8A - English", performance: 75, percentage: 75 }
  ];

  const teacherPerformance = [
    { name: "Dr. Sarah Johnson", classes: 6, avgScore: 92 },
    { name: "Prof. Michael Brown", classes: 5, avgScore: 89 },
    { name: "Ms. Emily Davis", classes: 4, avgScore: 87 },
    { name: "Mr. David Wilson", classes: 5, avgScore: 85 }
  ];

  const teacherEffectiveness = [
    { name: "Dr. Sarah Johnson", effectiveness: 95 },
    { name: "Prof. Michael Brown", effectiveness: 89 },
    { name: "Ms. Emily Davis", effectiveness: 87 },
    { name: "Mr. David Wilson", effectiveness: 85 },
    { name: "Ms. Jennifer Lee", effectiveness: 82 }
  ];

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "live-monitoring", label: "Live Monitoring", icon: Monitor },
    { id: "camera-setup", label: "Camera Setup", icon: Camera },
    { id: "student-analytics", label: "Student Analytics", icon: Users },
    { id: "teacher-analytics", label: "Teacher Analytics", icon: GraduationCap },
    { id: "class-management", label: "Class Management", icon: School },
    { id: "reports", label: "Reports", icon: FileText },
    { id: "settings", label: "Settings", icon: Settings }
  ];

  const renderDashboard = () => (
    <div className="space-y-4 sm:space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <Card key={index} className="bg-white shadow-lg border-0 hover:shadow-xl transition-shadow">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-600 text-xs sm:text-sm font-medium truncate">{stat.title}</p>
                    <p className="text-lg sm:text-2xl font-bold text-gray-900 mt-1 truncate">{stat.value}</p>
                    <p className={`text-xs sm:text-sm font-medium mt-1 ${stat.color}`}>{stat.change}</p>
                  </div>
                  <div className={`p-2 sm:p-3 rounded-full bg-gray-100 flex-shrink-0`}>
                    <IconComponent className={`w-4 h-4 sm:w-6 sm:h-6 ${stat.color}`} />
                  </div>
                </div>
                <div className="mt-3 sm:mt-4">
                  <p 
                    className="text-xs sm:text-sm font-medium hover:cursor-pointer text-yellow-500 hover:text-yellow-600"
                    onClick={() => handleMoreClick(stat.title)}
                  >
                    More...
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Daily Sales Chart */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader className="pb-4">
            <CardTitle className="text-gray-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <span className="text-sm sm:text-base">Daily Attendance Rate (Feb 1-14)</span>
              <Button size="sm" variant="outline" className="text-gray-600 self-start sm:self-auto">
                <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                <span className="text-xs sm:text-sm">Export</span>
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48 sm:h-64 flex items-end justify-between space-x-0.5 sm:space-x-1 overflow-x-auto">
              {attendanceData.map((day, index) => {
                const height = (day.attendance / 100) * 100;
                return (
                  <div key={index} className="flex flex-col items-center flex-1 min-w-[20px]">
                    <div 
                      className="bg-gradient-to-t from-yellow-500 to-yellow-400 rounded-t w-full min-h-[20px] hover:from-yellow-600 hover:to-yellow-500 transition-colors cursor-pointer"
                      style={{ height: `${height}%` }}
                      title={`${day.date}: ${day.attendance}% attendance`}
                    ></div>
                    <span className="text-[10px] sm:text-xs text-gray-500 mt-1 sm:mt-2 transform -rotate-45 origin-left whitespace-nowrap">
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
            <CardTitle className="text-gray-900">Top 5 Performing Classes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topPerformingClasses.map((classItem, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: `hsl(${index * 72}, 70%, 50%)` }}></div>
                    <span className="text-gray-700 font-medium text-sm">{classItem.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-20 h-2 bg-gray-200 rounded-full">
                      <div 
                        className="h-2 rounded-full" 
                        style={{ 
                          width: `${classItem.percentage}%`,
                          backgroundColor: `hsl(${index * 72}, 70%, 50%)`
                        }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-8">{classItem.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sales by Employee & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Employee Sales */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader className="pb-4">
            <CardTitle className="text-gray-900">Teacher Effectiveness</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {teacherEffectiveness.map((teacher, index) => {
                const maxEffectiveness = Math.max(...teacherEffectiveness.map(t => t.effectiveness));
                const percentage = (teacher.effectiveness / maxEffectiveness) * 100;
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 font-medium">{teacher.name}</span>
                      <span className="text-gray-600">{teacher.effectiveness}% Effectiveness</span>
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
              Low Attendance Alert
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {(dashboardData?.lowAttendanceClasses || []).map((classItem, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                  <div>
                    <p className="font-medium text-gray-900">{classItem.name}</p>
                    <p className="text-sm text-gray-600">Attendance: {classItem.attendance}% / Target: {classItem.target}%</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    classItem.status === 'critical' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {classItem.status}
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
          <CardTitle className="text-gray-900 text-sm sm:text-base">Recent Activities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-medium text-gray-700 text-xs sm:text-sm">Student Name</th>
                  <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-medium text-gray-700 text-xs sm:text-sm">Activity</th>
                  <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-medium text-gray-700 text-xs sm:text-sm">Grade/Score</th>
                  <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-medium text-gray-700 text-xs sm:text-sm">Date</th>
                </tr>
              </thead>
              <tbody>
                {(dashboardData?.recentActivities || []).map((activity, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-gray-900 text-xs sm:text-sm">{activity.studentName}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-gray-600 text-xs sm:text-sm">{activity.activity}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 font-medium text-gray-900 text-xs sm:text-sm">{activity.score}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-gray-600 text-xs sm:text-sm">{activity.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const [stockData, setStockData] = useState<any[]>([]);
  const [filteredStockData, setFilteredStockData] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeStockTab, setActiveStockTab] = useState<'in' | 'out'>('in');

  const [stockTransactions, setStockTransactions] = useState<any[]>([]);

  const [showStockModal, setShowStockModal] = useState(false);
  const [stockModalType, setStockModalType] = useState<'in' | 'out'>('in');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [stockQuantity, setStockQuantity] = useState('');
  const [stockReference, setStockReference] = useState('');

  // Modal states
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [showSaleModal, setShowSaleModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);

  // Customer form states
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  // Sale form states
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [saleAmount, setSaleAmount] = useState('');

  // Payment form states
  const [selectedSaleId, setSelectedSaleId] = useState('');
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('MOBILE_MONEY');
  const [paymentReference, setPaymentReference] = useState('');
  const [salesForPayment, setSalesForPayment] = useState<any[]>([]);
  
  // Product form states
  const [productName, setProductName] = useState('');
  const [productCategory, setProductCategory] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [productMinStock, setProductMinStock] = useState('');
  const [productCurrentStock, setProductCurrentStock] = useState('');
  
  // Initialize expenses with sample data
  useEffect(() => {
    setExpensesData([
      { id: 1, name: 'Office Rent', amount: 150000, category: 'Rent', date: '2024-02-01', createdAt: new Date('2024-02-01') },
      { id: 2, name: 'Electricity Bill', amount: 45000, category: 'Utilities', date: '2024-02-05', createdAt: new Date('2024-02-05') },
      { id: 3, name: 'Internet Service', amount: 25000, category: 'Utilities', date: '2024-02-10', createdAt: new Date('2024-02-10') },
      { id: 4, name: 'Office Supplies', amount: 35000, category: 'Supplies', date: '2024-02-12', createdAt: new Date('2024-02-12') }
    ]);
  }, []);

  // Form handlers
  const handleCreateCustomer = async () => {
    if (!customerName || !customerEmail || !customerPhone) return;
    
    try {
      const response = await fetch('/api/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: customerName,
          email: customerEmail,
          phone: customerPhone
        })
      });
      
      if (response.ok) {
        setShowCustomerModal(false);
        setCustomerName('');
        setCustomerEmail('');
        setCustomerPhone('');
        
        Swal.fire({
          title: 'Success!',
          text: 'Customer added successfully!',
          icon: 'success',
          confirmButtonColor: '#EAB308'
        }).then(() => {
          window.location.reload();
        });
      } else {
        throw new Error('Failed to create customer');
      }
    } catch (error) {
      console.error('Error creating customer:', error);
      Swal.fire({
        title: 'Error!',
        text: 'Failed to add customer. Please try again.',
        icon: 'error',
        confirmButtonColor: '#EF4444'
      });
    }
  };

  const handleCreateSale = async () => {
    if (!selectedCustomerId || !saleAmount) return;
    
    try {
      const response = await fetch('/api/sales', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerId: selectedCustomerId,
          userId: 'admin-user-id',
          amount: parseFloat(saleAmount),
          status: 'PENDING',
          items: []
        })
      });
      
      if (response.ok) {
        const saleData = await response.json();
        setShowSaleModal(false);
        setSelectedCustomerId('');
        setSaleAmount('');
        
        Swal.fire({
          title: 'Success!',
          text: `Invoice ${saleData.invoice} created successfully!`,
          icon: 'success',
          confirmButtonColor: '#EAB308'
        }).then(() => {
          window.location.reload();
        });
      } else {
        throw new Error('Failed to create invoice');
      }
    } catch (error) {
      console.error('Error creating sale:', error);
      Swal.fire({
        title: 'Error!',
        text: 'Failed to create invoice. Please try again.',
        icon: 'error',
        confirmButtonColor: '#EF4444'
      });
    }
  };

  const handleCreatePayment = async () => {
    if (!selectedSaleId || !paymentAmount || !paymentReference) return;
    
    try {
      const response = await fetch('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          saleId: selectedSaleId,
          amount: parseFloat(paymentAmount),
          method: paymentMethod,
          status: 'PENDING',
          reference: paymentReference
        })
      });
      
      if (response.ok) {
        setShowPaymentModal(false);
        setSelectedSaleId('');
        setPaymentAmount('');
        setPaymentReference('');
        
        Swal.fire({
          title: 'Success!',
          text: 'Payment recorded successfully!',
          icon: 'success',
          confirmButtonColor: '#EAB308'
        }).then(() => {
          window.location.reload();
        });
      } else {
        throw new Error('Failed to record payment');
      }
    } catch (error) {
      console.error('Error creating payment:', error);
      Swal.fire({
        title: 'Error!',
        text: 'Failed to record payment. Please try again.',
        icon: 'error',
        confirmButtonColor: '#EF4444'
      });
    }
  };

  const handleMoreClick = async (statTitle: string) => {
    setHistoryType(statTitle);
    
    try {
      let data = [];
      
      switch (statTitle) {
        case "Today's Sales":
          const salesResponse = await fetch('/api/sales');
          const sales = await salesResponse.json();
          data = sales.filter((sale: any) => {
            const today = new Date().toDateString();
            const saleDate = new Date(sale.createdAt).toDateString();
            return saleDate === today;
          });
          break;
          
        case "Total Revenue":
          const revenueResponse = await fetch('/api/payments');
          const payments = await revenueResponse.json();
          data = payments.payments?.filter((payment: any) => payment.status === 'PAID') || [];
          break;
          
        case "Total Invoices Issued":
          const invoicesResponse = await fetch('/api/sales');
          data = await invoicesResponse.json();
          break;
          
        case "Top Selling Product":
          const productsResponse = await fetch('/api/products');
          data = await productsResponse.json();
          data = data.sort((a: any, b: any) => (b.soldQuantity || 0) - (a.soldQuantity || 0));
          break;
      }
      
      setHistoryData(data);
      setShowHistoryModal(true);
    } catch (error) {
      console.error('Error fetching history:', error);
      Swal.fire({
        title: 'Error!',
        text: 'Failed to load history data.',
        icon: 'error',
        confirmButtonColor: '#EF4444'
      });
    }
  };

  const handleStatusChange = async (paymentId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/payments/${paymentId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      
      if (response.ok) {
        Swal.fire({
          title: 'Success!',
          text: 'Payment status updated successfully!',
          icon: 'success',
          confirmButtonColor: '#EAB308'
        }).then(() => {
          window.location.reload();
        });
      } else {
        throw new Error('Failed to update status');
      }
    } catch (error) {
      console.error('Error updating payment status:', error);
      Swal.fire({
        title: 'Error!',
        text: 'Failed to update payment status.',
        icon: 'error',
        confirmButtonColor: '#EF4444'
      });
    }
  };

  // Sales Data
  const [salesData2, setSalesData2] = useState<any[]>([]);

  // Customers Data
  const [customersData, setCustomersData] = useState<any[]>([]);

  // useEffect(()=>{
  //   const fetchCustomersData=async()=>{
  //     try{
  //        const customers=await fetch("http://localhost:3000/api/customers")
  //        const newCustomer=customers.json()
  //     setCustomersData(newCustomer)
  //     }
  //     catch(err){
  //       console.error("Error fetching customers data:",err)
  //     }
     
  //   }
  // })

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        // Fetch customers
        const customersResponse = await fetch("/api/customers")
        const customers = await customersResponse.json()
        setCustomersData(customers)
        
        // Fetch sales
        const salesResponse = await fetch("/api/sales")
        const sales = await salesResponse.json()
        setSalesData2(sales)
        setSalesForPayment(sales.filter((sale: any) => sale.status === 'PENDING'))
        
        // Fetch payments
        const paymentsResponse = await fetch("/api/payments")
        const paymentsResult = await paymentsResponse.json()
        setPaymentsData(paymentsResult.payments || [])
        
        // Fetch products
        const productsResponse = await fetch("/api/products")
        const products = await productsResponse.json()
        setStockData(products)
        setFilteredStockData(products)
        
        // Fetch stock transactions
        const transactionsResponse = await fetch("/api/stock-transactions")
        const transactions = await transactionsResponse.json()
        setStockTransactions(transactions)
        
        // Fetch dashboard data
        const dashboardResponse = await fetch("/api/dashboard")
        const dashboard = await dashboardResponse.json()
        setDashboardData(dashboard)
      } catch (err) {
        console.error("Error fetching data:", err)
      }
    }
    
    fetchAllData()
  }, []) // Empty dependency array - runs once on mount

  // Payments Data
  const [paymentsData, setPaymentsData] = useState<any[]>([]);

  // Users Data
  const [usersData, setUsersData] = useState([
    { id: 1, name: "Admin User", email: "admin@kanga.com", role: "Administrator", status: "active", lastLogin: "2024-02-14" },
    { id: 2, name: "Alice Mutoni", email: "alice@kanga.com", role: "Sales Manager", status: "active", lastLogin: "2024-02-14" },
    { id: 3, name: "Bob Hakizimana", email: "bob@kanga.com", role: "Sales Rep", status: "active", lastLogin: "2024-02-13" },
    { id: 4, name: "Carol Nyiramana", email: "carol@kanga.com", role: "Accountant", status: "inactive", lastLogin: "2024-02-10" }
  ]);

  const handleStockTransaction = async () => {
    if (!selectedProduct || !stockQuantity || !stockReference) return;
    
    // Validate stock out quantity
    if (stockModalType === 'out') {
      const product = stockData.find(p => p.id === selectedProduct);
      if (product && parseInt(stockQuantity) > product.currentStock) {
        Swal.fire({
          title: 'Error!',
          text: `Insufficient stock! Available: ${product.currentStock}, Requested: ${stockQuantity}`,
          icon: 'error',
          confirmButtonColor: '#EF4444'
        });
        return;
      }
    }
    
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'stock_transaction',
          productId: selectedProduct,
          transactionType: stockModalType === 'in' ? 'IN' : 'OUT',
          quantity: parseInt(stockQuantity),
          reference: stockReference
        })
      });
      
      const result = await response.json();
      
      if (response.ok) {
        setShowStockModal(false);
        setSelectedProduct('');
        setStockQuantity('');
        setStockReference('');
        
        // Refresh data immediately
        const productsResponse = await fetch("/api/products");
        const products = await productsResponse.json();
        setStockData(products);
        setFilteredStockData(products);
        
        const transactionsResponse = await fetch("/api/stock-transactions");
        const transactions = await transactionsResponse.json();
        setStockTransactions(transactions);
        
        Swal.fire({
          title: 'Success!',
          text: `Stock ${stockModalType === 'in' ? 'added' : 'removed'} successfully!`,
          icon: 'success',
          confirmButtonColor: '#EAB308'
        });
      } else {
        throw new Error(result.error || 'Failed to update stock');
      }
    } catch (error) {
      console.error('Error updating stock:', error);
      Swal.fire({
        title: 'Error!',
        text: error.message || 'Failed to update stock. Please try again.',
        icon: 'error',
        confirmButtonColor: '#EF4444'
      });
    }
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    if (term === '') {
      setFilteredStockData(stockData);
    } else {
      const filtered = stockData.filter(product => 
        product.name.toLowerCase().includes(term.toLowerCase()) ||
        product.category.toLowerCase().includes(term.toLowerCase())
      );
      setFilteredStockData(filtered);
    }
  };

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(stockData.map(item => ({
      'Product Name': item.name,
      'Category': item.category,
      'Current Stock': item.currentStock,
      'Min Stock': item.minStock,
      'Price (RWF)': item.price,
      'Status': item.currentStock <= item.minStock ? 'Critical' : 
               item.currentStock <= item.minStock * 1.5 ? 'Low' : 'Good'
    })));
    
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Stock Report');
    XLSX.writeFile(workbook, `Stock_Report_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const handleCreateProduct = async () => {
    if (!productName || !productCategory || !productPrice || !productMinStock) return;
    
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'create_product',
          name: productName,
          category: productCategory,
          price: parseFloat(productPrice),
          minStock: parseInt(productMinStock),
          currentStock: parseInt(productCurrentStock) || 0
        })
      });
      
      if (response.ok) {
        setShowProductModal(false);
        setProductName('');
        setProductCategory('');
        setProductPrice('');
        setProductMinStock('');
        setProductCurrentStock('');
        
        Swal.fire({
          title: 'Success!',
          text: 'Product added successfully!',
          icon: 'success',
          confirmButtonColor: '#EAB308'
        }).then(() => {
          window.location.reload();
        });
      } else {
        throw new Error('Failed to create product');
      }
    } catch (error) {
      console.error('Error creating product:', error);
      Swal.fire({
        title: 'Error!',
        text: 'Failed to add product. Please try again.',
        icon: 'error',
        confirmButtonColor: '#EF4444'
      });
    }
  };

  const handleCreateExpense = () => {
    if (!expenseName || !expenseAmount || !expenseDate || !expenseCategory) return;
    
    const newExpense = {
      id: Date.now(),
      name: expenseName,
      amount: parseFloat(expenseAmount),
      category: expenseCategory,
      date: expenseDate,
      createdAt: new Date(expenseDate)
    };
    
    setExpensesData([newExpense, ...expensesData]);
    setShowExpenseModal(false);
    setExpenseName('');
    setExpenseAmount('');
    setExpenseDate('');
    setExpenseCategory('');
    
    Swal.fire({
      title: 'Success!',
      text: 'Expense added successfully!',
      icon: 'success',
      confirmButtonColor: '#EAB308'
    });
  };

  const renderProducts = () => (
    <div className="space-y-4 sm:space-y-6 max-h-screen overflow-y-auto">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Stock Management</h2>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => setShowProductModal(true)} className="bg-yellow-500 hover:bg-yellow-600 text-black text-xs sm:text-sm px-3 py-2">
            <span className="hidden sm:inline">Add Product</span>
            <span className="sm:hidden">Add</span>
          </Button>
          <Button onClick={exportToExcel} className="bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm px-3 py-2">
            <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
            <span className="hidden sm:inline">Export Excel</span>
            <span className="sm:hidden">Export</span>
          </Button>
          <Button 
            onClick={() => { setStockModalType('in'); setShowStockModal(true); }}
            className="bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm px-3 py-2"
          >
            <span className="hidden sm:inline">Stock In</span>
            <span className="sm:hidden">In</span>
          </Button>
          <Button 
            onClick={() => { setStockModalType('out'); setShowStockModal(true); }}
            className="bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm px-3 py-2"
          >
            <span className="hidden sm:inline">Stock Out</span>
            <span className="sm:hidden">Out</span>
          </Button>
        </div>
      </div>
      
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <input
          type="text"
          placeholder="Search products by name or category..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
        />
      </div>

      {/* Current Stock */}
      <Card className="bg-white shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-gray-900 text-sm sm:text-base">Current Stock Levels</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-medium text-gray-700 text-xs sm:text-sm">Product</th>
                  <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-medium text-gray-700 text-xs sm:text-sm">Category</th>
                  <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-medium text-gray-700 text-xs sm:text-sm">Current Stock</th>
                  <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-medium text-gray-700 text-xs sm:text-sm">Min Stock</th>
                  <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-medium text-gray-700 text-xs sm:text-sm">Price (RWF)</th>
                  <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-medium text-gray-700 text-xs sm:text-sm">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredStockData.map((item) => (
                  <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-gray-900 font-medium text-xs sm:text-sm">{item.name}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-gray-600 text-xs sm:text-sm">{item.category}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-gray-900 text-xs sm:text-sm">{item.currentStock}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-gray-600 text-xs sm:text-sm">{item.minStock}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-gray-900 text-xs sm:text-sm">{item.price.toLocaleString()}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        item.currentStock <= item.minStock 
                          ? 'bg-red-100 text-red-800' 
                          : item.currentStock <= item.minStock * 1.5
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {item.currentStock <= item.minStock ? 'Critical' : 
                         item.currentStock <= item.minStock * 1.5 ? 'Low' : 'Good'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Stock Transactions with Tabs */}
      <Card className="bg-white shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-gray-900">Stock Transactions</CardTitle>
          <div className="flex space-x-1 mt-4">
            <Button 
              onClick={() => setActiveStockTab('in')}
              className={`px-4 py-2 text-sm font-medium rounded-md ${
                activeStockTab === 'in' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Stock In
            </Button>
            <Button 
              onClick={() => setActiveStockTab('out')}
              className={`px-4 py-2 text-sm font-medium rounded-md ${
                activeStockTab === 'out' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Stock Out
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Tab Content */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Product</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Quantity</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Reference</th>
                </tr>
              </thead>
              <tbody>
                {stockTransactions
                  .filter(transaction => transaction.type === (activeStockTab === 'in' ? 'IN' : 'OUT'))
                  .map((transaction) => (
                    <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-gray-900">{transaction.product?.name || 'Unknown Product'}</td>
                      <td className="py-3 px-4 text-gray-900 font-medium">{transaction.quantity}</td>
                      <td className="py-3 px-4 text-gray-600">{new Date(transaction.createdAt).toLocaleDateString()}</td>
                      <td className="py-3 px-4 text-gray-600">{transaction.reference}</td>
                    </tr>
                  ))
                }
              </tbody>
            </table>
            
            {/* Total */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-lg font-medium text-gray-900">
                  Total {activeStockTab === 'in' ? 'Stock In' : 'Stock Out'}:
                </span>
                <span className={`text-xl font-bold ${
                  activeStockTab === 'in' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stockTransactions
                    .filter(transaction => transaction.type === (activeStockTab === 'in' ? 'IN' : 'OUT'))
                    .reduce((sum, transaction) => sum + transaction.quantity, 0)
                  } units
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stock Modal */}
      {showStockModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              {stockModalType === 'in' ? 'Stock In' : 'Stock Out'}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product</label>
                <select 
                  value={selectedProduct} 
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value="">Select Product</option>
                  {stockData.map(product => (
                    <option key={product.id} value={product.id}>{product.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                <input 
                  type="number" 
                  value={stockQuantity}
                  onChange={(e) => setStockQuantity(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="Enter quantity"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reference</label>
                <input 
                  type="text" 
                  value={stockReference}
                  onChange={(e) => setStockReference(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder={stockModalType === 'in' ? 'PO-XXX' : 'SO-XXX'}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button 
                variant="outline" 
                onClick={() => setShowStockModal(false)}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleStockTransaction}
                className={stockModalType === 'in' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}
              >
                {stockModalType === 'in' ? 'Add Stock' : 'Remove Stock'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderSales = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Sales Management</h2>
        <Button onClick={() => setShowSaleModal(true)} className="bg-yellow-500 hover:bg-yellow-600 text-black text-sm px-4 py-2 self-start sm:self-auto">Create Invoice</Button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Today's Sales</p>
              <p className="text-2xl font-bold text-green-600">RWF 280,500</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Pending Invoices</p>
              <p className="text-2xl font-bold text-yellow-600">3</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Overdue</p>
              <p className="text-2xl font-bold text-red-600">1</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">This Month</p>
              <p className="text-2xl font-bold text-blue-600">RWF 8.5M</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white shadow-lg">
        <CardHeader>
          <CardTitle>Recent Sales</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Invoice</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Customer</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Amount</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Status</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Date</th>
                </tr>
              </thead>
              <tbody>
                {salesData2.map(sale => (
                  <tr key={sale.id} className="border-b hover:bg-gray-50">
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{sale.invoice}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{sale.customer?.name || 'Unknown'}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">RWF {Number(sale.amount).toLocaleString()}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4">
                      <span className={`px-2 py-1 rounded text-xs ${
                        sale.status === 'PAID' ? 'bg-green-100 text-green-800' :
                        sale.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {sale.status}
                      </span>
                    </td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{new Date(sale.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderCustomers = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Customer Management</h2>
        <Button onClick={() => setShowCustomerModal(true)} className="bg-yellow-500 hover:bg-yellow-600 text-black text-sm px-4 py-2 self-start sm:self-auto">Add Customer</Button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Total Customers</p>
              <p className="text-2xl font-bold text-blue-600">{customersData.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Active Customers</p>
              <p className="text-2xl font-bold text-green-600">{customersData.filter(c => c.status.toLowerCase() === 'active').length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Total Revenue</p>
              <p className="text-2xl font-bold text-yellow-600">RWF {customersData.reduce((sum, c) => sum + Number(c.totalSpent || 0), 0).toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white shadow-lg">
        <CardHeader>
          <CardTitle>Customer List</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Name</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Email</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Phone</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Total Spent</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Orders</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Status</th>
                </tr>
              </thead>
              <tbody>
                {customersData.map(customer => (
                  <tr key={customer.id} className="border-b hover:bg-gray-50">
                    <td className="py-2 sm:py-3 px-2 sm:px-4 font-medium text-xs sm:text-sm">{customer.name}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{customer.email}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{customer.phone}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">RWF {Number(customer.totalSpent || 0).toLocaleString()}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{customer.orders || 0}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4">
                      <span className={`px-2 py-1 rounded text-xs ${
                        customer.status.toLowerCase() === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {customer.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderPayments = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Payment Management</h2>
        <Button onClick={() => setShowPaymentModal(true)} className="bg-yellow-500 hover:bg-yellow-600 text-black text-sm px-4 py-2 self-start sm:self-auto">Record Payment</Button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Total Received</p>
              <p className="text-2xl font-bold text-green-600">RWF 77,000</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">RWF 78,500</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Failed</p>
              <p className="text-2xl font-bold text-red-600">RWF 125,000</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">This Month</p>
              <p className="text-2xl font-bold text-blue-600">RWF 2.8M</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white shadow-lg">
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Invoice</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Customer</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Amount</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Method</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Status</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Date</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paymentsData.map(payment => (
                  <tr key={payment.id} className="border-b hover:bg-gray-50">
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{payment.sale?.invoice || 'N/A'}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{payment.sale?.customer?.name || 'Unknown'}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">RWF {Number(payment.amount).toLocaleString()}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{payment.method.replace('_', ' ')}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4">
                      <span className={`px-2 py-1 rounded text-xs ${
                        payment.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                        payment.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {payment.status === 'COMPLETED' ? 'PAID' : payment.status === 'FAILED' ? 'FAILED' : 'PENDING'}
                      </span>
                    </td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{new Date(payment.createdAt).toLocaleDateString()}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4">
                      <select 
                        value={payment.status}
                        onChange={(e) => handleStatusChange(payment.id, e.target.value)}
                        className="text-xs border rounded px-1 sm:px-2 py-1 w-full max-w-[100px]"
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="COMPLETED">PAID</option>
                        <option value="FAILED">FAILED</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderReports = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Reports & Analytics</h2>
        <Button className="bg-yellow-500 hover:bg-yellow-600 text-black text-sm px-4 py-2 self-start sm:self-auto">Generate Report</Button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Monthly Revenue</p>
              <p className="text-2xl font-bold text-green-600">RWF 18.6M</p>
              <p className="text-xs text-green-600">+18% from last month</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Total Orders</p>
              <p className="text-2xl font-bold text-blue-600">156</p>
              <p className="text-xs text-blue-600">+12% from last month</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Profit Margin</p>
              <p className="text-2xl font-bold text-yellow-600">24.5%</p>
              <p className="text-xs text-yellow-600">+2.1% from last month</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Customer Growth</p>
              <p className="text-2xl font-bold text-purple-600">8.2%</p>
              <p className="text-xs text-purple-600">+1.5% from last month</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white shadow-lg">
          <CardHeader>
            <CardTitle>Top Performing Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topProducts.map((product, index) => (
                <div key={index} className="flex justify-between items-center">
                  <span className="font-medium">{product.name}</span>
                  <span className="text-green-600">RWF {(product.sales * 8500).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-white shadow-lg">
          <CardHeader>
            <CardTitle>Payment Methods</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span>Mobile Money</span>
                <span className="font-medium">45%</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Bank Transfer</span>
                <span className="font-medium">30%</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Cash</span>
                <span className="font-medium">25%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">User Management</h2>
        <Button className="bg-yellow-500 hover:bg-yellow-600 text-black text-sm px-4 py-2 self-start sm:self-auto">Add User</Button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Total Users</p>
              <p className="text-2xl font-bold text-blue-600">{usersData.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Active Users</p>
              <p className="text-2xl font-bold text-green-600">{usersData.filter(u => u.status === 'active').length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Administrators</p>
              <p className="text-2xl font-bold text-yellow-600">{usersData.filter(u => u.role === 'Administrator').length}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white shadow-lg">
        <CardHeader>
          <CardTitle>System Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Name</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Email</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Role</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Status</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Last Login</th>
                </tr>
              </thead>
              <tbody>
                {usersData.map(user => (
                  <tr key={user.id} className="border-b hover:bg-gray-50">
                    <td className="py-2 sm:py-3 px-2 sm:px-4 font-medium text-xs sm:text-sm">{user.name}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{user.email}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{user.role}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4">
                      <span className={`px-2 py-1 rounded text-xs ${
                        user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{user.lastLogin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderExpenses = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Expense Management</h2>
        <Button onClick={() => setShowExpenseModal(true)} className="bg-yellow-500 hover:bg-yellow-600 text-black text-sm px-4 py-2 self-start sm:self-auto">Add Expense</Button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Total Expenses</p>
              <p className="text-2xl font-bold text-red-600">RWF {expensesData.reduce((sum, exp) => sum + exp.amount, 0).toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">This Month</p>
              <p className="text-2xl font-bold text-orange-600">RWF {expensesData.filter(exp => new Date(exp.date).getMonth() === new Date().getMonth()).reduce((sum, exp) => sum + exp.amount, 0).toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Categories</p>
              <p className="text-2xl font-bold text-blue-600">{[...new Set(expensesData.map(exp => exp.category))].length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Average/Month</p>
              <p className="text-2xl font-bold text-purple-600">RWF {Math.round(expensesData.reduce((sum, exp) => sum + exp.amount, 0) / 12).toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white shadow-lg">
        <CardHeader>
          <CardTitle>Expense History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Expense Name</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Category</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Amount</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Date</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Added On</th>
                </tr>
              </thead>
              <tbody>
                {expensesData.map(expense => (
                  <tr key={expense.id} className="border-b hover:bg-gray-50">
                    <td className="py-2 sm:py-3 px-2 sm:px-4 font-medium text-xs sm:text-sm">{expense.name}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4">
                      <span className="px-2 py-1 rounded text-xs bg-gray-100 text-gray-800">
                        {expense.category}
                      </span>
                    </td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-red-600 font-medium text-xs sm:text-sm">RWF {expense.amount.toLocaleString()}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{new Date(expense.date).toLocaleDateString()}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-gray-500 text-xs sm:text-sm">{expense.createdAt.toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderLiveMonitoring = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Live Classroom Monitoring</h2>
        <div className="flex gap-2">
          <Button className="bg-green-600 hover:bg-green-700 text-white text-sm px-4 py-2">All Cameras</Button>
          <Button variant="outline" className="text-gray-600 text-sm px-4 py-2">Grid View</Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {[
          { room: "Grade 12A - Math", teacher: "Dr. Sarah Johnson", students: 28, status: "live", streamUrl: "http://197.243.27.202:8888/live/index.m3u8" },
          { room: "Grade 11B - Physics", teacher: "Prof. Michael Brown", students: 24, status: "live", streamUrl: "http://197.243.27.202:8888/live/index.m3u8" },
          { room: "Grade 10A - Chemistry", teacher: "Ms. Emily Davis", students: 32, status: "live", streamUrl: "http://197.243.27.202:8888/live/index.m3u8" },
          { room: "Grade 9C - Biology", teacher: "Mr. David Wilson", students: 26, status: "offline", streamUrl: "" }
        ].map((camera, index) => (
          <Card key={index} className="bg-white shadow-lg border-0">
            <CardContent className="p-4">
              <div className="aspect-video bg-gray-900 rounded-lg mb-3 relative overflow-hidden">
                {camera.status === 'live' && camera.streamUrl ? (
                  <LiveStream 
                    streamUrl={camera.streamUrl}
                    className="w-full h-full"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-600 flex items-center justify-center">
                    <span className="text-gray-300 text-sm">Camera Offline</span>
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-gray-900 text-sm">{camera.room}</h3>
                <p className="text-gray-600 text-xs">{camera.teacher}</p>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-xs">{camera.students} students</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    camera.status === 'live' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {camera.status}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderCameraSetup = () => (
    <div className="space-y-4 sm:space-y-6">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Camera Configuration</h2>
      <Card className="bg-white shadow-lg border-0">
        <CardHeader>
          <CardTitle>Camera List</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Camera Name</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Location</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "Classroom 12A", location: "Building A, Floor 2", status: "online" },
                  { name: "Classroom 11B", location: "Building A, Floor 2", status: "online" },
                  { name: "Classroom 10A", location: "Building B, Floor 1", status: "offline" }
                ].map((camera, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="py-2 sm:py-3 px-2 sm:px-4 font-medium text-xs sm:text-sm">{camera.name}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{camera.location}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4">
                      <span className={`px-2 py-1 rounded text-xs ${
                        camera.status === 'online' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {camera.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderStudentAnalytics = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Student Analytics</h2>
        <Button className="bg-yellow-500 hover:bg-yellow-600 text-black text-sm px-4 py-2 self-start sm:self-auto">Add New Student</Button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Average Attendance</p>
              <p className="text-2xl font-bold text-green-600">94.2%</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Average Grade</p>
              <p className="text-2xl font-bold text-blue-600">87.5%</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">At Risk Students</p>
              <p className="text-2xl font-bold text-red-600">23</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Honor Roll</p>
              <p className="text-2xl font-bold text-yellow-600">156</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white shadow-lg">
        <CardHeader>
          <CardTitle>Student Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Student Name</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Grade</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Average Score</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Attendance</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Status</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Last Activity</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "Alice Uwimana", grade: "Grade 12A", avgScore: 95, attendance: 98, status: "excellent", lastActivity: "Math Quiz - 95%" },
                  { name: "Bob Hakizimana", grade: "Grade 11B", avgScore: 88, attendance: 94, status: "good", lastActivity: "Physics Lab - 88%" },
                  { name: "Carol Nyiramana", grade: "Grade 10A", avgScore: 92, attendance: 96, status: "excellent", lastActivity: "English Essay - 92%" },
                  { name: "David Mugisha", grade: "Grade 9C", avgScore: 75, attendance: 85, status: "average", lastActivity: "Chemistry Test - 75%" },
                  { name: "Emma Uwase", grade: "Grade 12A", avgScore: 89, attendance: 92, status: "good", lastActivity: "Biology Project - 89%" },
                  { name: "Frank Nzeyimana", grade: "Grade 11B", avgScore: 65, attendance: 78, status: "at-risk", lastActivity: "History Test - 65%" }
                ].map((student, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="py-2 sm:py-3 px-2 sm:px-4 font-medium text-xs sm:text-sm">{student.name}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{student.grade}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{student.avgScore}%</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{student.attendance}%</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4">
                      <span className={`px-2 py-1 rounded text-xs ${
                        student.status === 'excellent' ? 'bg-green-100 text-green-800' :
                        student.status === 'good' ? 'bg-blue-100 text-blue-800' :
                        student.status === 'average' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{student.lastActivity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderTeacherAnalytics = () => (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Teacher Analytics</h2>
        <Button className="bg-yellow-500 hover:bg-yellow-600 text-black text-sm px-4 py-2 self-start sm:self-auto">Add New Teacher</Button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Average Teaching Hours</p>
              <p className="text-2xl font-bold text-blue-600">32.5</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Class Coverage</p>
              <p className="text-2xl font-bold text-green-600">98.7%</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Student Satisfaction</p>
              <p className="text-2xl font-bold text-yellow-600">4.6/5</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Professional Development</p>
              <p className="text-2xl font-bold text-purple-600">85%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white shadow-lg">
        <CardHeader>
          <CardTitle>Teacher Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Teacher Name</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Subject</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Classes</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Avg Student Score</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Teaching Hours</th>
                  <th className="text-left py-2 px-2 sm:px-4 text-xs sm:text-sm">Performance</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "Dr. Sarah Johnson", subject: "Mathematics", classes: 6, avgScore: 92, hours: 35, performance: "excellent" },
                  { name: "Prof. Michael Brown", subject: "Physics", classes: 5, avgScore: 89, hours: 32, performance: "excellent" },
                  { name: "Ms. Emily Davis", subject: "Chemistry", classes: 4, avgScore: 87, hours: 28, performance: "good" },
                  { name: "Mr. David Wilson", subject: "Biology", classes: 5, avgScore: 85, hours: 30, performance: "good" },
                  { name: "Ms. Jennifer Lee", subject: "English", classes: 7, avgScore: 88, hours: 38, performance: "excellent" },
                  { name: "Mr. Robert Kim", subject: "History", classes: 3, avgScore: 78, hours: 25, performance: "average" }
                ].map((teacher, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="py-2 sm:py-3 px-2 sm:px-4 font-medium text-xs sm:text-sm">{teacher.name}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{teacher.subject}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{teacher.classes}</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{teacher.avgScore}%</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-xs sm:text-sm">{teacher.hours}h/week</td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4">
                      <span className={`px-2 py-1 rounded text-xs ${
                        teacher.performance === 'excellent' ? 'bg-green-100 text-green-800' :
                        teacher.performance === 'good' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {teacher.performance}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderClassManagement = () => (
    <div className="space-y-4 sm:space-y-6">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Class Management</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Total Classes</p>
              <p className="text-2xl font-bold text-blue-600">42</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Active Sessions</p>
              <p className="text-2xl font-bold text-green-600">38</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white shadow-lg">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-gray-600 text-sm">Average Class Size</p>
              <p className="text-2xl font-bold text-yellow-600">28</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-4 sm:space-y-6">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900">System Settings</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <Card className="bg-white shadow-lg">
          <CardHeader>
            <CardTitle>School Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">School Name</label>
              <input type="text" defaultValue="EduMonitor Academy" className="w-full border border-gray-300 rounded-md px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" defaultValue="admin@edumonitor.edu" className="w-full border border-gray-300 rounded-md px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input type="tel" defaultValue="+1-555-0123" className="w-full border border-gray-300 rounded-md px-3 py-2" />
            </div>
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-black">Save Changes</Button>
          </CardContent>
        </Card>
        
        <Card className="bg-white shadow-lg">
          <CardHeader>
            <CardTitle>System Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Academic Year</label>
              <select className="w-full border border-gray-300 rounded-md px-3 py-2">
                <option>2024-2025</option>
                <option>2025-2026</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Attendance Threshold (%)</label>
              <input type="number" defaultValue="85" className="w-full border border-gray-300 rounded-md px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Grade Scale</label>
              <select className="w-full border border-gray-300 rounded-md px-3 py-2">
                <option>A-F Scale</option>
                <option>Percentage</option>
              </select>
            </div>
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-black">Update Settings</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 flex-shrink-0`}>
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-yellow-400">EduMonitor</h1>
              <p className="text-gray-400 text-xs sm:text-sm mt-1">Academic Management System</p>
            </div>
            <button 
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <nav className="mt-4 sm:mt-8">
          {sidebarItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setSidebarOpen(false); // Close sidebar on mobile after selection
                }}
                className={`w-full flex items-center px-4 sm:px-6 py-3 text-left transition-colors text-sm sm:text-base ${
                  activeSection === item.id
                    ? "bg-yellow-500 text-black font-medium"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 flex-shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 min-w-0 flex-1">
              <button 
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0 flex-1">
                <h1 className="text-lg sm:text-2xl font-bold text-gray-900 truncate">EduMonitor Academic Management System</h1>
                <p className="text-gray-600 mt-1 text-xs sm:text-sm hidden sm:block">Comprehensive academic system for school administrators.</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
              <div className="hidden sm:block">
                <NotificationManager />
              </div>
              <div className="sm:hidden">
                <Button variant="outline" size="sm" className="text-gray-600 p-2">
                  <Bell className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                  <User className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                </div>
                <span className="text-gray-700 font-medium text-sm sm:text-base hidden sm:block">Admin User</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 sm:p-6 overflow-x-hidden">
          {activeSection === "dashboard" && renderDashboard()}
          {activeSection === "live-monitoring" && renderLiveMonitoring()}
          {activeSection === "camera-setup" && renderCameraSetup()}
          {activeSection === "student-analytics" && renderStudentAnalytics()}
          {activeSection === "teacher-analytics" && renderTeacherAnalytics()}
          {activeSection === "class-management" && renderClassManagement()}
          {activeSection === "products" && renderProducts()}
          {activeSection === "sales" && renderSales()}
          {activeSection === "customers" && renderCustomers()}
          {activeSection === "payments" && renderPayments()}
          {activeSection === "expenses" && renderExpenses()}
          {activeSection === "reports" && renderReports()}
          {activeSection === "users" && renderUsers()}
          {activeSection === "settings" && renderSettings()}
        </main>
      </div>

      {/* Customer Modal */}
      {showCustomerModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-4 sm:p-6 w-full max-w-md">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4">Add New Customer</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input 
                  type="text" 
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="Enter customer name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input 
                  type="email" 
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="Enter email address"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input 
                  type="tel" 
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="+250788123456"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setShowCustomerModal(false)}>Cancel</Button>
              <Button onClick={handleCreateCustomer} className="bg-yellow-500 hover:bg-yellow-600 text-black">Add Customer</Button>
            </div>
          </div>
        </div>
      )}

      {/* Sale Modal */}
      {showSaleModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-4 sm:p-6 w-full max-w-md">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4">Create Invoice</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Customer</label>
                <select 
                  value={selectedCustomerId} 
                  onChange={(e) => setSelectedCustomerId(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value="">Select Customer</option>
                  {customersData.map(customer => (
                    <option key={customer.id} value={customer.id}>{customer.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount (RWF)</label>
                <input 
                  type="number" 
                  value={saleAmount}
                  onChange={(e) => setSaleAmount(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="45000"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setShowSaleModal(false)}>Cancel</Button>
              <Button onClick={handleCreateSale} className="bg-yellow-500 hover:bg-yellow-600 text-black">Create Invoice</Button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-4 sm:p-6 w-full max-w-md">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4">Record Payment</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sale/Invoice</label>
                <select 
                  value={selectedSaleId} 
                  onChange={(e) => setSelectedSaleId(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value="">Select Invoice</option>
                  {salesForPayment.map(sale => (
                    <option key={sale.id} value={sale.id}>{sale.invoice} - {sale.customer?.name || 'Unknown Customer'}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount (RWF)</label>
                <input 
                  type="number" 
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="45000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
                <select 
                  value={paymentMethod} 
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value="MOBILE_MONEY">Mobile Money</option>
                  <option value="BANK_TRANSFER">Bank Transfer</option>
                  <option value="CASH">Cash</option>
                  <option value="CARD">Card</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reference</label>
                <input 
                  type="text" 
                  value={paymentReference}
                  onChange={(e) => setPaymentReference(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="MM001 or TXN123"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setShowPaymentModal(false)}>Cancel</Button>
              <Button onClick={handleCreatePayment} className="bg-yellow-500 hover:bg-yellow-600 text-black">Record Payment</Button>
            </div>
          </div>
        </div>
      )}

      {/* Product Modal */}
      {showProductModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-4 sm:p-6 w-full max-w-md">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4">Add New Product</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                <input 
                  type="text" 
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="Enter product name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <input 
                  type="text" 
                  value={productCategory}
                  onChange={(e) => setProductCategory(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="Food, Clothing, Health, etc."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price (RWF)</label>
                <input 
                  type="number" 
                  value={productPrice}
                  onChange={(e) => setProductPrice(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="8500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Stock</label>
                <input 
                  type="number" 
                  value={productMinStock}
                  onChange={(e) => setProductMinStock(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Initial Stock (Optional)</label>
                <input 
                  type="number" 
                  value={productCurrentStock}
                  onChange={(e) => setProductCurrentStock(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="0"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setShowProductModal(false)}>Cancel</Button>
              <Button onClick={handleCreateProduct} className="bg-yellow-500 hover:bg-yellow-600 text-black">Add Product</Button>
            </div>
          </div>
        </div>
      )}

      {/* Expense Modal */}
      {showExpenseModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-4 sm:p-6 w-full max-w-md">
            <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4">Add New Expense</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Expense Name</label>
                <input 
                  type="text" 
                  value={expenseName}
                  onChange={(e) => setExpenseName(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="Office rent, utilities, etc."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select 
                  value={expenseCategory}
                  onChange={(e) => setExpenseCategory(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value="">Select Category</option>
                  <option value="Rent">Rent</option>
                  <option value="Utilities">Utilities</option>
                  <option value="Supplies">Supplies</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Transport">Transport</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount (RWF)</label>
                <input 
                  type="number" 
                  value={expenseAmount}
                  onChange={(e) => setExpenseAmount(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="25000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input 
                  type="date" 
                  value={expenseDate}
                  onChange={(e) => setExpenseDate(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <Button variant="outline" onClick={() => setShowExpenseModal(false)}>Cancel</Button>
              <Button onClick={handleCreateExpense} className="bg-yellow-500 hover:bg-yellow-600 text-black">Add Expense</Button>
            </div>
          </div>
        </div>
      )}

      {/* History Modal */}
      {showHistoryModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-4 sm:p-6 w-full max-w-6xl max-h-[90vh] overflow-y-auto">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-4 mb-4">
              <h3 className="text-base sm:text-lg font-bold text-gray-900">{historyType} - Detailed History</h3>
              <Button variant="outline" onClick={() => setShowHistoryModal(false)} className="self-start sm:self-auto">Close</Button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b border-gray-200">
                    {historyType === "Today's Sales" && (
                      <>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-medium text-gray-700 text-xs sm:text-sm">Invoice</th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-medium text-gray-700 text-xs sm:text-sm">Customer</th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-medium text-gray-700 text-xs sm:text-sm">Amount</th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-medium text-gray-700 text-xs sm:text-sm">Status</th>
                        <th className="text-left py-2 sm:py-3 px-2 sm:px-4 font-medium text-gray-700 text-xs sm:text-sm">Time</th>
                      </>
                    )}
                    {historyType === "Total Revenue" && (
                      <>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Invoice</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Customer</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Amount</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Method</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                      </>
                    )}
                    {historyType === "Total Invoices Issued" && (
                      <>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Invoice</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Customer</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Amount</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Created</th>
                      </>
                    )}
                    {historyType === "Top Selling Product" && (
                      <>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Product</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Current Stock</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Price</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-700">Sold Quantity</th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {historyData.map((item, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      {historyType === "Today's Sales" && (
                        <>
                          <td className="py-3 px-4 text-gray-900">{item.invoice}</td>
                          <td className="py-3 px-4 text-gray-600">{item.customer?.name || 'Unknown'}</td>
                          <td className="py-3 px-4 text-gray-900">RWF {Number(item.amount).toLocaleString()}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded text-xs ${
                              item.status === 'PAID' ? 'bg-green-100 text-green-800' :
                              item.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{new Date(item.createdAt).toLocaleTimeString()}</td>
                        </>
                      )}
                      {historyType === "Total Revenue" && (
                        <>
                          <td className="py-3 px-4 text-gray-900">{item.sale?.invoice || 'N/A'}</td>
                          <td className="py-3 px-4 text-gray-600">{item.sale?.customer?.name || 'Unknown'}</td>
                          <td className="py-3 px-4 text-gray-900">RWF {Number(item.amount).toLocaleString()}</td>
                          <td className="py-3 px-4 text-gray-600">{item.method?.replace('_', ' ')}</td>
                          <td className="py-3 px-4 text-gray-600">{new Date(item.createdAt).toLocaleDateString()}</td>
                        </>
                      )}
                      {historyType === "Total Invoices Issued" && (
                        <>
                          <td className="py-3 px-4 text-gray-900">{item.invoice}</td>
                          <td className="py-3 px-4 text-gray-600">{item.customer?.name || 'Unknown'}</td>
                          <td className="py-3 px-4 text-gray-900">RWF {Number(item.amount).toLocaleString()}</td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded text-xs ${
                              item.status === 'PAID' ? 'bg-green-100 text-green-800' :
                              item.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{new Date(item.createdAt).toLocaleDateString()}</td>
                        </>
                      )}
                      {historyType === "Top Selling Product" && (
                        <>
                          <td className="py-3 px-4 text-gray-900 font-medium">{item.name}</td>
                          <td className="py-3 px-4 text-gray-600">{item.category}</td>
                          <td className="py-3 px-4 text-gray-900">{item.currentStock}</td>
                          <td className="py-3 px-4 text-gray-900">RWF {Number(item.price).toLocaleString()}</td>
                          <td className="py-3 px-4 text-gray-900 font-medium">{item.soldQuantity || 0}</td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {historyData.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No data available for {historyType.toLowerCase()}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      {/* PWA Installer */}
      <PWAInstaller />
    </div>
  );
};

export default page;