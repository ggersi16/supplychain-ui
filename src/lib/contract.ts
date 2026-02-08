export const CONTRACT_ADDRESS = "0xE2A5Aca9555617F3a2D0aFA190C6a79e64095615";

export const CONTRACT_ABI = [
  {
    inputs: [{ internalType: "string", name: "_name", type: "string" }],
    name: "addProduct",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "_productId", type: "uint256" }],
    name: "getProduct",
    outputs: [
      { internalType: "string", name: "", type: "string" },
      { internalType: "string", name: "", type: "string" },
      { internalType: "uint256", name: "", type: "uint256" },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "productCount",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    name: "products",
    outputs: [
      { internalType: "string", name: "name", type: "string" },
      { internalType: "string", name: "status", type: "string" },
      { internalType: "uint256", name: "timestamp", type: "uint256" },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      { internalType: "uint256", name: "_productId", type: "uint256" },
      { internalType: "string", name: "_status", type: "string" },
    ],
    name: "updateStatus",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
] as const;

export const SEPOLIA_CHAIN_ID = 11155111;

export const etherscanTxUrl = (hash: string) =>
  `https://sepolia.etherscan.io/tx/${hash}`;

export const etherscanContractUrl =
  `https://sepolia.etherscan.io/address/${CONTRACT_ADDRESS}`;

export const shortenAddress = (addr: string) =>
  `${addr.slice(0, 6)}...${addr.slice(-4)}`;

export const statusOptions = ["Created", "Shipped", "Received"] as const;
