"use client";

import { motion } from "framer-motion";
import { ShieldCheck, AlertTriangle } from "lucide-react";
import { shortenAddress } from "@/lib/useWallet";
import { TARGET_NETWORK_NAME } from "@/lib/contract";

interface WalletStatusProps {
  address: string;
  isCorrectNetwork: boolean;
  onSwitchNetwork: () => void;
}

export default function WalletStatus({
  address,
  isCorrectNetwork,
  onSwitchNetwork,
}: WalletStatusProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass mx-auto mt-6 flex w-full max-w-xl flex-col gap-4 rounded-2xl px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <p className="text-xs uppercase tracking-widest text-white/40">Connected Wallet</p>
        <p className="font-display text-lg text-white">{shortenAddress(address)}</p>
      </div>

      <div className="flex flex-col items-start gap-1 sm:items-end">
        <p className="text-xs uppercase tracking-widest text-white/40">Current Network</p>
        <div className="flex items-center gap-2">
          {isCorrectNetwork ? (
            <span className="flex items-center gap-1.5 text-sm font-medium text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              {TARGET_NETWORK_NAME}
            </span>
          ) : (
            <button
              onClick={onSwitchNetwork}
              className="btn-focus flex items-center gap-1.5 rounded-full bg-rose-500/15 px-3 py-1 text-sm font-medium text-rose-300 transition-colors hover:bg-rose-500/25"
            >
              <AlertTriangle className="h-4 w-4" />
              Wrong network — switch
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
