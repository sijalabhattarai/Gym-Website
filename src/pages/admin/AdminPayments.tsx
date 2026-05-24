
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { CreditCard, DollarSign, TrendingUp, Search, Filter, Download } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { AdminBackButton } from '@/components/admin/AdminBackButton';
import { useState } from 'react';

const AdminPayments = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Mock payment data
  const payments = [
    {
      id: '1',
      member_name: 'John Doe',
      member_email: 'john@example.com',
      amount: 99.99,
      currency: 'USD',
      description: 'Premium Monthly Membership',
      payment_method: 'Credit Card',
      status: 'completed',
      payment_date: '2024-01-15T10:30:00Z',
      transaction_id: 'txn_1234567890'
    },
    {
      id: '2',
      member_name: 'Sarah Smith',
      member_email: 'sarah@example.com',
      amount: 49.99,
      currency: 'USD',
      description: 'Basic Monthly Membership',
      payment_method: 'Credit Card',
      status: 'completed',
      payment_date: '2024-01-14T15:45:00Z',
      transaction_id: 'txn_0987654321'
    },
    {
      id: '3',
      member_name: 'Mike Johnson',
      member_email: 'mike@example.com',
      amount: 199.99,
      currency: 'USD',
      description: 'Family Annual Membership',
      payment_method: 'Bank Transfer',
      status: 'pending',
      payment_date: '2024-01-16T09:20:00Z',
      transaction_id: 'txn_1122334455'
    },
    {
      id: '4',
      member_name: 'Emma Wilson',
      member_email: 'emma@example.com',
      amount: 79.99,
      currency: 'USD',
      description: 'Premium Monthly Membership',
      payment_method: 'Credit Card',
      status: 'failed',
      payment_date: '2024-01-13T14:15:00Z',
      transaction_id: 'txn_5566778899'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'cancelled': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredPayments = payments.filter(payment =>
    payment.member_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.member_email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalRevenue = payments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);

  const pendingAmount = payments
    .filter(p => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <AdminBackButton />
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CreditCard className="h-6 w-6 text-primary" />
            <h1 className="text-3xl font-bold">Payment Management</h1>
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
        
        <p className="text-muted-foreground">Track and manage all payment transactions</p>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <DollarSign className="h-8 w-8 text-green-600" />
                <div>
                  <div className="text-2xl font-bold text-green-600">${totalRevenue.toFixed(2)}</div>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold text-blue-600">${pendingAmount.toFixed(2)}</div>
                  <p className="text-sm text-muted-foreground">Pending Amount</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <CreditCard className="h-8 w-8 text-purple-600" />
                <div>
                  <div className="text-2xl font-bold text-purple-600">{payments.length}</div>
                  <p className="text-sm text-muted-foreground">Total Transactions</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search payments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
        </div>

        {/* Payments Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Payments</CardTitle>
            <CardDescription>Track all payment transactions and their status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredPayments.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <CreditCard className="h-4 w-4" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{payment.member_name}</h3>
                        <Badge className={getStatusColor(payment.status)}>
                          {payment.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{payment.member_email}</p>
                      <p className="text-sm font-medium">{payment.description}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>{payment.payment_method}</span>
                        <span>{formatDate(payment.payment_date)}</span>
                        <span>ID: {payment.transaction_id}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold">
                      ${payment.amount.toFixed(2)}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {payment.currency}
                    </div>
                  </div>
                </div>
              ))}
              
              {filteredPayments.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No payments found matching your search.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminPayments;
