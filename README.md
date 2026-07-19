# The Four Guardians of 42

A premium NFT minting website for **The Four Guardians of 42**, inspired by the Four Symbols
of East Asian mythology: the Azure Dragon, Vermilion Phoenix, White Tiger, and Black Tortoise.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, and ethers.js v6.
Connects to MetaMask and mints on Ethereum Sepolia.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 1. Add your artwork

Drop these four files into `/public`:

- `dragon.png`
- `phoenix.png`
- `tiger.png`
- `turtle.png`

## 2. Point the app at your contract

Edit **`lib/contract.ts`** — this is the only file you need to touch:

```ts
export const CONTRACT_ADDRESS = "0xYourDeployedContractAddress";
export const CONTRACT_ABI = GuardiansABI; // or paste your ABI inline
```

Your contract should expose four payable mint functions:

```solidity
function mintDragon() external payable;
function mintPhoenix() external payable;
function mintTiger() external payable;
function mintTurtle() external payable;
```

If your contract's ABI has different function names or a fee/quantity parameter, update
`abi/GuardiansABI.json` and the `mintFunction` values in `lib/contract.ts` to match.

## 3. Deploy

This project is ready to deploy on [Vercel](https://vercel.com):

```bash
npm run build
```

Push to GitHub and import the repo in Vercel, or run `vercel` from the CLI. No environment
variables are required — everything is configured in `lib/contract.ts`.

## Project structure

```
app/                 Routes, layout, global styles
  layout.tsx          Root layout, fonts, toast provider
  page.tsx             Home page — wires wallet state to UI
  globals.css          Tailwind + glassmorphism utilities
components/          UI components
  Hero.tsx              Title, subtitle, wallet connect
  WalletButton.tsx       "Connect MetaMask" button
  WalletStatus.tsx        Connected address + network display
  NetworkWarning.tsx       Wrong-network banner
  ParticlesBackground.tsx    Animated hero background
  GuardianGrid.tsx      Responsive 4-card grid
  GuardianCard.tsx       Individual mint card
  Footer.tsx            Contract address, Etherscan, GitHub links
  ToastProvider.tsx     react-hot-toast configuration
lib/
  contract.ts          ⭐ Edit this: address, ABI, guardian metadata
  useWallet.ts          MetaMask connection + minting hook (ethers v6)
abi/
  GuardiansABI.json    Contract ABI (re-exported from lib/contract.ts)
public/
  dragon.png / phoenix.png / tiger.png / turtle.png  (add your own)
```

## Network

The app targets **Ethereum Sepolia** (chain ID `11155111`). If a connected wallet is on a
different network, users see a warning and a one-click "Switch" button that either switches
to or adds the Sepolia network in MetaMask.

## Tech stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- ethers.js v6
- react-hot-toast
- lucide-react
