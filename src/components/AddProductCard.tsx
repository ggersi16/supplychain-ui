import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { etherscanTxUrl } from "@/lib/contract";
import { ethers } from "ethers";
import { PackagePlus, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Props {
  contract: ethers.Contract | null;
  disabled: boolean;
}

export default function AddProductCard({ contract, disabled }: Props) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const { toast } = useToast();

  const handleAdd = async () => {
    if (!contract || !name.trim()) return;
    setLoading(true);
    setTxHash(null);
    try {
      const tx = await contract.addProduct(name.trim());
      setTxHash(tx.hash);
      toast({ title: "Transaction sent!", description: "Waiting for confirmation…" });
      await tx.wait();
      toast({ title: "Product added!", description: name.trim() });
      setName("");
    } catch (e: any) {
      toast({ title: "Error", description: e?.reason || e?.message || "Transaction failed", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <PackagePlus className="h-5 w-5 text-primary" />
          Add Product
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Input
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={disabled || loading}
        />
        <p className="text-xs text-muted-foreground">Example: Pizza Margherita – Order #002</p>
        <Button onClick={handleAdd} disabled={disabled || loading || !name.trim()} className="w-full">
          {loading ? "Sending…" : "Add Product"}
        </Button>
        {txHash && (
          <a
            href={etherscanTxUrl(txHash)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs text-primary hover:underline break-all"
          >
            <ExternalLink className="h-3 w-3 shrink-0" /> {txHash}
          </a>
        )}
      </CardContent>
    </Card>
  );
}
