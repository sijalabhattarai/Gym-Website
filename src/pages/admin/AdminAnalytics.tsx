import { AdminLayout } from '@/components/admin/AdminLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, Users, Calendar, TrendingUp, BarChart3 } from 'lucide-react';

const AdminAnalytics = () => {
  const analyticsData = [
    { title: "Member Retention", value: "92%", change: "+3%", color: "text-green-600" },
    { title: "Class Attendance", value: "85%", change: "+5%", color: "text-blue-600" },
    { title: "Peak Hours", value: "6-8 PM", change: "Evening", color: "text-purple-600" },
    { title: "Popular Classes", value: "HIIT", change: "Top Choice", color: "text-orange-600" }
  ];

  const weeklyData = [
    { day: "Mon", attendance: 75, classes: 8 },
    { day: "Tue", attendance: 82, classes: 9 },
    { day: "Wed", attendance: 78, classes: 8 },
    { day: "Thu", attendance: 85, classes: 10 },
    { day: "Fri", attendance: 90, classes: 12 },
    { day: "Sat", attendance: 95, classes: 15 },
    { day: "Sun", attendance: 65, classes: 6 }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <Activity className="h-6 w-6 text-primary" />
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
        </div>
        <p className="text-muted-foreground">Comprehensive analytics and performance insights</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {analyticsData.map((metric, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
                  <p className="text-3xl font-bold">{metric.value}</p>
                  <p className={`text-sm ${metric.color} flex items-center gap-1`}>
                    <TrendingUp className="h-3 w-3" />
                    {metric.change}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Weekly Attendance
              </CardTitle>
              <CardDescription>Class attendance patterns throughout the week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {weeklyData.map((day, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="w-12 text-sm font-medium">{day.day}</span>
                      <div className="flex-1 bg-muted rounded-full h-2 w-32">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all duration-500" 
                          style={{ width: `${day.attendance}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">{day.attendance}%</p>
                      <p className="text-xs text-muted-foreground">{day.classes} classes</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Member Insights
              </CardTitle>
              <CardDescription>Key member statistics and trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">New Memberships</span>
                    <span className="text-sm font-bold">32 this month</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Active Members</span>
                    <span className="text-sm font-bold">186 of 248</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Class Bookings</span>
                    <span className="text-sm font-bold">124 this week</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminAnalytics;
