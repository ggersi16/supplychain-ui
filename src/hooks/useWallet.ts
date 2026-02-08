import { useState, useCallback, useEffect } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, CONTRACT_ABI, SEPOLIA_CHAIN_ID } from "@/lib/contract";

export function useWallet() {
  const [address, setAddress] = useState<string | null>(null);
  const [chainId, setChainId] = useState<number | null>(null);
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
  const [contract, setContract] = useState<ethers.Contract | null>(null);
  const [connecting, setConnecting] = useState(false);

  const isSepolia = chainId === SEPOLIA_CHAIN_ID;
  const isConnected = !!address;

  const setupContract = useCallback(async (prov: ethers.BrowserProvider) => {
    const signer = await prov.getSigner();
    const c = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
    setContract(c);
  }, []);

  const connect = useCallback(async () => {
    if (!(window as any).ethereum) {
      throw new Error("MetaMask is not installed");
    }
    setConnecting(true);
    try {
      const prov = new ethers.BrowserProvider((window as any).ethereum);
      const accounts = await prov.send("eth_requestAccounts", []);
      const network = await prov.getNetwork();
      setProvider(prov);
      setAddress(accounts[0]);
      setChainId(Number(network.chainId));
      if (Number(network.chainId) === SEPOLIA_CHAIN_ID) {
        await setupContract(prov);
      }
    } finally {
      setConnecting(false);
    }
  }, [setupContract]);

  const switchToSepolia = useCallback(async () => {
    if (!(window as any).ethereum) return;
    try {
      await (window as any).ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: "0x" + SEPOLIA_CHAIN_ID.toString(16) }],
      });
    } catch (e: any) {
      console.error("Failed to switch network", e);
    }
  }, []);

  useEffect(() => {
    const eth = (window as any).ethereum;
    if (!eth) return;

    const handleChainChanged = () => window.location.reload();
    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        setAddress(null);
        setContract(null);
      } else {
        setAddress(accounts[0]);
        if (provider) setupContract(provider);
      }
    };

    eth.on("chainChanged", handleChainChanged);
    eth.on("accountsChanged", handleAccountsChanged);
    return () => {
      eth.removeListener("chainChanged", handleChainChanged);
      eth.removeListener("accountsChanged", handleAccountsChanged);
    };
  }, [provider, setupContract]);

  return {
    address,
    chainId,
    isSepolia,
    isConnected,
    connecting,
    contract,
    connect,
    switchToSepolia,
  };
}
