import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Progress } from '@/components/ui/progress';
import { Mail, Send, Clock, CheckCircle, XCircle, Eye, Download, Search, Filter, Calendar as CalendarIcon, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import InteractiveTitle from '@/components/InteractiveTitle';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';

const EmailTracking = () => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [date, setDate] = React.useState<Date>();

  // Sample email campaign data
  const emailCampaigns = [
    {
      id: 1,
      name: 'Daily Report - Production Issues',
      type: 'Automated',
      status: 'sent',
      recipients: 25,
      sent: 25,
      delivered: 23,
      opened: 18,
      clicked: 7,
      bounced: 2,
      sentTime: '2024-01-15 08:00:00',
      subject: 'Daily Production Status Report',
      template: 'Daily Report Template'
    },
    {
      id: 2,
      name: 'Weekly System Health Check',
      type: 'Scheduled',
      status: 'sending',
      recipients: 15,
      sent: 10,
      delivered: 9,
      opened: 0,
      clicked: 0,
      bounced: 1,
      sentTime: '2024-01-15 09:30:00',
      subject: 'Weekly System Health Report',
      template: 'Health Check Template'
    },
    {
      id: 3,
      name: 'Failed Job Alert - ETL Process',
      type: 'Alert',
      status: 'failed',
      recipients: 8,
      sent: 0,
      delivered: 0,
      opened: 0,
      clicked: 0,
      bounced: 0,
      sentTime: '2024-01-15 10:15:00',
      subject: 'URGENT: ETL Process Failed',
      template: 'Alert Template',
      error: 'SMTP server connection timeout'
    },
    {
      id: 4,
      name: 'Monthly Performance Summary',
      type: 'Report',
      status: 'scheduled',
      recipients: 35,
      sent: 0,
      delivered: 0,
      opened: 0,
      clicked: 0,
      bounced: 0,
      sentTime: '2024-01-16 07:00:00',
      subject: 'Monthly Performance Summary - January 2024',
      template: 'Monthly Report Template'
    }
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      'sent': { color: 'bg-green-100 text-green-800', icon: <CheckCircle className="w-3 h-3 mr-1" /> },
      'sending': { color: 'bg-blue-100 text-blue-800', icon: <Send className="w-3 h-3 mr-1" /> },
      'failed': { color: 'bg-red-100 text-red-800', icon: <XCircle className="w-3 h-3 mr-1" /> },
      'scheduled': { color: 'bg-yellow-100 text-yellow-800', icon: <Clock className="w-3 h-3 mr-1" /> },
    };
    
    const variant = variants[status as keyof typeof variants] || variants['scheduled'];
    
    return (
      <Badge className={variant.color}>
        {variant.icon}
        {status}
      </Badge>
    );
  };

  const getDeliveryRate = (delivered: number, sent: number) => {
    if (sent === 0) return 0;
    return Math.round((delivered / sent) * 100);
  };

  const getOpenRate = (opened: number, delivered: number) => {
    if (delivered === 0) return 0;
    return Math.round((opened / delivered) * 100);
  };

  const filteredCampaigns = emailCampaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || campaign.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="flex-1 p-4 sm:p-6 pt-20 sm:pt-24 overflow-y-auto">
          <div className="max-w-8xl mx-auto">
            <InteractiveTitle
              icon={Mail}
              title="Email Tracking"
              subtitle="Monitor automated email campaigns and job notifications"
              iconColor="text-purple-600"
              iconBg="bg-purple-50"
            />

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Campaigns</p>
                      <p className="text-2xl font-bold">{emailCampaigns.length}</p>
                    </div>
                    <Mail className="w-8 h-8 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Recipients</p>
                      <p className="text-2xl font-bold">
                        {emailCampaigns.reduce((sum, campaign) => sum + campaign.recipients, 0)}
                      </p>
                    </div>
                    <Send className="w-8 h-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Delivery Rate</p>
                      <p className="text-2xl font-bold text-green-600">94%</p>
                    </div>
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Open Rate</p>
                      <p className="text-2xl font-bold text-orange-600">72%</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-orange-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search campaigns or subjects..."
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
                  <SelectItem value="sent">Sent</SelectItem>
                  <SelectItem value="sending">Sending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                </SelectContent>
              </Select>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full sm:w-[240px] justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                    className="p-3 pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Email Campaigns Table */}
            <Card>
              <CardHeader>
                <CardTitle>Email Campaign Tracking</CardTitle>
                <CardDescription>
                  Monitor the performance of automated emails and job notifications
                </CardDescription>
              </CardHeader>
              <CardContent className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="min-w-[250px]">Campaign</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Recipients</TableHead>
                      <TableHead>Delivery Rate</TableHead>
                      <TableHead>Open Rate</TableHead>
                      <TableHead>Sent Time</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCampaigns.map((campaign) => (
                      <TableRow key={campaign.id} className="hover:bg-gray-50">
                        <TableCell>
                          <div>
                            <div className="font-medium">{campaign.name}</div>
                            <div className="text-sm text-gray-500">{campaign.subject}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{campaign.type}</Badge>
                        </TableCell>
                        <TableCell>{getStatusBadge(campaign.status)}</TableCell>
                        <TableCell>{campaign.recipients}</TableCell>
                        <TableCell>
                          {campaign.sent > 0 ? (
                            <div className="flex items-center space-x-2">
                              <Progress 
                                value={getDeliveryRate(campaign.delivered, campaign.sent)} 
                                className="w-16" 
                              />
                              <span className="text-sm">{getDeliveryRate(campaign.delivered, campaign.sent)}%</span>
                            </div>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {campaign.delivered > 0 ? (
                            <div className="flex items-center space-x-2">
                              <Progress 
                                value={getOpenRate(campaign.opened, campaign.delivered)} 
                                className="w-16" 
                              />
                              <span className="text-sm">{getOpenRate(campaign.opened, campaign.delivered)}%</span>
                            </div>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </TableCell>
                        <TableCell className="text-sm">{campaign.sentTime}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end space-x-2">
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Detailed Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Campaign Performance</CardTitle>
                  <CardDescription>Detailed metrics for recent campaigns</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {filteredCampaigns.slice(0, 3).map((campaign) => (
                      <div key={campaign.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">{campaign.name}</p>
                          <p className="text-sm text-gray-500">{campaign.type}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">
                            {campaign.opened}/{campaign.delivered} opened
                          </p>
                          <p className="text-xs text-gray-500">
                            {campaign.delivered > 0 ? getOpenRate(campaign.opened, campaign.delivered) : 0}% open rate
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Latest email sending activity</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Daily Report sent successfully</p>
                        <p className="text-xs text-gray-500">2 minutes ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Weekly Health Check in progress</p>
                        <p className="text-xs text-gray-500">10 minutes ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">ETL Alert failed to send</p>
                        <p className="text-xs text-gray-500">15 minutes ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Monthly Report scheduled</p>
                        <p className="text-xs text-gray-500">1 hour ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default EmailTracking;