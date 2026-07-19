"use client";

import { GUARDIANS, type GuardianConfig } from "@/lib/contract";
import GuardianCard from "./GuardianCard";
import type { MintStage } from "@/lib/useWallet";

interface GuardianGridProps {
  isConnected: boolean;
  isCorrectNetwork: boolean;
  mintingId: string | null;
  mintStage: MintStage;
  onMint: (guardian: GuardianConfig) => void;
}

export default function GuardianGrid({
  isConnected,
  isCorrectNetwork,
  mintingId,
  mintStage,
  onMint,
}: GuardianGridProps) {
  return (
    <section id="guardians" className="relative px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            Choose Your Guardian
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-white/50">
            Four ancient protectors. One collection. Select a Guardian below to mint theirs on
            Ethereum Sepolia.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {GUARDIANS.map((guardian, index) => (
            <GuardianCard
              key={guardian.id}
              guardian={guardian}
              index={index}
              isConnected={isConnected}
              isCorrectNetwork={isCorrectNetwork}
              isMinting={mintingId === guardian.id}
              mintStage={mintingId === guardian.id ? mintStage : "idle"}
              onMint={onMint}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
