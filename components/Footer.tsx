"use client";

import { Github, ExternalLink, Copy } from "lucide-react";
import toast from "react-hot-toast";
import { CONTRACT_ADDRESS, ETHERSCAN_BASE_URL } from "@/lib/contract";

export default function Footer() {
  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CONTRACT_ADDRESS);
      toast.success("Contract address copied");
    } catch {
      toast.error("Could not copy address");
    }
  };

  return (
    <footer className="relative border-t border-white/5 px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 text-center">
        <div>
          <p className="text-xs uppercase tracking-widest text-white/40">Contract Address</p>
          <button
            onClick={copyAddress}
            className="btn-focus mt-1 flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 font-mono text-sm text-white/70 transition-colors hover:bg-white/10"
          >
            {CONTRACT_ADDRESS}
            <Copy className="h-3.5 w-3.5 opacity-60" />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={`${ETHERSCAN_BASE_URL}/address/${CONTRACT_ADDRESS}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-focus flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:border-white/25 hover:bg-white/5"
          >
            <ExternalLink className="h-4 w-4" />
            View on Sepolia Etherscan
          </a>

          <a
            href="https://github.com/your-username/four-guardians-of-42"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-focus flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:border-white/25 hover:bg-white/5"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>

        <p className="text-xs text-white/30">
          &copy; {new Date().getFullYear()} The Four Guardians of 42. Built on Ethereum Sepolia
          testnet.
        </p>
      </div>
    </footer>
  );
}
