import { useState } from "react";
import { TrendingUp, Users, DollarSign, Download, Plus, Settings, BarChart3, Eye, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

interface Campaign {
  id: string;
  name: string;
  goal: number;
  raised: number;
  progress: number;
  donors: number;
  status: "Active" | "Completed" | "Paused";
  created: string;
  description: string;
}

interface Donation {
  id: string;
  campaign: string;
  amount: string;
  donor: string;
  timestamp: string;
  status: "Confirmed" | "Pending";
}

const AdminDashboard = () => {
  const [selectedCampaign, setSelectedCampaign] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  // Mock data
  const stats = [
    {
      title: "Total Donations",
      value: "$127,450",
      change: "+12.5%",
      icon: DollarSign,
      color: "text-green-600",
    },
    {
      title: "Active Campaigns",
      value: "8",
      change: "+2",
      icon: TrendingUp,
      color: "text-primary",
    },
    {
      title: "Total Donors",
      value: "234",
      change: "+18",
      icon: Users,
      color: "text-trust",
    },
    {
      title: "Success Rate",
      value: "94%",
      change: "+2.1%",
      icon: BarChart3,
      color: "text-green-600",
    },
  ];

  const campaigns: Campaign[] = [
    {
      id: "clean-water",
      name: "Clean Water Initiative",
      goal: 50,
      raised: 32.5,
      progress: 65,
      donors: 45,
      status: "Active",
      created: "2024-01-01",
      description: "Providing clean water access to rural communities",
    },
    {
      id: "education",
      name: "Education for All",
      goal: 25,
      raised: 18.2,
      progress: 73,
      donors: 28,
      status: "Active",
      created: "2024-01-05",
      description: "Building schools and providing educational resources",
    },
    {
      id: "healthcare",
      name: "Rural Healthcare",
      goal: 100,
      raised: 67.8,
      progress: 68,
      donors: 89,
      status: "Active",
      created: "2023-12-15",
      description: "Mobile health clinics for remote areas",
    },
    {
      id: "emergency",
      name: "Emergency Relief",
      goal: 75,
      raised: 23.1,
      progress: 31,
      donors: 34,
      status: "Active",
      created: "2024-01-10",
      description: "Disaster response and emergency aid",
    },
  ];

  const recentDonations: Donation[] = [
    {
      id: "0xabc123...def456",
      campaign: "Clean Water Initiative",
      amount: "0.5 ETH",
      donor: "0x1234...5678",
      timestamp: "2 hours ago",
      status: "Confirmed",
    },
    {
      id: "0x789xyz...123abc",
      campaign: "Education for All",
      amount: "0.25 ETH",
      donor: "0x9876...4321",
      timestamp: "4 hours ago",
      status: "Confirmed",
    },
    {
      id: "0x456def...789ghi",
      campaign: "Rural Healthcare",
      amount: "1.0 ETH",
      donor: "0x5555...9999",
      timestamp: "6 hours ago",
      status: "Pending",
    },
  ];

  const handleWithdrawFunds = async (campaignId: string, campaignName: string) => {
    setIsLoading(true);
    setSelectedCampaign(campaignId);
    
    try {
      // Simulate withdrawal process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Withdrawal Initiated",
        description: `Funds from "${campaignName}" are being processed. You'll receive confirmation shortly.`,
      });
    } catch (error) {
      toast({
        title: "Withdrawal Failed",
        description: "Unable to process withdrawal. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
      setSelectedCampaign(null);
    }
  };

  const handleCreateCampaign = () => {
    toast({
      title: "Feature Coming Soon",
      description: "Campaign creation interface will be available in the next update.",
    });
  };

  const handleExportData = () => {
    const csvData = campaigns.map(campaign => ({
      Name: campaign.name,
      Goal: `${campaign.goal} ETH`,
      Raised: `${campaign.raised} ETH`,
      Progress: `${campaign.progress}%`,
      Donors: campaign.donors,
      Status: campaign.status,
      Created: campaign.created,
    }));

    const csv = [
      Object.keys(csvData[0]).join(','),
      ...csvData.map(row => Object.values(row).join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'campaigns-report.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Report Downloaded",
      description: "Campaign data has been exported to CSV.",
    });
  };

  const handleViewCampaign = (campaignId: string) => {
    toast({
      title: "Campaign Details",
      description: `Detailed view for campaign ${campaignId} would open here.`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "Completed":
        return "bg-blue-100 text-blue-800";
      case "Paused":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getDonationStatusColor = (status: string) => {
    return status === "Confirmed" 
      ? "bg-green-100 text-green-800" 
      : "bg-yellow-100 text-yellow-800";
  };

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">NGO Dashboard</h1>
            <p className="text-muted-foreground">
              Manage your campaigns and track donation progress
            </p>
          </div>
          <div className="flex gap-3 mt-4 sm:mt-0">
            <Button variant="outline" onClick={() => toast({ title: "Settings", description: "Settings panel would open here." })}>
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
            <Button className="btn-gradient" onClick={handleCreateCampaign}>
              <Plus className="w-4 h-4 mr-2" />
              New Campaign
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title} className="feature-card">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className={`text-sm ${stat.color}`}>{stat.change}</p>
                    </div>
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Campaigns Management */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="hero-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Campaign Management</CardTitle>
                  <Button variant="outline" size="sm" onClick={handleExportData}>
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {campaigns.map((campaign) => (
                    <div key={campaign.id} className="border border-border/50 rounded-lg p-4 hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold">{campaign.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            Created: {campaign.created} • {campaign.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(campaign.status)}>{campaign.status}</Badge>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleViewCampaign(campaign.id)}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleWithdrawFunds(campaign.id, campaign.name)}
                            disabled={isLoading && selectedCampaign === campaign.id}
                          >
                            {isLoading && selectedCampaign === campaign.id ? "Processing..." : "Withdraw"}
                          </Button>
                        </div>
                      </div>
                      
                      <div className="grid sm:grid-cols-3 gap-4 mb-3">
                        <div>
                          <p className="text-sm text-muted-foreground">Progress</p>
                          <p className="font-semibold">{campaign.progress}%</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Raised / Goal</p>
                          <p className="font-semibold">{campaign.raised} / {campaign.goal} ETH</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Donors</p>
                          <p className="font-semibold">{campaign.donors}</p>
                        </div>
                      </div>

                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-gradient-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${campaign.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Donations */}
            <Card className="feature-card">
              <CardHeader>
                <CardTitle className="text-lg">Recent Donations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentDonations.map((donation) => (
                    <div key={donation.id} className="p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-sm">{donation.campaign}</p>
                        <Badge className={getDonationStatusColor(donation.status)}>
                          {donation.status}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-primary">{donation.amount}</p>
                          <p className="text-xs text-muted-foreground">{donation.timestamp}</p>
                        </div>
                        <p className="text-xs text-muted-foreground font-mono">
                          {donation.donor}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="feature-card">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full btn-gradient" onClick={handleCreateCampaign}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Campaign
                </Button>
                <Button variant="outline" className="w-full" onClick={handleExportData}>
                  <Download className="w-4 h-4 mr-2" />
                  Download Report
                </Button>
                <Button variant="outline" className="w-full" onClick={() => toast({ title: "Donor Management", description: "Donor management interface coming soon." })}>
                  <Users className="w-4 h-4 mr-2" />
                  Manage Donors
                </Button>
              </CardContent>
            </Card>

            {/* Blockchain Status */}
            <Card className="feature-card">
              <CardContent className="p-6">
                <div className="trust-badge w-full justify-center mb-4">
                  <TrendingUp className="w-4 h-4" />
                  Blockchain Status
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Network:</span>
                    <span className="font-medium">Ethereum Mainnet</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Gas Price:</span>
                    <span className="font-medium">25 Gwei</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Last Block:</span>
                    <span className="font-medium">#18847291</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Status:</span>
                    <span className="font-medium text-green-600">Online</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;