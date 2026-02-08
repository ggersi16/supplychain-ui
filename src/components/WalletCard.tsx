import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { shortenAddress } from "@/lib/contract";
import { ethers } from "ethers";
import { Wallet, RefreshCw, Unplug } from "lucide-react";

interface Props {
  address: string | null;
  isSepolia: boolean;
  isConnected: boolean;
  connecting: boolean;
  contract: ethers.Contract | null;
  onConnect: () => Promise<void>;
}

export default function WalletCard({ address, isSepolia, isConnected, connecting, contract, onConnect }: Props) {
  const [productCount, setProductCount] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchCount = async () => {
    if (!contract) return;
    setLoading(true);
    try {
      const count = await contract.productCount();
      setProductCount(count.toString());
    } catch {
      setProductCount("?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Wallet className="h-5 w-5 text-primary" />
          Wallet Connection
        </CardTitle>
      </CardHeader>
      <CardContent>
        {!isConnected ? (
          <Button onClick={onConnect} disabled={connecting} className="w-full">
            {connecting ? "Connecting…" : "Connect MetaMask"}
          </Button>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Unplug className="h-4 w-4 text-accent" />
                <span className="font-mono text-sm">{shortenAddress(address!)}</span>
              </div>
              <Badge variant={isSepolia ? "default" : "destructive"}>
                {isSepolia ? "Sepolia" : "Wrong Network"}
              </Badge>
            </div>
            {isSepolia && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Products:</span>
                <Badge variant="secondary">{productCount ?? "–"}</Badge>
                <Button variant="ghost" size="icon" onClick={fetchCount} disabled={loading} className="h-7 w-7">
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
                </Button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
