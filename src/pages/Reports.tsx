
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BarChart3, Download, Users, Calendar, DollarSign, TrendingUp, ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CustomChat from '@/components/CustomChat';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

const Reports = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleDownloadReport = (reportType: string) => {
    toast({
      title: "Report Generated",
      description: `${reportType} report has been downloaded successfully.`,
    });
  };

  const reports = [
    {
      title: "Member Analytics",
      description: "Comprehensive member statistics and trends",
      icon: Users,
      data: {
        "Total Members": 248,
        "New This Month": 32,
        "Active Members": 186,
        "Growth Rate": "+12%"
      },
      type: "Member Report"
    },
    {
      title: "Class Performance",
      description: "Class attendance and booking statistics",
      icon: Calendar,
      data: {
        "Total Classes": 42,
        "Average Attendance": "85%",
        "Most Popular": "Morning HIIT",
        "Capacity Utilization": "78%"
      },
      type: "Class Report"
    },
    {
      title: "Revenue Report",
      description: "Financial performance and payment tracking",
      icon: DollarSign,
      data: {
        "Monthly Revenue": "$12,450",
        "YTD Revenue": "$142,380",
        "Average per Member": "$67",
        "Growth": "+15%"
      },
      type: "Financial Report"
    },
    {
      title: "Trainer Performance",
      description: "Trainer statistics and member feedback",
      icon: TrendingUp,
      data: {
        "Active Trainers": 8,
        "Avg Rating": "4.8/5",
        "Total Sessions": 156,
        "Member Satisfaction": "94%"
      },
      type: "Trainer Report"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <Header />
      
      <div className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-6xl mx-auto">
          <Button 
            variant="outline" 
            onClick={() => navigate(-1)}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>

          <div className="mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Reports & Analytics
            </h1>
            <p className="text-muted-foreground text-lg mt-2">
              Generate and download comprehensive reports for your gym operations
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {reports.map((report, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <report.icon className="h-6 w-6 text-primary" />
                    {report.title}
                  </CardTitle>
                  <CardDescription>{report.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {Object.entries(report.data).map(([key, value]) => (
                      <div key={key} className="space-y-1">
                        <p className="text-sm font-medium text-muted-foreground">{key}</p>
                        <p className="text-lg font-bold">{value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">{report.type}</Badge>
                    <Button 
                      onClick={() => handleDownloadReport(report.type)}
                      size="sm"
                      className="bg-primary hover:bg-primary/90"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-6 w-6 text-primary" />
                Custom Report Generator
              </CardTitle>
              <CardDescription>
                Generate custom reports with specific date ranges and filters
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Start Date</label>
                  <input 
                    type="date" 
                    className="w-full px-3 py-2 border border-border rounded-md"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">End Date</label>
                  <input 
                    type="date" 
                    className="w-full px-3 py-2 border border-border rounded-md"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Report Type</label>
                  <select className="w-full px-3 py-2 border border-border rounded-md">
                    <option>All Data</option>
                    <option>Members Only</option>
                    <option>Classes Only</option>
                    <option>Revenue Only</option>
                  </select>
                </div>
              </div>
              <Button 
                onClick={() => handleDownloadReport("Custom Report")}
                className="w-full md:w-auto"
              >
                <Download className="h-4 w-4 mr-2" />
                Generate Custom Report
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
      <CustomChat />
    </div>
  );
};

export default Reports;
