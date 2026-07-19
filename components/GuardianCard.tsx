"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Loader2, Sparkles, Wallet } from "lucide-react";
import type { GuardianConfig } from "@/lib/contract";
import type { MintStage } from "@/lib/useWallet";

interface GuardianCardProps {
  guardian: GuardianConfig;
  index: number;
  isConnected: boolean;
  isCorrectNetwork: boolean;
  isMinting: boolean;
  mintStage: MintStage;
  onMint: (guardian: GuardianConfig) => void;
}

const stageLabel: Record<MintStage, string> = {
  idle: "",
  "awaiting-wallet": "Confirm in wallet...",
  "awaiting-confirmation": "Waiting for confirmation...",
  submitted: "Transaction submitted",
  success: "NFT minted successfully!",
  error: "Mint failed",
};

export default function GuardianCard({
  guardian,
  index,
  isConnected,
  isCorrectNetwork,
  isMinting,
  mintStage,
  onMint,
}: GuardianCardProps) {
  const disabledForNetwork = isConnected && !isCorrectNetwork;

  let buttonLabel = "Mint Guardian";
  if (!isConnected) buttonLabel = "Connect to Mint";
  else if (disabledForNetwork) buttonLabel = "Wrong Network";
  else if (isMinting) buttonLabel = stageLabel[mintStage] || "Minting...";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative"
    >
      {/* Ambient glow behind card */}
      <div
        className="absolute -inset-1 rounded-3xl opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-60 animate-pulseGlow"
        style={{ background: guardian.accentSoft }}
        aria-hidden="true"
      />

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 5 + index,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{ scale: 1.03, y: -6 }}
        className="glass relative flex h-full flex-col overflow-hidden rounded-3xl p-5 transition-shadow duration-300"
        style={{
          boxShadow: `0 0 0 1px rgba(255,255,255,0.04), 0 20px 60px -20px ${guardian.accentSoft}`,
        }}
      >
        {/* Image */}
        <div
          className="relative mb-5 aspect-square w-full overflow-hidden rounded-2xl"
          style={{
            background: `radial-gradient(circle at 50% 30%, ${guardian.accentSoft}, transparent 70%)`,
          }}
        >
          <Image
            src={guardian.image}
            alt={guardian.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            priority={index < 2}
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              boxShadow: `inset 0 0 60px 10px ${guardian.accentSoft}`,
            }}
          />
        </div>

        {/* Text */}
        <p
          className="text-xs font-semibold uppercase tracking-[0.2em]"
          style={{ color: guardian.accentGlow }}
        >
          {guardian.title}
        </p>
        <h3 className="font-display mt-1 text-2xl font-semibold text-white">{guardian.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-white/55">{guardian.description}</p>

        {/* Mint button */}
        <motion.button
          onClick={() => onMint(guardian)}
          disabled={isMinting || disabledForNetwork}
          whileHover={{ scale: isMinting || disabledForNetwork ? 1 : 1.02 }}
          whileTap={{ scale: isMinting || disabledForNetwork ? 1 : 0.98 }}
          className="btn-focus relative mt-6 flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl px-4 py-3 text-sm font-semibold text-void transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60"
          style={{
            background: `linear-gradient(135deg, ${guardian.accent}, ${guardian.accentGlow})`,
          }}
        >
          {isMinting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="truncate">{buttonLabel}</span>
            </>
          ) : !isConnected ? (
            <>
              <Wallet className="h-4 w-4" />
              {buttonLabel}
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              {buttonLabel}
            </>
          )}
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
