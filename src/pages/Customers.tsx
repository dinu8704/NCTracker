import React, { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Search, Filter, Plus, Edit, Trash2, Users, Eye, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ConfirmDialog from '@/components/ConfirmDialog';
import { getCustomers } from '@/services/customers';
import { Skeleton } from "@/components/ui/skeleton";


interface Customer {
  id: string,
  first_name: string,
  middle_name: string,
  last_name: string,
  email_id: string,
  phone_no: string,
  village_name: string,
  city_name: string,
  state_name: string,
  zip_code: string,
  dob: string,
  gender: string,
  status: 'active' | 'inactive',
  created_dtm: string
}

const Customers: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const itemsPerPage = 5;
  const [allCustomers, setAllCustomers] = useState([]);
  const [customers, setCustomers] = useState([]);

  // Fetch data on component mount
  useEffect(() => {
    // Simulate loading for 2 seconds
    const timer = setTimeout(() => {
      fetchData();
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await getCustomers();
      setAllCustomers(response);
      setCustomers(response);
    } catch (error) {
      console.error("Error fetching customers:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getPaginatedData = (data: any[]) => {
    const totalPages = Math.ceil(data.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = data.slice(startIndex, startIndex + itemsPerPage);
    return { paginatedData, totalPages };
  };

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




  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; customer: Customer | null }>({
    open: false,
    customer: null
  });

  const handleDelete = (customer: Customer) => {
    setDeleteDialog({ open: true, customer });
  };

  const confirmDelete = () => {
    if (deleteDialog.customer) {
      setCustomers(prev => prev.filter(c => c.id !== deleteDialog.customer!.id));
      console.log('Deleted customer:', deleteDialog.customer.first_name);
    }
    setDeleteDialog({ open: false, customer: null });
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    applyFilters(value, statusFilter);
  };

  const handleStatusChange = (status) => {
    setStatusFilter(status);
    applyFilters(searchTerm, status);
  };

  const applyFilters = (term, status) => {
  const filtered = allCustomers.filter((customer) => {
    const matchesSearch =
      customer.first_name.toLowerCase().includes(term.toLowerCase()) ||
      customer.email_id.toLowerCase().includes(term.toLowerCase()) ||
      customer.phone_no.includes(term);

    const matchesStatus =
      status === "all" || customer.status.toLowerCase() === status.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  setCustomers(filtered);
};

  const getStatusColor = (status: string) => {
    return status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  return (
    <div className="flex-1 bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-4 lg:p-4">
      <div className="max-w-8xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
                {isLoading && <Loader2 className="h-5 w-5 animate-spin" />}
                {!isLoading && <Users className="w-6 h-6 text-white" />}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Customers List</h1>
                {/* <p className="text-gray-600">Manage your customer database</p> */}
              </div>
            </div>
            <Button
              // onClick={() => setCustomerDialog({ open: true, customer: null })}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Customer
            </Button>
          </div>
        </div>

        {/* Customers Table */}
        <Card>
          {/* <CardHeader>
            <CardTitle>  Customer List</CardTitle>
            <CardDescription>
              Showing {paginatedCustomers.length} of {filteredCustomers.length} customers
            </CardDescription>
          </CardHeader> */}
          <CardContent className='mt-4'>
            {/* Enhanced Search and Filter */}
            <div className="flex flex-col lg:flex-row gap-4 bg-gray-50 p-4 rounded-lg mb-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder={`Search by customer name or email or phone...`}
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="pl-10 bg-white"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={handleStatusChange}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
                <Button variant="outline" className="flex items-center space-x-2 bg-white">
                  <Filter className="w-4 h-4" />
                  <span>More Filters</span>
                </Button>
              </div>
            </div>
            {isLoading ? (
              <TableSkeleton />
            ) : (() => {
              const { paginatedData, totalPages } = getPaginatedData(customers);
              return (
                <div className="space-y-4">
                  <div className="rounded-lg border border-gray-200 overflow-hidden">
                    <Table>
                      <TableHeader className="bg-gray-50">
                        <TableRow>
                          {/* <TableHead className="font-semibold">ID</TableHead> */}
                          <TableHead className="font-semibold">Customer Name</TableHead>
                          <TableHead className="font-semibold">Phone</TableHead>
                          <TableHead className="font-semibold">Email ID</TableHead>
                          <TableHead className="font-semibold">Amount</TableHead>
                          <TableHead className="font-semibold">Items</TableHead>
                          <TableHead className="font-semibold">Status</TableHead>
                          <TableHead className="font-semibold">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {paginatedData.map((item, index) => (
                          <TableRow key={item.id} className={`hover:bg-blue-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                            {/* <TableCell className="font-mono text-sm font-medium">{item.id}</TableCell> */}
                            <TableCell className="font-medium">{item.first_name} {item.middle_name} {item.last_name}</TableCell>
                            <TableCell>{item.phone_no}</TableCell>
                            <TableCell>{item.email_id}</TableCell>
                            <TableCell className="font-bold text-green-600">1234.45</TableCell>
                            <TableCell>
                              <Badge variant="outline" className="bg-blue-50">
                                32 items
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge className={getStatusColor(item.status)}>
                                {item.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-1">
                                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-blue-100">
                                  <Eye className="h-4 w-4 text-blue-600" />
                                </Button>
                                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-green-100">
                                  <Edit className="h-4 w-4 text-green-600" />
                                </Button>
                                <Button onClick={() => handleDelete(item)} size="sm" variant="ghost" className="h-8 w-8 p-0 hover:bg-red-100">
                                  <Trash2 className="h-4 w-4 text-red-600" />
                                </Button>
                              </div>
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
          </CardContent>
        </Card>

        <ConfirmDialog
          open={deleteDialog.open}
          onOpenChange={(open) => setDeleteDialog({ open, customer: null })}
          title="Delete Customer"
          description={`Are you sure you want to delete "${deleteDialog.customer?.first_name}"? This action cannot be undone.`}
          onConfirm={confirmDelete}
        />

        {/* <CustomerDialog
          open={customerDialog.open}
          onOpenChange={(open) => setCustomerDialog({ open, customer: null })}
          customer={customerDialog.customer}
          onSave={handleSaveCustomer}
        /> */}
      </div>
    </div>
  );
};

export default Customers;
