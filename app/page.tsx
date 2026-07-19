"use client";

import Hero from "@/components/Hero";
import GuardianGrid from "@/components/GuardianGrid";
import Footer from "@/components/Footer";
import { useWallet } from "@/lib/useWallet";
import type { GuardianConfig } from "@/lib/contract";

export default function Home() {
  const {
    address,
    connecting,
    isCorrectNetwork,
    mintingId,
    mintStage,
    connect,
    disconnect,
    switchToSepolia,
    mint,
  } = useWallet();

  const handleMint = (guardian: GuardianConfig) => {
    void mint(guardian);
  };

  return (
    <main className="relative min-h-screen bg-void">
      <Hero
        address={address}
        connecting={connecting}
        isCorrectNetwork={isCorrectNetwork}
        onConnect={connect}
        onDisconnect={disconnect}
        onSwitchNetwork={switchToSepolia}
      />

      <GuardianGrid
        isConnected={!!address}
        isCorrectNetwork={isCorrectNetwork}
        mintingId={mintingId}
        mintStage={mintStage}
        onMint={handleMint}
      />

      <Footer />
    </main>
  );
}
