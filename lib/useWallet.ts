"use client";

import { useCallback, useEffect, useState } from "react";
import { BrowserProvider, Contract, JsonRpcSigner } from "ethers";
import toast from "react-hot-toast";
import {
  CONTRACT_ABI,
  CONTRACT_ADDRESS,
  SEPOLIA_PARAMS,
  TARGET_CHAIN_ID,
  TARGET_CHAIN_ID_HEX,
  type GuardianConfig,
} from "@/lib/contract";

declare global {
  interface Window {
    ethereum?: any;
  }
}

/**
 * Resolves the actual MetaMask provider to talk to.
 *
 * When a user has more than one wallet extension installed (Coinbase
 * Wallet, Rabby, Phantom, etc. alongside MetaMask), `window.ethereum` can
 * become an aggregate object exposing an `providers` array instead of a
 * single provider. Blindly calling `.request()` on the aggregate can be a
 * no-op or silently pick the wrong wallet. This walks that array and
 * prefers the entry flagged `isMetaMask`, falling back to whatever is
 * available.
 */
function getMetaMaskProvider(): any | null {
  if (typeof window === "undefined" || !window.ethereum) return null;

  const eth = window.ethereum;

  if (Array.isArray(eth.providers) && eth.providers.length > 0) {
    return eth.providers.find((p: any) => p.isMetaMask) ?? eth.providers[0];
  }

  return eth;
}

export type MintStage =
  | "idle"
  | "awaiting-wallet"
  | "awaiting-confirmation"
  | "submitted"
  | "success"
  | "error";

interface WalletState {
  address: string | null;
  chainId: number | null;
  connecting: boolean;
  hasMetaMask: boolean;
}

export function shortenAddress(address: string) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function useWallet() {
  const [state, setState] = useState<WalletState>({
    address: null,
    chainId: null,
    connecting: false,
    hasMetaMask: false,
  });
  const [mintingId, setMintingId] = useState<string | null>(null);
  const [mintStage, setMintStage] = useState<MintStage>("idle");

  useEffect(() => {
    setState((s) => ({ ...s, hasMetaMask: !!getMetaMaskProvider() }));
  }, []);

  const refreshAccounts = useCallback(async () => {
    const provider = getMetaMaskProvider();
    if (!provider) return;
    try {
      const browserProvider = new BrowserProvider(provider);
      const accounts: string[] = await provider.request({ method: "eth_accounts" });
      const network = await browserProvider.getNetwork();
      setState((s) => ({
        ...s,
        address: accounts[0] ?? null,
        chainId: Number(network.chainId),
      }));
    } catch {
      // silent — no wallet connected yet
    }
  }, []);

  useEffect(() => {
    refreshAccounts();

    const provider = getMetaMaskProvider();
    if (!provider) return;

    const handleAccountsChanged = (accounts: string[]) => {
      setState((s) => ({ ...s, address: accounts[0] ?? null }));
    };

    const handleChainChanged = (chainIdHex: string) => {
      setState((s) => ({ ...s, chainId: parseInt(chainIdHex, 16) }));
    };

    provider.on?.("accountsChanged", handleAccountsChanged);
    provider.on?.("chainChanged", handleChainChanged);

    return () => {
      provider.removeListener?.("accountsChanged", handleAccountsChanged);
      provider.removeListener?.("chainChanged", handleChainChanged);
    };
  }, [refreshAccounts]);

  const connect = useCallback(async () => {
    const provider = getMetaMaskProvider();

    if (!provider) {
      toast.error("MetaMask not detected. Please install the extension.");
      window.open("https://metamask.io/download/", "_blank");
      return;
    }

    setState((s) => ({ ...s, connecting: true }));
    try {
      const accounts: string[] = await provider.request({
        method: "eth_requestAccounts",
      });

      if (!accounts || accounts.length === 0) {
        throw new Error("No account was returned by the wallet");
      }

      const browserProvider = new BrowserProvider(provider);
      const network = await browserProvider.getNetwork();
      setState((s) => ({
        ...s,
        address: accounts[0] ?? null,
        chainId: Number(network.chainId),
        connecting: false,
      }));
      toast.success("Wallet connected");
    } catch (err: any) {
      setState((s) => ({ ...s, connecting: false }));
      console.error("Wallet connection error:", err);
      if (err?.code === 4001) {
        toast.error("Connection request rejected");
      } else if (err?.code === -32002) {
        toast.error("A connection request is already open in MetaMask");
      } else {
        toast.error(err?.message ?? "Failed to connect wallet");
      }
    }
  }, []);

  const disconnect = useCallback(() => {
    setState((s) => ({ ...s, address: null }));
    toast("Wallet disconnected", { icon: "👋" });
  }, []);

  const switchToSepolia = useCallback(async () => {
    const provider = getMetaMaskProvider();
    if (!provider) return;
    try {
      await provider.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: TARGET_CHAIN_ID_HEX }],
      });
    } catch (switchError: any) {
      if (switchError?.code === 4902) {
        try {
          await provider.request({
            method: "wallet_addEthereumChain",
            params: [SEPOLIA_PARAMS],
          });
        } catch {
          toast.error("Could not add Sepolia network");
        }
      } else {
        toast.error("Could not switch network");
      }
    }
  }, []);

  const getSigner = useCallback(async (): Promise<JsonRpcSigner> => {
    const provider = getMetaMaskProvider();
    if (!provider) throw new Error("MetaMask not detected");
    const browserProvider = new BrowserProvider(provider);
    return browserProvider.getSigner();
  }, []);

  const mint = useCallback(
    async (guardian: GuardianConfig) => {
      if (!getMetaMaskProvider()) {
        toast.error("MetaMask not detected. Please install the extension.");
        return;
      }

      if (!state.address) {
        await connect();
        return;
      }

      if (state.chainId !== TARGET_CHAIN_ID) {
        toast.error("Please switch to Ethereum Sepolia first");
        return;
      }

      setMintingId(guardian.id);
      setMintStage("awaiting-wallet");
      const toastId = toast.loading("Waiting for confirmation...");

      try {
        const signer = await getSigner();
        console.log(CONTRACT_ADDRESS);
console.log(CONTRACT_ABI);

const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

console.log(contract.interface.fragments);
        // const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

        setMintStage("awaiting-confirmation");
const signerAddress = await signer.getAddress();

const tx = await contract[guardian.mintFunction](signerAddress);
        setMintStage("submitted");
        toast.loading("Transaction submitted", { id: toastId });

        const receipt = await tx.wait();

        setMintStage("success");
        toast.success("NFT minted successfully!", { id: toastId });

        return receipt;
      } catch (err: any) {
        setMintStage("error");
        let message = "Transaction failed";

        if (err?.code === "ACTION_REJECTED" || err?.code === 4001) {
          message = "Transaction rejected in wallet";
        } else if (err?.reason) {
          message = err.reason;
        } else if (err?.shortMessage) {
          message = err.shortMessage;
        } else if (err?.message) {
          message = err.message.length > 120 ? "Transaction failed. See console for details." : err.message;
        }

        toast.error(message, { id: toastId });
        console.error("Mint error:", err);
      } finally {
        setTimeout(() => {
          setMintingId(null);
          setMintStage("idle");
        }, 1200);
      }
    },
    [state.address, state.chainId, connect, getSigner]
  );

  return {
    address: state.address,
    chainId: state.chainId,
    connecting: state.connecting,
    hasMetaMask: state.hasMetaMask,
    isCorrectNetwork: state.chainId === TARGET_CHAIN_ID,
    mintingId,
    mintStage,
    connect,
    disconnect,
    switchToSepolia,
    mint,
  };
}
