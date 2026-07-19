"use client";

import { motion } from "framer-motion";
import { Wallet, LogOut, Loader2 } from "lucide-react";
import { shortenAddress } from "@/lib/useWallet";

interface WalletButtonProps {
  address: string | null;
  connecting: boolean;
  onConnect: () => void;
  onDisconnect: () => void;
}

export default function WalletButton({
  address,
  connecting,
  onConnect,
  onDisconnect,
}: WalletButtonProps) {
  if (address) {
    return (
      <motion.button
        onClick={onDisconnect}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="btn-focus group glass flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white/90 transition-colors hover:border-white/20"
      >
        <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_2px_rgba(16,185,129,0.7)]" />
        {shortenAddress(address)}
        <LogOut className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-70" />
      </motion.button>
    );
  }

  return (
    <motion.button
      onClick={onConnect}
      disabled={connecting}
      whileHover={{ scale: connecting ? 1 : 1.03 }}
      whileTap={{ scale: connecting ? 1 : 0.97 }}
      className="btn-focus relative flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-blue-500 via-amber-400 to-rose-500 px-5 py-2.5 text-sm font-semibold text-void shadow-[0_0_24px_rgba(96,165,250,0.35)] transition-shadow hover:shadow-[0_0_32px_rgba(96,165,250,0.55)] disabled:opacity-70"
    >
      {connecting ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          Connecting...
        </>
      ) : (
        <>
          <Wallet className="h-4 w-4" />
          Connect MetaMask
        </>
      )}
    </motion.button>
  );
}
