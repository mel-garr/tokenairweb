"use client";

import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { TARGET_NETWORK_NAME } from "@/lib/contract";

interface NetworkWarningProps {
  onSwitchNetwork: () => void;
}

export default function NetworkWarning({ onSwitchNetwork }: NetworkWarningProps) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="mx-auto mt-4 flex w-full max-w-xl items-center justify-between gap-3 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-5 py-3 text-sm text-amber-200"
    >
      <span className="flex items-center gap-2">
        <AlertTriangle className="h-4 w-4 shrink-0" />
        Please switch to {TARGET_NETWORK_NAME} to mint.
      </span>
      <button
        onClick={onSwitchNetwork}
        className="btn-focus shrink-0 rounded-full bg-amber-400/20 px-3 py-1 font-medium transition-colors hover:bg-amber-400/30"
      >
        Switch
      </button>
    </motion.div>
  );
}
