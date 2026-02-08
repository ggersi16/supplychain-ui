import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ethers } from "ethers";
import { Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ProductData {
  name: string;
  status: string;
  timestamp: string;
}

interface Props {
  contract: ethers.Contract | null;
  disabled: boolean;
}

export default function GetProductCard({ contract, disabled }: Props) {
  const [productId, setProductId] = useState("");
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState<ProductData | null>(null);
  const { toast } = useToast();

  const handleGet = async () => {
    if (!contract || !productId) return;
    setLoading(true);
    setProduct(null);
    try {
      const result = await contract.getProduct(Number(productId));
      const ts = Number(result[2]);
      const date = ts > 0
        ? new Date(ts * 1000).toLocaleString("sv-SE", { dateStyle: "short", timeStyle: "short" })
        : "N/A";
      setProduct({ name: result[0], status: result[1], timestamp: date });
    } catch (e: any) {
      toast({ title: "Error", description: e?.reason || e?.message || "Failed to fetch product", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const statusColor = (s: string) => {
    if (s === "Received") return "default";
    if (s === "Shipped") return "secondary";
    return "outline";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Search className="h-5 w-5 text-primary" />
          Get Product
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="Product ID"
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            disabled={disabled || loading}
            min={0}
          />
          <Button onClick={handleGet} disabled={disabled || loading || !productId}>
            {loading ? "…" : "Get"}
          </Button>
        </div>
        {product && (
          <div className="rounded-lg border bg-muted/40 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Name</span>
              <span className="text-sm">{product.name}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Status</span>
              <Badge variant={statusColor(product.status)}>{product.status}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Timestamp</span>
              <span className="text-sm font-mono">{product.timestamp}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
