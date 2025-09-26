import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { RefreshCw, GitCompare, Database, AlertTriangle, CheckCircle, XCircle, Info } from 'lucide-react';
import InteractiveTitle from '@/components/InteractiveTitle';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';

const DeploymentCheck = () => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [selectedEnvironment1, setSelectedEnvironment1] = useState('');
  const [selectedEnvironment2, setSelectedEnvironment2] = useState('');
  const [isChecking, setIsChecking] = useState(false);

  // Sample data for demonstration
  const environments = ['UAT', 'PROD', 'DEV', 'TEST'];
  
  const tableChanges = [
    { table: 'users', type: 'Schema Change', status: 'modified', details: 'Added column: last_login_at', impact: 'low' },
    { table: 'orders', type: 'Index Change', status: 'new', details: 'New index on customer_id', impact: 'medium' },
    { table: 'products', type: 'Column Change', status: 'removed', details: 'Removed column: legacy_id', impact: 'high' },
    { table: 'inventory', type: 'Data Type Change', status: 'modified', details: 'Changed quantity from INT to DECIMAL', impact: 'high' }
  ];

  const columnChanges = [
    { table: 'users', column: 'email', change: 'Type Modified', from: 'VARCHAR(255)', to: 'VARCHAR(320)', impact: 'low' },
    { table: 'orders', column: 'total_amount', change: 'Constraint Added', from: 'No constraint', to: 'NOT NULL', impact: 'medium' },
    { table: 'products', column: 'price', change: 'Default Value', from: '0', to: 'NULL', impact: 'medium' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-green-100 text-green-800';
      case 'modified': return 'bg-blue-100 text-blue-800';
      case 'removed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const handleCheck = async () => {
    if (!selectedEnvironment1 || !selectedEnvironment2) return;
    
    setIsChecking(true);
    // Simulate API call
    setTimeout(() => {
      setIsChecking(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="flex-1 p-4 sm:p-6 pt-20 sm:pt-24 overflow-y-auto">
          <div className="max-w-8xl mx-auto">
            <InteractiveTitle
              icon={GitCompare}
              title="Deployment Check"
              subtitle="Compare database schemas between environments after deployment"
              iconColor="text-orange-600"
              iconBg="bg-orange-50"
            />

            {/* Environment Selection */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="w-5 h-5" />
                  Environment Comparison
                </CardTitle>
                <CardDescription>
                  Select two environments to compare their database schemas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                  <div className="flex-1">
                    <label className="block text-sm font-medium mb-2">Source Environment</label>
                    <Select value={selectedEnvironment1} onValueChange={setSelectedEnvironment1}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select source environment" />
                      </SelectTrigger>
                      <SelectContent>
                        {environments.map(env => (
                          <SelectItem key={env} value={env}>{env}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium mb-2">Target Environment</label>
                    <Select value={selectedEnvironment2} onValueChange={setSelectedEnvironment2}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select target environment" />
                      </SelectTrigger>
                      <SelectContent>
                        {environments.map(env => (
                          <SelectItem key={env} value={env}>{env}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button 
                  onClick={handleCheck} 
                  disabled={!selectedEnvironment1 || !selectedEnvironment2 || isChecking}
                  className="w-full sm:w-auto"
                >
                  {isChecking ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Checking...
                    </>
                  ) : (
                    <>
                      <GitCompare className="w-4 h-4 mr-2" />
                      Compare Schemas
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Comparison Results */}
            {selectedEnvironment1 && selectedEnvironment2 && (
              <>
                {/* Summary Alerts */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <Alert className="border-red-200 bg-red-50">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <AlertDescription className="text-red-800">
                      <strong>3 High Impact</strong> changes detected
                    </AlertDescription>
                  </Alert>
                  <Alert className="border-yellow-200 bg-yellow-50">
                    <Info className="w-4 h-4 text-yellow-600" />
                    <AlertDescription className="text-yellow-800">
                      <strong>4 Medium Impact</strong> changes detected
                    </AlertDescription>
                  </Alert>
                  <Alert className="border-green-200 bg-green-50">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      <strong>2 Low Impact</strong> changes detected
                    </AlertDescription>
                  </Alert>
                </div>

                {/* Detailed Changes */}
                <Tabs defaultValue="tables" className="space-y-4">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="tables">Table Changes</TabsTrigger>
                    <TabsTrigger value="columns">Column Changes</TabsTrigger>
                  </TabsList>

                  <TabsContent value="tables">
                    <Card>
                      <CardHeader>
                        <CardTitle>Table Schema Changes</CardTitle>
                        <CardDescription>
                          Changes in table structure between {selectedEnvironment1} and {selectedEnvironment2}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="overflow-x-auto">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Table Name</TableHead>
                                <TableHead>Change Type</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Details</TableHead>
                                <TableHead>Impact</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {tableChanges.map((change, index) => (
                                <TableRow key={index}>
                                  <TableCell className="font-medium">{change.table}</TableCell>
                                  <TableCell>{change.type}</TableCell>
                                  <TableCell>
                                    <Badge className={getStatusColor(change.status)}>
                                      {change.status}
                                    </Badge>
                                  </TableCell>
                                  <TableCell>{change.details}</TableCell>
                                  <TableCell>
                                    <span className={`font-medium ${getImpactColor(change.impact)}`}>
                                      {change.impact.toUpperCase()}
                                    </span>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="columns">
                    <Card>
                      <CardHeader>
                        <CardTitle>Column Changes</CardTitle>
                        <CardDescription>
                          Detailed column modifications between environments
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="overflow-x-auto">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Table</TableHead>
                                <TableHead>Column</TableHead>
                                <TableHead>Change Type</TableHead>
                                <TableHead>From</TableHead>
                                <TableHead>To</TableHead>
                                <TableHead>Impact</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {columnChanges.map((change, index) => (
                                <TableRow key={index}>
                                  <TableCell className="font-medium">{change.table}</TableCell>
                                  <TableCell>{change.column}</TableCell>
                                  <TableCell>{change.change}</TableCell>
                                  <TableCell className="text-red-600">{change.from}</TableCell>
                                  <TableCell className="text-green-600">{change.to}</TableCell>
                                  <TableCell>
                                    <span className={`font-medium ${getImpactColor(change.impact)}`}>
                                      {change.impact.toUpperCase()}
                                    </span>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DeploymentCheck;