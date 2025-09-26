import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Filter, Database, Users, Package, CreditCard, Calendar, Activity, TrendingUp, AlertTriangle, CheckCircle, XCircle, Eye, Edit, Trash2, Loader2 } from 'lucide-react';

const DataTables: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState('sales');
  const [isLoading, setIsLoading] = useState(true);
  const itemsPerPage = 5;

  useEffect(() => {
    // Simulate loading for 2 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Enhanced sample data with more variety
  const salesData = Array.from({ length: 50 }, (_, i) => ({
    id: `INV-${1000 + i}`,
    date: new Date(2024, 0, (i % 30) + 1).toLocaleDateString(),
    customer: `Customer ${i + 1}`,
    amount: (Math.random() * 10000 + 500).toFixed(2),
    status: ['completed', 'pending', 'cancelled', 'processing'][i % 4],
    items: Math.floor(Math.random() * 25) + 1,
    paymentMethod: ['Credit Card', 'Bank Transfer', 'Cash', 'Check'][i % 4],
    region: ['North', 'South', 'East', 'West'][i % 4]
  }));

  const inventoryData = Array.from({ length: 40 }, (_, i) => ({
    id: `PRD-${2000 + i}`,
    product: `${['Organic', 'Premium', 'Standard', 'Eco'][i % 4]} Product ${i + 1}`,
    category: ['Seeds', 'Fertilizer', 'Pesticide', 'Equipment', 'Tools'][i % 5],
    stock: Math.floor(Math.random() * 2000),
    status: i % 4 === 0 ? 'in-stock' : i % 4 === 1 ? 'low-stock' : i % 4 === 2 ? 'out-of-stock' : 'reordering',
    supplier: `Supplier ${Math.floor(i / 3) + 1}`,
    price: (Math.random() * 500 + 10).toFixed(2),
    lastUpdated: new Date(2024, 0, (i % 30) + 1).toLocaleDateString()
  }));

  const analyticsData = Array.from({ length: 30 }, (_, i) => ({
    id: i + 1,
    metric: ['Revenue', 'Orders', 'Customers', 'Products', 'Visits'][i % 5],
    value: Math.floor(Math.random() * 10000 + 100),
    change: (Math.random() * 40 - 20).toFixed(1),
    period: ['Daily', 'Weekly', 'Monthly'][i % 3],
    category: ['Sales', 'Marketing', 'Operations', 'Customer Service'][i % 4],
    trend: Math.random() > 0.5 ? 'up' : 'down'
  }));

  const transactionData = Array.from({ length: 60 }, (_, i) => ({
    id: `TXN-${3000 + i}`,
    type: ['Purchase', 'Refund', 'Payment', 'Transfer'][i % 4],
    amount: (Math.random() * 5000 + 50).toFixed(2),
    customer: `Customer ${Math.floor(i / 2) + 1}`,
    date: new Date(2024, 0, (i % 30) + 1).toLocaleDateString(),
    status: ['Success', 'Pending', 'Failed', 'Processing'][i % 4],
    reference: `REF-${4000 + i}`,
    method: ['Card', 'Bank', 'Wallet', 'Cash'][i % 4]
  }));

  const getStatusColor = (status: string, type: 'sales' | 'inventory' | 'transaction' = 'sales') => {
    const colorMap = {
      sales: {
        completed: 'bg-green-100 text-green-800 border-green-200',
        pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        cancelled: 'bg-red-100 text-red-800 border-red-200',
        processing: 'bg-blue-100 text-blue-800 border-blue-200'
      },
      inventory: {
        'in-stock': 'bg-green-100 text-green-800 border-green-200',
        'low-stock': 'bg-yellow-100 text-yellow-800 border-yellow-200',
        'out-of-stock': 'bg-red-100 text-red-800 border-red-200',
        'reordering': 'bg-purple-100 text-purple-800 border-purple-200'
      },
      transaction: {
        'Success': 'bg-green-100 text-green-800 border-green-200',
        'Pending': 'bg-yellow-100 text-yellow-800 border-yellow-200',
        'Failed': 'bg-red-100 text-red-800 border-red-200',
        'Processing': 'bg-blue-100 text-blue-800 border-blue-200'
      }
    };
    return colorMap[type]?.[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getPaginatedData = (data: any[]) => {
    const totalPages = Math.ceil(data.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = data.slice(startIndex, startIndex + itemsPerPage);
    return { paginatedData, totalPages };
  };

  const resetPagination = () => setCurrentPage(1);

  const PaginationComponent = ({ totalPages }: { totalPages: number }) => (
    totalPages > 1 ? (
      <div className="mt-6 flex justify-center">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious 
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage > 1) setCurrentPage(currentPage - 1);
                }}
                className={currentPage === 1 ? 'pointer-events-none opacity-50' : ''}
              />
            </PaginationItem>
            
            {[...Array(Math.min(5, totalPages))].map((_, index) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = index + 1;
              } else if (currentPage <= 3) {
                pageNum = index + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + index;
              } else {
                pageNum = currentPage - 2 + index;
              }
              
              return (
                <PaginationItem key={pageNum}>
                  <PaginationLink
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setCurrentPage(pageNum);
                    }}
                    isActive={currentPage === pageNum}
                  >
                    {pageNum}
                  </PaginationLink>
                </PaginationItem>
              );
            })}
            
            <PaginationItem>
              <PaginationNext 
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage < totalPages) setCurrentPage(currentPage + 1);
                }}
                className={currentPage === totalPages ? 'pointer-events-none opacity-50' : ''}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    ) : null
  );

  const TableSkeleton = () => (
    <div className="space-y-4">
      <div className="rounded-lg border border-gray-200 overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50">
            <TableRow>
              {[...Array(7)].map((_, i) => (
                <TableHead key={i}>
                  <Skeleton className="h-4 w-20" />
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {[...Array(8)].map((_, rowIndex) => (
              <TableRow key={rowIndex}>
                {[...Array(7)].map((_, colIndex) => (
                  <TableCell key={colIndex}>
                    <Skeleton className="h-4 w-full" />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );

  const ActionButtons = ({ item }: { item: any }) => (
    <div className="flex space-x-1">
      <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-blue-100">
        <Eye className="h-4 w-4 text-blue-600" />
      </Button>
      <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-green-100">
        <Edit className="h-4 w-4 text-green-600" />
      </Button>
      <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-red-100">
        <Trash2 className="h-4 w-4 text-red-600" />
      </Button>
    </div>
  );

  

  return (
    <div className="flex-1 bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-8">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
              <Database className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Advanced Data Tables</h1>
              <p className="text-gray-600">Comprehensive data management with interactive features</p>
            </div>
          </div>
        </div>
        {/* Enhanced Data Tables */}
        <Card className="shadow-lg border-gray-100">
          <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
            <CardTitle className="text-xl flex items-center space-x-2">
              {isLoading && <Loader2 className="h-5 w-5 animate-spin" />}
              <span>Interactive Data Management</span>
            </CardTitle>
            <CardDescription>Explore comprehensive datasets with advanced filtering and pagination</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <Tabs value={activeTab} onValueChange={(value) => { setActiveTab(value); resetPagination(); }} className="space-y-6">
              <TabsList className="grid grid-cols-2 lg:grid-cols-4 w-full max-w-2xl">
                <TabsTrigger value="sales" className="flex items-center space-x-2">
                  <CreditCard className="w-4 h-4" />
                  <span>Sales</span>
                </TabsTrigger>
                <TabsTrigger value="inventory" className="flex items-center space-x-2">
                  <Package className="w-4 h-4" />
                  <span>Inventory</span>
                </TabsTrigger>
                <TabsTrigger value="analytics" className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4" />
                  <span>Analytics</span>
                </TabsTrigger>
                <TabsTrigger value="transactions" className="flex items-center space-x-2">
                  <Activity className="w-4 h-4" />
                  <span>Transactions</span>
                </TabsTrigger>
              </TabsList>

              {/* Enhanced Search and Filter */}
              <div className="flex flex-col lg:flex-row gap-4 bg-gray-50 p-4 rounded-lg">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder={`Search ${activeTab}...`}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Select defaultValue="all">
                    <SelectTrigger className="w-32 bg-white">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" className="flex items-center space-x-2 bg-white">
                    <Filter className="w-4 h-4" />
                    <span>More Filters</span>
                  </Button>
                </div>
              </div>

              {/* Sales Data Table */}
              <TabsContent value="sales">
                {isLoading ? (
                  <TableSkeleton />
                ) : (() => {
                  const { paginatedData, totalPages } = getPaginatedData(salesData);
                  return (
                    <div className="space-y-4">
                      <div className="rounded-lg border border-gray-200 overflow-hidden">
                        <Table>
                          <TableHeader className="bg-gray-50">
                            <TableRow>
                              <TableHead className="font-semibold">Invoice ID</TableHead>
                              <TableHead className="font-semibold">Date</TableHead>
                              <TableHead className="font-semibold">Customer</TableHead>
                              <TableHead className="font-semibold">Amount</TableHead>
                              <TableHead className="font-semibold">Items</TableHead>
                              <TableHead className="font-semibold">Status</TableHead>
                              <TableHead className="font-semibold">Actions</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {paginatedData.map((sale, index) => (
                              <TableRow key={sale.id} className={`hover:bg-blue-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                                <TableCell className="font-mono text-sm font-medium">{sale.id}</TableCell>
                                <TableCell>{sale.date}</TableCell>
                                <TableCell className="font-medium">{sale.customer}</TableCell>
                                <TableCell className="font-bold text-green-600">${sale.amount}</TableCell>
                                <TableCell>
                                  <Badge variant="outline" className="bg-blue-50">
                                    {sale.items} items
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  <Badge className={`${getStatusColor(sale.status, 'sales')} border`}>
                                    {sale.status}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  <ActionButtons item={sale} />
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                      <PaginationComponent totalPages={totalPages} />
                    </div>
                  );
                })()}
              </TabsContent>

              {/* Enhanced Inventory Table */}
              <TabsContent value="inventory">
                {isLoading ? (
                  <TableSkeleton />
                ) : (() => {
                  const { paginatedData, totalPages } = getPaginatedData(inventoryData);
                  return (
                    <div className="space-y-4">
                      <div className="rounded-lg border border-gray-200 overflow-hidden">
                        <Table>
                          <TableHeader className="bg-gray-50">
                            <TableRow>
                              <TableHead className="font-semibold">Product ID</TableHead>
                              <TableHead className="font-semibold">Product Name</TableHead>
                              <TableHead className="font-semibold">Category</TableHead>
                              <TableHead className="font-semibold">Stock</TableHead>
                              <TableHead className="font-semibold">Price</TableHead>
                              <TableHead className="font-semibold">Status</TableHead>
                              <TableHead className="font-semibold">Actions</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {paginatedData.map((item, index) => (
                              <TableRow key={item.id} className={`hover:bg-green-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                                <TableCell className="font-mono text-sm font-medium">{item.id}</TableCell>
                                <TableCell className="font-medium">{item.product}</TableCell>
                                <TableCell>
                                  <Badge variant="outline" className="bg-purple-50">
                                    {item.category}
                                  </Badge>
                                </TableCell>
                                <TableCell className={`font-bold ${
                                  item.stock > 100 ? 'text-green-600' :
                                  item.stock > 0 ? 'text-yellow-600' : 'text-red-600'
                                }`}>
                                  {item.stock}
                                </TableCell>
                                <TableCell className="font-bold text-blue-600">${item.price}</TableCell>
                                <TableCell>
                                  <Badge className={`${getStatusColor(item.status, 'inventory')} border`}>
                                    {item.status.replace('-', ' ')}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  <ActionButtons item={item} />
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                      <PaginationComponent totalPages={totalPages} />
                    </div>
                  );
                })()}
              </TabsContent>

              {/* New Analytics Table */}
              <TabsContent value="analytics">
                {isLoading ? (
                  <TableSkeleton />
                ) : (() => {
                  const { paginatedData, totalPages } = getPaginatedData(analyticsData);
                  return (
                    <div className="space-y-4">
                      <div className="rounded-lg border border-gray-200 overflow-hidden">
                        <Table>
                          <TableHeader className="bg-gray-50">
                            <TableRow>
                              <TableHead className="font-semibold">Metric</TableHead>
                              <TableHead className="font-semibold">Value</TableHead>
                              <TableHead className="font-semibold">Change</TableHead>
                              <TableHead className="font-semibold">Period</TableHead>
                              <TableHead className="font-semibold">Category</TableHead>
                              <TableHead className="font-semibold">Trend</TableHead>
                              <TableHead className="font-semibold">Actions</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {paginatedData.map((metric, index) => (
                              <TableRow key={metric.id} className={`hover:bg-purple-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                                <TableCell className="font-medium">{metric.metric}</TableCell>
                                <TableCell className="font-bold text-gray-900">{metric.value.toLocaleString()}</TableCell>
                                <TableCell>
                                  <span className={`font-bold ${
                                    parseFloat(metric.change) > 0 ? 'text-green-600' : 'text-red-600'
                                  }`}>
                                    {parseFloat(metric.change) > 0 ? '+' : ''}{metric.change}%
                                  </span>
                                </TableCell>
                                <TableCell>
                                  <Badge variant="outline" className="bg-orange-50">
                                    {metric.period}
                                  </Badge>
                                </TableCell>
                                <TableCell>{metric.category}</TableCell>
                                <TableCell>
                                  {metric.trend === 'up' ? (
                                    <TrendingUp className="w-4 h-4 text-green-600" />
                                  ) : (
                                    <TrendingUp className="w-4 h-4 text-red-600 rotate-180" />
                                  )}
                                </TableCell>
                                <TableCell>
                                  <ActionButtons item={metric} />
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                      <PaginationComponent totalPages={totalPages} />
                    </div>
                  );
                })()}
              </TabsContent>

              {/* New Transactions Table */}
              <TabsContent value="transactions">
                {isLoading ? (
                  <TableSkeleton />
                ) : (() => {
                  const { paginatedData, totalPages } = getPaginatedData(transactionData);
                  return (
                    <div className="space-y-4">
                      <div className="rounded-lg border border-gray-200 overflow-hidden">
                        <Table>
                          <TableHeader className="bg-gray-50">
                            <TableRow>
                              <TableHead className="font-semibold">Transaction ID</TableHead>
                              <TableHead className="font-semibold">Type</TableHead>
                              <TableHead className="font-semibold">Amount</TableHead>
                              <TableHead className="font-semibold">Customer</TableHead>
                              <TableHead className="font-semibold">Date</TableHead>
                              <TableHead className="font-semibold">Status</TableHead>
                              <TableHead className="font-semibold">Actions</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {paginatedData.map((transaction, index) => (
                              <TableRow key={transaction.id} className={`hover:bg-orange-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                                <TableCell className="font-mono text-sm font-medium">{transaction.id}</TableCell>
                                <TableCell>
                                  <Badge variant="outline" className="bg-indigo-50">
                                    {transaction.type}
                                  </Badge>
                                </TableCell>
                                <TableCell className="font-bold text-green-600">${transaction.amount}</TableCell>
                                <TableCell className="font-medium">{transaction.customer}</TableCell>
                                <TableCell>{transaction.date}</TableCell>
                                <TableCell>
                                  <Badge className={`${getStatusColor(transaction.status, 'transaction')} border`}>
                                    {transaction.status}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  <ActionButtons item={transaction} />
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                      <PaginationComponent totalPages={totalPages} />
                    </div>
                  );
                })()}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DataTables;
