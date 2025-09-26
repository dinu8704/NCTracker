
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Search, Filter, Plus, Edit, Trash2, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ConfirmDialog from '@/components/ConfirmDialog';
import ProductDialog from '@/components/ProductDialog';

interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  costPrice: string;
  stock: string;
  minStock: string;
  maxStock: string;
  supplier: string;
  barcode: string;
  sku: string;
  status: 'active' | 'inactive';
  expiryDate: string;
  batchNumber: string;
  notes: string;
}

const Products: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; product: Product | null }>({
    open: false,
    product: null
  });
  const [productDialog, setProductDialog] = useState<{ open: boolean; product: Product | null }>({
    open: false,
    product: null
  });

  const [products, setProducts] = useState<Product[]>([
    { 
      id: '1', 
      name: 'Paracetamol Tablets', 
      category: 'Medicine', 
      description: 'Pain relief medication',
      price: '25.99', 
      costPrice: '15.99',
      stock: '500', 
      minStock: '50',
      maxStock: '1000',
      status: 'active', 
      supplier: 'PharmaCorp',
      barcode: '123456789',
      sku: 'PAR-500',
      expiryDate: '2025-12-31',
      batchNumber: 'B001',
      notes: 'Store in cool, dry place'
    },
    { 
      id: '2', 
      name: 'Digital Thermometer', 
      category: 'Medical Device', 
      description: 'Digital medical thermometer',
      price: '45.00', 
      costPrice: '25.00',
      stock: '15', 
      minStock: '10',
      maxStock: '100',
      status: 'active', 
      supplier: 'MedTech Ltd',
      barcode: '123456790',
      sku: 'THERM-001',
      expiryDate: '2026-06-30',
      batchNumber: 'B002',
      notes: 'Batteries included'
    },
    { 
      id: '3', 
      name: 'Surgical Masks', 
      category: 'Safety Equipment', 
      description: 'Disposable surgical masks',
      price: '12.50', 
      costPrice: '8.50',
      stock: '1000', 
      minStock: '200',
      maxStock: '2000',
      status: 'active', 
      supplier: 'SafeGuard Inc',
      barcode: '123456791',
      sku: 'MASK-100',
      expiryDate: '2025-03-15',
      batchNumber: 'B003',
      notes: 'Box of 50 pieces'
    },
    { 
      id: '4', 
      name: 'Blood Pressure Monitor', 
      category: 'Medical Device', 
      description: 'Automatic blood pressure monitor',
      price: '89.99', 
      costPrice: '55.99',
      stock: '0', 
      minStock: '5',
      maxStock: '50',
      status: 'inactive', 
      supplier: 'HealthTech',
      barcode: '123456792',
      sku: 'BP-001',
      expiryDate: '2027-01-31',
      batchNumber: 'B004',
      notes: 'Includes cuff and manual'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || product.status === statusFilter;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handleEdit = (product: Product) => {
    setProductDialog({ open: true, product });
  };

  const handleDelete = (product: Product) => {
    setDeleteDialog({ open: true, product });
  };

  const confirmDelete = () => {
    if (deleteDialog.product) {
      setProducts(prev => prev.filter(p => p.id !== deleteDialog.product!.id));
      console.log('Deleted product:', deleteDialog.product.name);
    }
    setDeleteDialog({ open: false, product: null });
  };

  const handleSaveProduct = (productData: any) => {
    if (productDialog.product) {
      // Edit existing product
      setProducts(prev => prev.map(p => 
        p.id === productDialog.product!.id 
          ? { ...p, ...productData }
          : p
      ));
      console.log('Updated product:', productData);
    } else {
      // Add new product
      const newProduct: Product = {
        ...productData,
        id: Date.now().toString()
      };
      setProducts(prev => [...prev, newProduct]);
      console.log('Added product:', newProduct);
    }
    setProductDialog({ open: false, product: null });
  };

  const getStatusColor = (status: string) => {
    return status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  const getStockColor = (stock: string) => {
    const stockNum = parseInt(stock);
    if (stockNum > 100) return 'text-green-600';
    if (stockNum > 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="flex-1 bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-6 lg:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Products</h1>
                <p className="text-gray-600">Manage your product inventory</p>
              </div>
            </div>
            <Button 
              onClick={() => setProductDialog({ open: true, product: null })}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="w-5 h-5 mr-2" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search products or suppliers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Medicine">Medicine</SelectItem>
                  <SelectItem value="Medical Device">Medical Device</SelectItem>
                  <SelectItem value="Safety Equipment">Safety Equipment</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Products Table */}
        <Card>
          <CardHeader>
            <CardTitle>Product List</CardTitle>
            <CardDescription>
              Showing {paginatedProducts.length} of {filteredProducts.length} products
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Supplier</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell>{product.category}</TableCell>
                      <TableCell>${product.price}</TableCell>
                      <TableCell>
                        <span className={`font-medium ${getStockColor(product.stock)}`}>
                          {product.stock}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(product.status)}>
                          {product.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{product.supplier}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEdit(product)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="text-red-600 hover:text-red-700"
                            onClick={() => handleDelete(product)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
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
                    
                    {[...Array(totalPages)].map((_, index) => (
                      <PaginationItem key={index}>
                        <PaginationLink
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            setCurrentPage(index + 1);
                          }}
                          isActive={currentPage === index + 1}
                        >
                          {index + 1}
                        </PaginationLink>
                      </PaginationItem>
                    ))}
                    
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
            )}
          </CardContent>
        </Card>

        <ConfirmDialog
          open={deleteDialog.open}
          onOpenChange={(open) => setDeleteDialog({ open, product: null })}
          title="Delete Product"
          description={`Are you sure you want to delete "${deleteDialog.product?.name}"? This action cannot be undone.`}
          onConfirm={confirmDelete}
        />

        <ProductDialog
          open={productDialog.open}
          onOpenChange={(open) => setProductDialog({ open, product: null })}
          product={productDialog.product}
          onSave={handleSaveProduct}
        />
      </div>
    </div>
  );
};

export default Products;
