import { useState } from "react";
import { Wallet, Shield, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const DonationPage = () => {
  const [amount, setAmount] = useState("");
  const [campaign, setCampaign] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  const { toast } = useToast();

  const campaigns = [
    { id: "clean-water", name: "Clean Water Initiative", goal: "50 ETH", raised: "32 ETH" },
    { id: "education", name: "Education for All", goal: "25 ETH", raised: "18 ETH" },
    { id: "healthcare", name: "Rural Healthcare", goal: "100 ETH", raised: "67 ETH" },
    { id: "emergency", name: "Emergency Relief", goal: "75 ETH", raised: "23 ETH" },
  ];

  const connectWallet = async () => {
    // Mock wallet connection
    try {
      setIsConnected(true);
      setWalletAddress("0x1234...5678");
      toast({
        title: "Wallet Connected",
        description: "Your MetaMask wallet has been connected successfully.",
      });
    } catch (error) {
      toast({
        title: "Connection Failed",
        description: "Please make sure MetaMask is installed and unlocked.",
        variant: "destructive",
      });
    }
  };

  const handleDonate = () => {
    if (!isConnected) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet first.",
        variant: "destructive",
      });
      return;
    }

    if (!amount || !campaign) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    // Mock donation process
    toast({
      title: "Donation Submitted",
      description: "Your donation is being processed on the blockchain.",
    });
  };

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Make a Donation</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Support causes you care about with transparent, blockchain-verified donations.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Donation Form */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="hero-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-trust" />
                  Secure Donation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Amount Input */}
                <div className="space-y-2">
                  <Label htmlFor="amount" className="text-base font-medium">
                    Donation Amount (ETH)
                  </Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0.1"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="text-lg h-12"
                  />
                  <p className="text-sm text-muted-foreground">
                    Minimum donation: 0.01 ETH (~$25)
                  </p>
                </div>

                {/* Campaign Selection */}
                <div className="space-y-2">
                  <Label className="text-base font-medium">Select Campaign</Label>
                  <Select value={campaign} onValueChange={setCampaign}>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Choose a campaign to support" />
                    </SelectTrigger>
                    <SelectContent>
                      {campaigns.map((camp) => (
                        <SelectItem key={camp.id} value={camp.id}>
                          <div className="flex justify-between items-center w-full">
                            <span>{camp.name}</span>
                            <span className="text-sm text-muted-foreground ml-2">
                              {camp.raised} / {camp.goal}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Wallet Connection */}
                <div className="space-y-4">
                  <Label className="text-base font-medium">Wallet Connection</Label>
                  {!isConnected ? (
                    <Button
                      onClick={connectWallet}
                      variant="outline"
                      className="w-full h-12 border-2 border-trust/20 hover:border-trust hover:bg-trust/5"
                    >
                      <Wallet className="w-5 h-5 mr-2" />
                      Connect MetaMask Wallet
                    </Button>
                  ) : (
                    <div className="flex items-center gap-3 p-4 bg-trust-light rounded-lg">
                      <CheckCircle className="w-5 h-5 text-trust" />
                      <div>
                        <p className="font-medium text-trust">Wallet Connected</p>
                        <p className="text-sm text-trust/80">{walletAddress}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Donate Button */}
                <Button
                  onClick={handleDonate}
                  className="btn-gradient w-full h-12 text-lg"
                  disabled={!isConnected || !amount || !campaign}
                >
                  Donate {amount} ETH
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Security Info */}
            <Card className="feature-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-trust/10 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-trust" />
                  </div>
                  <h3 className="font-semibold">Blockchain Security</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-trust mt-0.5 flex-shrink-0" />
                    Your donation is stored on Ethereum
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-trust mt-0.5 flex-shrink-0" />
                    100% transparent and traceable
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-trust mt-0.5 flex-shrink-0" />
                    Smart contract verified
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Campaign Progress */}
            {campaign && (
              <Card className="feature-card">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Campaign Progress</h3>
                  {(() => {
                    const selectedCampaign = campaigns.find(c => c.id === campaign);
                    if (!selectedCampaign) return null;
                    
                    const raised = parseFloat(selectedCampaign.raised);
                    const goal = parseFloat(selectedCampaign.goal);
                    const progress = (raised / goal) * 100;
                    
                    return (
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span>Raised: {selectedCampaign.raised}</span>
                          <span>Goal: {selectedCampaign.goal}</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className="bg-gradient-primary h-2 rounded-full transition-all duration-300"
                            style={{ width: `${Math.min(progress, 100)}%` }}
                          />
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {progress.toFixed(1)}% of goal reached
                        </p>
                      </div>
                    );
                  })()}
                </CardContent>
              </Card>
            )}

            {/* Donation Tips */}
            <Card className="feature-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <AlertCircle className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold">Donation Tips</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Gas fees apply for blockchain transactions</li>
                  <li>• Donations are final and cannot be refunded</li>
                  <li>• You'll receive a transaction hash for tracking</li>
                  <li>• Consider network congestion for timing</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationPage;