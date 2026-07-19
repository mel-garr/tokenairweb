import GuardiansABI from "@/abi/GuardiansABI.json";

/**
 * ============================================================
 *  CONTRACT CONFIGURATION
 *  This is the ONLY file you need to edit to go live.
 * ============================================================
 *
 * 1. Deploy your Guardians NFT contract to Ethereum Sepolia.
 * 2. Paste the deployed address into CONTRACT_ADDRESS below.
 * 3. Replace CONTRACT_ABI with your contract's real ABI
 *    (or edit /abi/GuardiansABI.json directly — this file
 *    just re-exports it).
 *
 * Everything else in the app (wallet connection, network
 * detection, minting, toasts, Etherscan links) works
 * automatically once these two values are correct.
 */

// 1. Your deployed contract address on Sepolia
export const CONTRACT_ADDRESS = "0xd520E87CAe411Def8B9F0401EBc6C60C0e5EBdCc";

// 2. Your contract ABI
export const CONTRACT_ABI = GuardiansABI;

// Network configuration — Ethereum Sepolia testnet
export const TARGET_CHAIN_ID = 11155111; // 0xaa36a7
export const TARGET_CHAIN_ID_HEX = "0xaa36a7";
export const TARGET_NETWORK_NAME = "Ethereum Sepolia";

export const SEPOLIA_PARAMS = {
  chainId: TARGET_CHAIN_ID_HEX,
  chainName: "Sepolia",
  nativeCurrency: {
    name: "Sepolia ETH",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: ["https://rpc.sepolia.org"],
  blockExplorerUrls: ["https://sepolia.etherscan.io"],
};

export const ETHERSCAN_BASE_URL = "https://sepolia.etherscan.io";

export type GuardianId = "dragon" | "phoenix" | "tiger" | "turtle";

export interface GuardianConfig {
  id: GuardianId;
  name: string;
  title: string;
  description: string;
  image: string;
  mintFunction: "mintDragon" | "mintPhoenix" | "mintTiger" | "mintTurtle";
  accent: string;
  accentGlow: string;
  accentSoft: string;
}

export const GUARDIANS: GuardianConfig[] = [
  {
    id: "dragon",
    name: "Azure Dragon",
    title: "Guardian of the East",
    description: "Symbol of wisdom and strength.",
    image: "/dragon.png",
    mintFunction: "mintDragon",
    accent: "#3B82F6",
    accentGlow: "#60A5FA",
    accentSoft: "rgba(59, 130, 246, 0.35)",
  },
  {
    id: "phoenix",
    name: "Vermilion Phoenix",
    title: "Guardian of the South",
    description: "Represents rebirth and determination.",
    image: "/phoenix.png",
    mintFunction: "mintPhoenix",
    accent: "#F97316",
    accentGlow: "#FB7185",
    accentSoft: "rgba(249, 115, 22, 0.35)",
  },
  {
    id: "tiger",
    name: "White Tiger",
    title: "Guardian of the West",
    description: "Represents courage and justice.",
    image: "/tiger.png",
    mintFunction: "mintTiger",
    accent: "#F5D06F",
    accentGlow: "#FFFFFF",
    accentSoft: "rgba(245, 208, 111, 0.35)",
  },
  {
    id: "turtle",
    name: "Black Tortoise",
    title: "Guardian of the North",
    description: "Represents endurance and protection.",
    image: "/turtle.png",
    mintFunction: "mintTurtle",
    accent: "#10B981",
    accentGlow: "#22D3EE",
    accentSoft: "rgba(16, 185, 129, 0.35)",
  },
];
