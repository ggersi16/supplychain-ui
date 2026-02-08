import { useWallet } from "@/hooks/useWallet";
import WalletCard from "@/components/WalletCard";
import AddProductCard from "@/components/AddProductCard";
import UpdateStatusCard from "@/components/UpdateStatusCard";
import GetProductCard from "@/components/GetProductCard";
import { Button } from "@/components/ui/button";
import { etherscanContractUrl } from "@/lib/contract";
import { AlertTriangle, ExternalLink, Box } from "lucide-react";

const Index = () => {
  const wallet = useWallet();
  const cantWrite = !wallet.isConnected || !wallet.isSepolia || !wallet.contract;

  return (
    <div className="min-h-screen bg-background">
      {/* Network warning */}
      {wallet.isConnected && !wallet.isSepolia && (
        <div className="bg-warning/15 border-b border-warning/30 px-4 py-3">
          <div className="mx-auto max-w-[900px] flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2 text-sm font-medium" style={{ color: "hsl(var(--warning))" }}>
              <AlertTriangle className="h-4 w-4" />
              You are not on the Sepolia network
            </div>
            <Button size="sm" variant="outline" onClick={wallet.switchToSepolia}>
              Switch to Sepolia
            </Button>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-[900px] px-4 py-10 space-y-6">
        {/* Header */}
        <div className="text-center space-y-1 pb-2">
          <div className="flex items-center justify-center gap-2">
            <Box className="h-7 w-7 text-primary" />
            <h1 className="text-3xl font-bold tracking-tight">SupplyChain DApp</h1>
          </div>
          <p className="text-muted-foreground text-sm">Track products on Ethereum Sepolia</p>
        </div>

        {/* Cards */}
        <WalletCard
          address={wallet.address}
          isSepolia={wallet.isSepolia}
          isConnected={wallet.isConnected}
          connecting={wallet.connecting}
          contract={wallet.contract}
          onConnect={wallet.connect}
        />

        <div className="grid gap-6 md:grid-cols-2">
          <AddProductCard contract={wallet.contract} disabled={cantWrite} />
          <UpdateStatusCard contract={wallet.contract} disabled={cantWrite} />
        </div>

        <GetProductCard contract={wallet.contract} disabled={cantWrite} />

        {/* Footer */}
        <footer className="border-t pt-6 text-center space-y-2">
          <p className="text-xs text-muted-foreground font-mono break-all">
            Contract: {etherscanContractUrl.split("/address/")[1]}
          </p>
          <a href={etherscanContractUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm" className="gap-1">
              <ExternalLink className="h-3.5 w-3.5" /> Open Contract on Etherscan
            </Button>
          </a>
        </footer>
      </div>
    </div>
  );
};

export default Index;
