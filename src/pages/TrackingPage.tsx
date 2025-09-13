import { useState } from "react";
import { Search, ExternalLink, CheckCircle, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const TrackingPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // Mock transaction data
  const mockTransactions = [
    {
      id: "0xabc123...def456",
      campaign: "Clean Water Initiative",
      amount: "0.5 ETH",
      status: "Verified",
      timestamp: "2024-01-15 14:30:22",
      blockNumber: "18847291",
      gasUsed: "21,000",
      progress: 64,
      goal: "50 ETH",
      raised: "32 ETH",
    },
    {
      id: "0x789xyz...123abc",
      campaign: "Education for All",
      amount: "0.25 ETH",
      status: "Pending",
      timestamp: "2024-01-15 12:15:10",
      blockNumber: "18847156",
      gasUsed: "21,000",
      progress: 72,
      goal: "25 ETH",
      raised: "18 ETH",
    },
    {
      id: "0x456def...789ghi",
      campaign: "Rural Healthcare",
      amount: "1.0 ETH",
      status: "Verified",
      timestamp: "2024-01-14 16:45:33",
      blockNumber: "18845721",
      gasUsed: "21,000",
      progress: 67,
      goal: "100 ETH",
      raised: "67 ETH",
    },
  ];

  const handleSearch = () => {
    setIsSearching(true);
    
    // Mock search delay
    setTimeout(() => {
      if (searchQuery.length > 0) {
        setSearchResults(mockTransactions);
      } else {
        setSearchResults([]);
      }
      setIsSearching(false);
    }, 1000);
  };

  const getStatusIcon = (status: string) => {
    return status === "Verified" ? 
      <CheckCircle className="w-4 h-4 text-green-500" /> : 
      <Clock className="w-4 h-4 text-yellow-500" />;
  };

  const getStatusColor = (status: string) => {
    return status === "Verified" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800";
  };

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Track Your Donations</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Enter your transaction ID or wallet address to see your donation history and impact.
          </p>
        </div>

        {/* Search Section */}
        <Card className="hero-card mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5 text-primary" />
              Search Donations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Input
                placeholder="Enter Transaction ID or Wallet Address (0x...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 h-12"
              />
              <Button 
                onClick={handleSearch}
                className="btn-gradient px-8"
                disabled={isSearching}
              >
                {isSearching ? "Searching..." : "Search"}
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Search by transaction hash (0x...) or Ethereum wallet address
            </p>
          </CardContent>
        </Card>

        {/* Results Section */}
        {searchResults.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Donation History</h2>
              <div className="trust-badge">
                <Shield className="w-4 h-4" />
                Blockchain Verified
              </div>
            </div>

            {/* Transaction Cards */}
            <div className="grid gap-6">
              {searchResults.map((transaction) => (
                <Card key={transaction.id} className="feature-card">
                  <CardContent className="p-6">
                    <div className="grid md:grid-cols-3 gap-6">
                      {/* Transaction Info */}
                      <div className="md:col-span-2 space-y-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-xl font-semibold mb-2">{transaction.campaign}</h3>
                            <div className="flex items-center gap-2 mb-3">
                              {getStatusIcon(transaction.status)}
                              <Badge className={getStatusColor(transaction.status)}>
                                {transaction.status}
                              </Badge>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">{transaction.amount}</div>
                            <div className="text-sm text-muted-foreground">Donated</div>
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">Transaction ID:</span>
                            <div className="font-mono break-all">{transaction.id}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Block Number:</span>
                            <div className="font-mono">{transaction.blockNumber}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Timestamp:</span>
                            <div>{transaction.timestamp}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Gas Used:</span>
                            <div>{transaction.gasUsed}</div>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            View on Etherscan
                          </Button>
                          <Button variant="outline" size="sm">
                            Download Receipt
                          </Button>
                        </div>
                      </div>

                      {/* Campaign Progress */}
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Campaign Progress</h4>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Raised: {transaction.raised}</span>
                              <span>Goal: {transaction.goal}</span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div
                                className="bg-gradient-primary h-2 rounded-full transition-all duration-300"
                                style={{ width: `${transaction.progress}%` }}
                              />
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {transaction.progress}% of goal reached
                            </p>
                          </div>
                        </div>

                        <div className="trust-badge w-full justify-center">
                          <CheckCircle className="w-4 h-4" />
                          Blockchain Verified
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {searchQuery && searchResults.length === 0 && !isSearching && (
          <Card className="feature-card">
            <CardContent className="p-12 text-center">
              <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Donations Found</h3>
              <p className="text-muted-foreground mb-6">
                We couldn't find any donations for this address or transaction ID.
              </p>
              <Button variant="outline">
                Try a Different Search
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Demo Notice */}
        {!searchQuery && (
          <Card className="feature-card">
            <CardContent className="p-8 text-center">
              <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Track Your Impact</h3>
              <p className="text-muted-foreground mb-6">
                Enter your transaction hash or wallet address above to see your donation history, 
                campaign progress, and blockchain verification details.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => setSearchQuery("0x1234567890abcdef")}
                  variant="outline"
                >
                  Try Demo Search
                </Button>
                <Button asChild>
                  <a href="/donate">Make Your First Donation</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default TrackingPage;