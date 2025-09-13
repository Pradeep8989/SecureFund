import { useState } from "react";
import { Wallet, Shield, CheckCircle, AlertCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface Campaign {
  id: string;
  name: string;
  goal: string;
  raised: string;
  description: string;
  progress: number;
}

const DonationPage = () => {
  const [amount, setAmount] = useState("");
  const [campaign, setCampaign] = useState("");
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const campaigns: Campaign[] = [
    { 
      id: "clean-water", 
      name: "Clean Water Initiative", 
      goal: "50", 
      raised: "32", 
      description: "Providing clean water access to rural communities",
      progress: 64
    },
    { 
      id: "education", 
      name: "Education for All", 
      goal: "25", 
      raised: "18", 
      description: "Building schools and providing educational resources",
      progress: 72
    },
    { 
      id: "healthcare", 
      name: "Rural Healthcare", 
      goal: "100", 
      raised: "67", 
      description: "Mobile health clinics for remote areas",
      progress: 67
    },
    { 
      id: "emergency", 
      name: "Emergency Relief", 
      goal: "75", 
      raised: "23", 
      description: "Disaster response and emergency aid",
      progress: 31
    },
  ];

  const selectedCampaign = campaigns.find(c => c.id === campaign);

  const connectWallet = async () => {
    setIsLoading(true);
    try {
      // Simulate wallet connection
      await new Promise(resolve => setTimeout(resolve, 1500));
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
    } finally {
      setIsLoading(false);
    }
  };

  const disconnectWallet = () => {
    setIsConnected(false);
    setWalletAddress("");
    toast({
      title: "Wallet Disconnected",
      description: "Your wallet has been disconnected.",
    });
  };

  const handleDonate = async () => {
    if (!isConnected) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet first.",
        variant: "destructive",
      });
      return;
    }

    if (!amount || parseFloat(amount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid donation amount.",
        variant: "destructive",
      });
      return;
    }

    if (!campaign) {
      toast({
        title: "No Campaign Selected",
        description: "Please select a campaign to support.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      // Simulate donation process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const transactionId = `0x${Math.random().toString(16).substring(2, 10)}...${Math.random().toString(16).substring(2, 10)}`;
      
      toast({
        title: "Donation Successful!",
        description: `Your donation of ${amount} ETH has been submitted. Transaction ID: ${transactionId}`,
      });

      // Reset form
      setAmount("");
      setCampaign("");
    } catch (error) {
      toast({
        title: "Donation Failed",
        description: "There was an error processing your donation. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAmountChange = (value: string) => {
    // Only allow valid numbers with up to 6 decimal places
    if (value === "" || /^\d*\.?\d{0,6}$/.test(value)) {
      setAmount(value);
    }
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
                    type="text"
                    placeholder="0.1"
                    value={amount}
                    onChange={(e) => handleAmountChange(e.target.value)}
                    className="text-lg h-12"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Minimum donation: 0.01 ETH (~$25)</span>
                    {amount && (
                      <span>≈ ${(parseFloat(amount) * 2500).toLocaleString()}</span>
                    )}
                  </div>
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
                          <div className="w-full">
                            <div className="flex justify-between items-center">
                              <span className="font-medium">{camp.name}</span>
                              <span className="text-sm text-muted-foreground ml-4">
                                {camp.raised} / {camp.goal} ETH
                              </span>
                            </div>
                            <div className="text-sm text-muted-foreground mt-1">
                              {camp.description}
                            </div>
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
                      disabled={isLoading}
                    >
                      <Wallet className="w-5 h-5 mr-2" />
                      {isLoading ? "Connecting..." : "Connect MetaMask Wallet"}
                    </Button>
                  ) : (
                    <div className="flex items-center justify-between p-4 bg-trust-light rounded-lg">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-trust" />
                        <div>
                          <p className="font-medium text-trust">Wallet Connected</p>
                          <p className="text-sm text-trust/80">{walletAddress}</p>
                        </div>
                      </div>
                      <Button
                        onClick={disconnectWallet}
                        variant="outline"
                        size="sm"
                      >
                        Disconnect
                      </Button>
                    </div>
                  )}
                </div>

                {/* Donate Button */}
                <Button
                  onClick={handleDonate}
                  className="btn-gradient w-full h-12 text-lg"
                  disabled={!isConnected || !amount || !campaign || isLoading}
                >
                  {isLoading ? (
                    "Processing..."
                  ) : (
                    <>
                      Donate {amount || "0"} ETH
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </>
                  )}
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
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-trust mt-0.5 flex-shrink-0" />
                    No middleman fees
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Campaign Progress */}
            {selectedCampaign && (
              <Card className="feature-card">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Campaign Progress</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Raised: {selectedCampaign.raised} ETH</span>
                      <span>Goal: {selectedCampaign.goal} ETH</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-gradient-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(selectedCampaign.progress, 100)}%` }}
                      />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {selectedCampaign.progress}% of goal reached
                    </p>
                    <div className="pt-2 border-t border-border/50">
                      <p className="text-sm">{selectedCampaign.description}</p>
                    </div>
                  </div>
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
                  <li>• All donations are tax-deductible</li>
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