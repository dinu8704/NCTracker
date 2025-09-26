import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { GitCompare, Database, Settings, Code, AlertTriangle, CheckCircle, RefreshCw, ArrowRight } from 'lucide-react';
import InteractiveTitle from '@/components/InteractiveTitle';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';

const EnvironmentCompare = () => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [leftEnvironment, setLeftEnvironment] = useState('');
  const [rightEnvironment, setRightEnvironment] = useState('');
  const [isComparing, setIsComparing] = useState(false);

  const environments = [
    { value: 'dev', label: 'DEV', color: 'bg-blue-100 text-blue-800' },
    { value: 'test', label: 'TEST', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'uat', label: 'UAT', color: 'bg-orange-100 text-orange-800' },
    { value: 'prod', label: 'PROD', color: 'bg-red-100 text-red-800' }
  ];

  // Sample comparison data
  const databaseDifferences = [
    {
      category: 'Tables',
      item: 'user_sessions',
      leftValue: 'Present',
      rightValue: 'Missing',
      status: 'different',
      impact: 'high'
    },
    {
      category: 'Columns',
      item: 'users.last_login_at',
      leftValue: 'TIMESTAMP',
      rightValue: 'DATETIME',
      status: 'different',
      impact: 'medium'
    },
    {
      category: 'Indexes',
      item: 'idx_orders_customer_id',
      leftValue: 'Present',
      rightValue: 'Present',
      status: 'same',
      impact: 'low'
    },
    {
      category: 'Constraints',
      item: 'fk_orders_user_id',
      leftValue: 'CASCADE',
      rightValue: 'RESTRICT',
      status: 'different',
      impact: 'high'
    }
  ];

  const configurationDifferences = [
    {
      category: 'Database',
      item: 'max_connections',
      leftValue: '100',
      rightValue: '200',
      status: 'different',
      impact: 'medium'
    },
    {
      category: 'Cache',
      item: 'redis_memory_limit',
      leftValue: '512MB',
      rightValue: '1GB',
      status: 'different',
      impact: 'low'
    },
    {
      category: 'API',
      item: 'rate_limit_per_minute',
      leftValue: '1000',
      rightValue: '5000',
      status: 'different',
      impact: 'medium'
    },
    {
      category: 'Security',
      item: 'ssl_enabled',
      leftValue: 'true',
      rightValue: 'true',
      status: 'same',
      impact: 'low'
    }
  ];

  const applicationDifferences = [
    {
      category: 'Version',
      item: 'app_version',
      leftValue: '1.2.3',
      rightValue: '1.2.4',
      status: 'different',
      impact: 'medium'
    },
    {
      category: 'Feature Flags',
      item: 'new_dashboard',
      leftValue: 'enabled',
      rightValue: 'disabled',
      status: 'different',
      impact: 'low'
    },
    {
      category: 'Dependencies',
      item: 'node_modules_count',
      leftValue: '1,234',
      rightValue: '1,235',
      status: 'different',
      impact: 'low'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'same':
        return <Badge className="bg-green-100 text-green-800">
          <CheckCircle className="w-3 h-3 mr-1" />
          Same
        </Badge>;
      case 'different':
        return <Badge className="bg-orange-100 text-orange-800">
          <AlertTriangle className="w-3 h-3 mr-1" />
          Different
        </Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-red-600 font-semibold';
      case 'medium': return 'text-yellow-600 font-medium';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const getEnvironmentBadge = (envValue: string) => {
    const env = environments.find(e => e.value === envValue);
    return env ? <Badge className={env.color}>{env.label}</Badge> : null;
  };

  const handleCompare = async () => {
    if (!leftEnvironment || !rightEnvironment) return;
    
    setIsComparing(true);
    // Simulate API call
    setTimeout(() => {
      setIsComparing(false);
    }, 2000);
  };

  const getDifferenceCount = (differences: any[], status?: string) => {
    if (status) {
      return differences.filter(d => d.status === status).length;
    }
    return differences.length;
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
              title="Environment Compare"
              subtitle="Compare configurations and schemas between different environments"
              iconColor="text-teal-600"
              iconBg="bg-teal-50"
            />

            {/* Environment Selection */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Select Environments to Compare
                </CardTitle>
                <CardDescription>
                  Choose two environments to analyze differences in database schema, configuration, and application settings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col lg:flex-row gap-4 items-center">
                  <div className="flex-1 w-full">
                    <label className="block text-sm font-medium mb-2">Left Environment</label>
                    <Select value={leftEnvironment} onValueChange={setLeftEnvironment}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select left environment" />
                      </SelectTrigger>
                      <SelectContent>
                        {environments.map(env => (
                          <SelectItem key={env.value} value={env.value}>
                            <div className="flex items-center space-x-2">
                              <div className={`w-3 h-3 rounded-full ${env.color.split(' ')[0]}`}></div>
                              <span>{env.label}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="flex items-center justify-center lg:px-4 lg:py-8">
                    <ArrowRight className="w-6 h-6 text-gray-400" />
                  </div>
                  
                  <div className="flex-1 w-full">
                    <label className="block text-sm font-medium mb-2">Right Environment</label>
                    <Select value={rightEnvironment} onValueChange={setRightEnvironment}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select right environment" />
                      </SelectTrigger>
                      <SelectContent>
                        {environments.map(env => (
                          <SelectItem key={env.value} value={env.value}>
                            <div className="flex items-center space-x-2">
                              <div className={`w-3 h-3 rounded-full ${env.color.split(' ')[0]}`}></div>
                              <span>{env.label}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <Button 
                  onClick={handleCompare} 
                  disabled={!leftEnvironment || !rightEnvironment || isComparing || leftEnvironment === rightEnvironment}
                  className="w-full mt-4"
                >
                  {isComparing ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Comparing Environments...
                    </>
                  ) : (
                    <>
                      <GitCompare className="w-4 h-4 mr-2" />
                      Compare Environments
                    </>
                  )}
                </Button>
                
                {leftEnvironment === rightEnvironment && leftEnvironment && (
                  <Alert className="mt-4 border-yellow-200 bg-yellow-50">
                    <AlertTriangle className="w-4 h-4 text-yellow-600" />
                    <AlertDescription className="text-yellow-800">
                      Please select different environments to compare.
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {/* Comparison Results */}
            {leftEnvironment && rightEnvironment && leftEnvironment !== rightEnvironment && (
              <>
                {/* Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Database Differences</p>
                          <p className="text-2xl font-bold text-orange-600">
                            {getDifferenceCount(databaseDifferences, 'different')}
                          </p>
                        </div>
                        <Database className="w-8 h-8 text-orange-500" />
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Config Differences</p>
                          <p className="text-2xl font-bold text-blue-600">
                            {getDifferenceCount(configurationDifferences, 'different')}
                          </p>
                        </div>
                        <Settings className="w-8 h-8 text-blue-500" />
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">App Differences</p>
                          <p className="text-2xl font-bold text-purple-600">
                            {getDifferenceCount(applicationDifferences, 'different')}
                          </p>
                        </div>
                        <Code className="w-8 h-8 text-purple-500" />
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Total Items</p>
                          <p className="text-2xl font-bold text-gray-800">
                            {databaseDifferences.length + configurationDifferences.length + applicationDifferences.length}
                          </p>
                        </div>
                        <GitCompare className="w-8 h-8 text-gray-500" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Environment Labels */}
                <div className="flex justify-center space-x-4 mb-6">
                  <div className="flex items-center space-x-2">
                    {getEnvironmentBadge(leftEnvironment)}
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                    {getEnvironmentBadge(rightEnvironment)}
                  </div>
                </div>

                {/* Detailed Comparison */}
                <Tabs defaultValue="database" className="space-y-4">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="database">Database Schema</TabsTrigger>
                    <TabsTrigger value="configuration">Configuration</TabsTrigger>
                    <TabsTrigger value="application">Application</TabsTrigger>
                  </TabsList>

                  <TabsContent value="database">
                    <Card>
                      <CardHeader>
                        <CardTitle>Database Schema Differences</CardTitle>
                        <CardDescription>
                          Compare database tables, columns, indexes, and constraints
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="overflow-x-auto">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Category</TableHead>
                                <TableHead>Item</TableHead>
                                <TableHead>{getEnvironmentBadge(leftEnvironment)}</TableHead>
                                <TableHead>{getEnvironmentBadge(rightEnvironment)}</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Impact</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {databaseDifferences.map((diff, index) => (
                                <TableRow key={index}>
                                  <TableCell className="font-medium">{diff.category}</TableCell>
                                  <TableCell>{diff.item}</TableCell>
                                  <TableCell>{diff.leftValue}</TableCell>
                                  <TableCell>{diff.rightValue}</TableCell>
                                  <TableCell>{getStatusBadge(diff.status)}</TableCell>
                                  <TableCell className={getImpactColor(diff.impact)}>
                                    {diff.impact.toUpperCase()}
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="configuration">
                    <Card>
                      <CardHeader>
                        <CardTitle>Configuration Differences</CardTitle>
                        <CardDescription>
                          Compare system configurations and settings
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="overflow-x-auto">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Category</TableHead>
                                <TableHead>Setting</TableHead>
                                <TableHead>{getEnvironmentBadge(leftEnvironment)}</TableHead>
                                <TableHead>{getEnvironmentBadge(rightEnvironment)}</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Impact</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {configurationDifferences.map((diff, index) => (
                                <TableRow key={index}>
                                  <TableCell className="font-medium">{diff.category}</TableCell>
                                  <TableCell>{diff.item}</TableCell>
                                  <TableCell>{diff.leftValue}</TableCell>
                                  <TableCell>{diff.rightValue}</TableCell>
                                  <TableCell>{getStatusBadge(diff.status)}</TableCell>
                                  <TableCell className={getImpactColor(diff.impact)}>
                                    {diff.impact.toUpperCase()}
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="application">
                    <Card>
                      <CardHeader>
                        <CardTitle>Application Differences</CardTitle>
                        <CardDescription>
                          Compare application versions, features, and dependencies
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="overflow-x-auto">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Category</TableHead>
                                <TableHead>Item</TableHead>
                                <TableHead>{getEnvironmentBadge(leftEnvironment)}</TableHead>
                                <TableHead>{getEnvironmentBadge(rightEnvironment)}</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Impact</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {applicationDifferences.map((diff, index) => (
                                <TableRow key={index}>
                                  <TableCell className="font-medium">{diff.category}</TableCell>
                                  <TableCell>{diff.item}</TableCell>
                                  <TableCell>{diff.leftValue}</TableCell>
                                  <TableCell>{diff.rightValue}</TableCell>
                                  <TableCell>{getStatusBadge(diff.status)}</TableCell>
                                  <TableCell className={getImpactColor(diff.impact)}>
                                    {diff.impact.toUpperCase()}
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

export default EnvironmentCompare;