import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Play, Pause, Square, RefreshCw, AlertTriangle, CheckCircle, Clock, Search, Filter, Eye, MoreHorizontal, X } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdonw-menu';
import InteractiveTitle from '@/components/InteractiveTitle';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';

const JobTracking = () => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showFailedAlert, setShowFailedAlert] = useState(true);

  // Sample job data
  const jobs = [
    { 
      id: 1, 
      name: 'Daily Data Backup', 
      status: 'running', 
      progress: 45, 
      startTime: '2024-01-15 02:00:00',
      duration: '00:23:45',
      type: 'Backup',
      lastRun: '2024-01-15 02:00:00',
      nextRun: '2024-01-16 02:00:00'
    },
    { 
      id: 2, 
      name: 'Email Campaign Processor', 
      status: 'failed', 
      progress: 0, 
      startTime: '2024-01-15 08:30:00',
      duration: '00:05:23',
      type: 'Email',
      lastRun: '2024-01-15 08:30:00',
      nextRun: '2024-01-15 12:30:00',
      error: 'SMTP connection timeout'
    },
    { 
      id: 3, 
      name: 'Report Generation', 
      status: 'completed', 
      progress: 100, 
      startTime: '2024-01-15 06:00:00',
      duration: '00:15:32',
      type: 'Report',
      lastRun: '2024-01-15 06:00:00',
      nextRun: '2024-01-16 06:00:00'
    },
    { 
      id: 4, 
      name: 'Database Cleanup', 
      status: 'pending', 
      progress: 0, 
      startTime: '-',
      duration: '-',
      type: 'Maintenance',
      lastRun: '2024-01-14 23:00:00',
      nextRun: '2024-01-15 23:00:00'
    },
    { 
      id: 5, 
      name: 'File Sync Service', 
      status: 'paused', 
      progress: 0, 
      startTime: '-',
      duration: '-',
      type: 'Sync',
      lastRun: '2024-01-15 10:15:00',
      nextRun: 'Manual'
    }
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      'running': { color: 'bg-blue-100 text-blue-800', icon: <Clock className="w-3 h-3 mr-1" /> },
      'completed': { color: 'bg-green-100 text-green-800', icon: <CheckCircle className="w-3 h-3 mr-1" /> },
      'failed': { color: 'bg-red-100 text-red-800', icon: <AlertTriangle className="w-3 h-3 mr-1" /> },
      'pending': { color: 'bg-yellow-100 text-yellow-800', icon: <Clock className="w-3 h-3 mr-1" /> },
      'paused': { color: 'bg-gray-100 text-gray-800', icon: <Pause className="w-3 h-3 mr-1" /> },
    };
    
    const variant = variants[status as keyof typeof variants] || variants['pending'];
    
    return (
      <Badge className={variant.color}>
        {variant.icon}
        {status}
      </Badge>
    );
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const failedJobs = jobs.filter(job => job.status === 'failed');

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="flex-1 p-4 sm:p-6 pt-20 sm:pt-24 overflow-y-auto">
          <div className="max-w-8xl mx-auto">
            <InteractiveTitle
              icon={RefreshCw}
              title="Job Tracking"
              subtitle="Monitor and manage background job execution"
              iconColor="text-green-600"
              iconBg="bg-green-50"
            />

            {/* Failed Jobs Alert */}
            {showFailedAlert && failedJobs.length > 0 && (
              <Alert className="mb-6 border-red-200 bg-red-50">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                <div className="flex justify-between items-start">
                  <AlertDescription className="text-red-800">
                    <strong>{failedJobs.length} job(s) failed.</strong> Click to view details and retry.
                    <div className="mt-2">
                      {failedJobs.map(job => (
                        <div key={job.id} className="text-sm">
                          • {job.name}: {job.error}
                        </div>
                      ))}
                    </div>
                  </AlertDescription>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowFailedAlert(false)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </Alert>
            )}

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Jobs</p>
                      <p className="text-2xl font-bold">{jobs.length}</p>
                    </div>
                    <RefreshCw className="w-8 h-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Running</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {jobs.filter(j => j.status === 'running').length}
                      </p>
                    </div>
                    <Play className="w-8 h-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Failed</p>
                      <p className="text-2xl font-bold text-red-600">
                        {jobs.filter(j => j.status === 'failed').length}
                      </p>
                    </div>
                    <AlertTriangle className="w-8 h-8 text-red-500" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Completed</p>
                      <p className="text-2xl font-bold text-green-600">
                        {jobs.filter(j => j.status === 'completed').length}
                      </p>
                    </div>
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search jobs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="running">Running</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Jobs Table */}
            <Card>
              <CardHeader>
                <CardTitle>Job Status</CardTitle>
                <CardDescription>
                  Real-time monitoring of background jobs and processes
                </CardDescription>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="min-w-[200px]">Job Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>Last Run</TableHead>
                      <TableHead>Next Run</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredJobs.map((job) => (
                      <TableRow key={job.id} className="hover:bg-gray-50">
                        <TableCell className="font-medium">{job.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{job.type}</Badge>
                        </TableCell>
                        <TableCell>{getStatusBadge(job.status)}</TableCell>
                        <TableCell>
                          {job.status === 'running' ? (
                            <div className="space-y-1">
                              <Progress value={job.progress} className="w-20" />
                              <div className="text-xs text-gray-500">{job.progress}%</div>
                            </div>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </TableCell>
                        <TableCell className="text-sm">{job.duration}</TableCell>
                        <TableCell className="text-sm">{job.lastRun}</TableCell>
                        <TableCell className="text-sm">{job.nextRun}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="mr-2 h-4 w-4" />
                                View Details
                              </DropdownMenuItem>
                              {job.status === 'failed' && (
                                <DropdownMenuItem>
                                  <RefreshCw className="mr-2 h-4 w-4" />
                                  Retry Job
                                </DropdownMenuItem>
                              )}
                              {job.status === 'running' && (
                                <DropdownMenuItem>
                                  <Pause className="mr-2 h-4 w-4" />
                                  Pause Job
                                </DropdownMenuItem>
                              )}
                              {job.status === 'paused' && (
                                <DropdownMenuItem>
                                  <Play className="mr-2 h-4 w-4" />
                                  Resume Job
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem className="text-red-600">
                                <Square className="mr-2 h-4 w-4" />
                                Stop Job
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default JobTracking;