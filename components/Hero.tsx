"use client";

import { motion, AnimatePresence } from "framer-motion";
import ParticlesBackground from "./ParticlesBackground";
import WalletButton from "./WalletButton";
import WalletStatus from "./WalletStatus";
import NetworkWarning from "./NetworkWarning";

interface HeroProps {
  address: string | null;
  connecting: boolean;
  isCorrectNetwork: boolean;
  onConnect: () => void;
  onDisconnect: () => void;
  onSwitchNetwork: () => void;
}

export default function Hero({
  address,
  connecting,
  isCorrectNetwork,
  onConnect,
  onDisconnect,
  onSwitchNetwork,
}: HeroProps) {
  return (
    <section className="relative isolate flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-16 text-center">
      <ParticlesBackground />

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-white/50"
      >
        Ethereum Sepolia · Genesis Collection
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="text-gradient font-display relative z-10 max-w-4xl text-4xl font-bold leading-tight sm:text-6xl md:text-7xl"
      >
        The Four Guardians of 42
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="relative z-10 mt-6 max-w-xl text-base text-white/60 sm:text-lg"
      >
        Choose your Guardian and mint your NFT on Ethereum Sepolia.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="relative z-10 mt-10 w-full"
      >
        {!address ? (
          <div className="flex justify-center">
            <WalletButton
              address={address}
              connecting={connecting}
              onConnect={onConnect}
              onDisconnect={onDisconnect}
            />
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <WalletStatus
              address={address}
              isCorrectNetwork={isCorrectNetwork}
              onSwitchNetwork={onSwitchNetwork}
            />
            <AnimatePresence>
              {!isCorrectNetwork && <NetworkWarning onSwitchNetwork={onSwitchNetwork} />}
            </AnimatePresence>
          </div>
        )}
      </motion.div>
    </section>
  );
}
