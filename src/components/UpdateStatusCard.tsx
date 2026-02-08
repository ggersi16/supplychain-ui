import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { etherscanTxUrl, statusOptions } from "@/lib/contract";
import { ethers } from "ethers";
import { ArrowRightLeft, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Props {
  contract: ethers.Contract | null;
  disabled: boolean;
}

export default function UpdateStatusCard({ contract, disabled }: Props) {
  const [productId, setProductId] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const { toast } = useToast();

  const handleUpdate = async () => {
    if (!contract || !productId || !status) return;
    setLoading(true);
    setTxHash(null);
    try {
      const tx = await contract.updateStatus(Number(productId), status);
      setTxHash(tx.hash);
      toast({ title: "Transaction sent!", description: "Waiting for confirmation…" });
      await tx.wait();
      toast({ title: "Status updated!", description: `Product #${productId} → ${status}` });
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
          <ArrowRightLeft className="h-5 w-5 text-primary" />
          Update Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Input
          type="number"
          placeholder="Product ID"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          disabled={disabled || loading}
          min={0}
        />
        <Select value={status} onValueChange={setStatus} disabled={disabled || loading}>
          <SelectTrigger>
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            {statusOptions.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button onClick={handleUpdate} disabled={disabled || loading || !productId || !status} className="w-full">
          {loading ? "Sending…" : "Update Status"}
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
