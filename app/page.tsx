"use client";

import Column from "@/app/components/organisms/TokenList";
import TokenCard from "@/app/components/molecules/TokenRow";

// Mock Data Generators
const MOCK_NEW_PAIRS = [
  {
    name: "Conviction",
    symbol: "CONVICTION",
    img: "https://avatar.vercel.sh/conviction",
    time: "8s",
    marketCap: "$4.42K",
    volume: "$275",
    floor: "0.0₂2",
    tx: 3,
    badges: ["6%", "6% 4mo"],
    socials: true,
    changes: [
      { label: "", val: "6%", color: "green" as const },
      { label: "6% 4mo", val: "", color: "green" as const },
    ],
    addressShort: "J5k2...pump",
  },
  {
    name: "Universal High Income",
    symbol: "UHI",
    img: "https://avatar.vercel.sh/uhi",
    time: "9s",
    marketCap: "$4.89K",
    volume: "$981",
    floor: "0.018",
    tx: 6,
    badges: [],
    socials: true,
    changes: [
      { label: "", val: "11%", color: "green" as const },
      { label: "5% 8d", val: "", color: "green" as const },
    ],
    addressShort: "BaZj...pump",
  },
  {
    name: "chair",
    symbol: "CHAIR",
    img: "https://avatar.vercel.sh/chair",
    time: "31s",
    marketCap: "$4.57K",
    volume: "$5K",
    floor: "0.708",
    tx: 51,
    badges: [],
    socials: true,
    changes: [
      { label: "", val: "16%", color: "red" as const },
      { label: "DS 3mo", val: "", color: "gray" as const },
    ],
    addressShort: "5YcD...pump",
  },
  {
    name: "uniguy",
    symbol: "uniguy",
    img: "https://avatar.vercel.sh/uniguy",
    time: "57s",
    marketCap: "$3.95K",
    volume: "$281",
    floor: "0.0₂4",
    tx: 4,
    badges: [],
    socials: false,
    changes: [
      { label: "", val: "0%", color: "green" as const },
      { label: "DS 7mo", val: "", color: "gray" as const },
    ],
    addressShort: "38PQ...pump",
  },
];

const MOCK_FINAL_STRETCH = [
  {
    name: "Multi-Tx Max",
    symbol: "MTXMAX",
    img: "https://avatar.vercel.sh/mtxmax?bg=00ff00",
    time: "11h",
    marketCap: "$1.555",
    volume: "$1",
    floor: "0.0₃5",
    tx: 22,
    badges: [],
    socials: false,
    changes: [
      { label: "", val: "44%", color: "red" as const },
      { label: "0% 6mo", val: "", color: "green" as const },
      { label: "", val: "69%", color: "red" as const },
    ],
    addressShort: "GABd...9R4C",
  },
  {
    name: "chimp",
    symbol: "C",
    img: "https://avatar.vercel.sh/chimp",
    time: "6d",
    marketCap: "$712.5",
    volume: "$0",
    floor: "0.0₄8",
    tx: 2,
    badges: [],
    socials: false,
    changes: [
      { label: "", val: "0%", color: "green" as const },
      { label: "0% 0%", val: "", color: "green" as const },
    ],
    addressShort: "4sDe...bb2t",
  },
  {
    name: "MetaMask",
    symbol: "MetaMask",
    img: "https://avatar.vercel.sh/metamask",
    time: "4m",
    marketCap: "$795K",
    volume: "$21K",
    floor: "0.023",
    tx: 454,
    badges: [],
    socials: true,
    changes: [
      { label: "", val: "19%", color: "red" as const },
      { label: "0% 5m", val: "", color: "green" as const },
    ],
    addressShort: "G5b4...Gssb",
  },
  {
    name: "Multi-Tx Max",
    symbol: "MTXMAX",
    img: "https://avatar.vercel.sh/mtxmax?bg=00ff00",
    time: "1h",
    marketCap: "$2.776",
    volume: "$1",
    floor: "0.0₃6",
    tx: 23,
    badges: [],
    socials: false,
    changes: [
      { label: "", val: "64%", color: "red" as const },
      { label: "10%", val: "", color: "red" as const },
    ],
    addressShort: "CS27...PAYd",
  },
];

const MOCK_MIGRATED = [
  {
    name: "X Coin",
    symbol: "X",
    img: "https://avatar.vercel.sh/xcoin?bg=gold",
    time: "3s",
    marketCap: "$24K",
    volume: "$12K",
    floor: "0.0₄3",
    tx: 7,
    badges: [],
    socials: true,
    changes: [
      { label: "", val: "11%", color: "green" as const },
      { label: "DS 2mo", val: "", color: "gray" as const },
      { label: "", val: "50%", color: "red" as const },
    ],
    addressShort: "EA2y...pump",
  },
  {
    name: "The Dynamic Duo",
    symbol: "TDD",
    img: "https://avatar.vercel.sh/tdd",
    time: "54s",
    marketCap: "$176K",
    volume: "$8K",
    floor: "0.0₂7",
    tx: 276,
    badges: [],
    socials: true,
    changes: [
      { label: "", val: "94%", color: "red" as const },
      { label: "0% 6m", val: "", color: "green" as const },
    ],
    addressShort: "9nBF...atQB",
  },
  {
    name: "NVIDIA",
    symbol: "NVIDIA",
    img: "https://avatar.vercel.sh/nvidia?bg=76b900",
    time: "56s",
    marketCap: "$367K",
    volume: "$13K",
    floor: "0.0₃3",
    tx: 46,
    badges: [],
    socials: true,
    changes: [
      { label: "", val: "96%", color: "red" as const },
      { label: "0%", val: "", color: "green" as const },
    ],
    addressShort: "GMs2...guWE",
  },
  {
    name: "NVIDIA",
    symbol: "NVDA",
    img: "https://avatar.vercel.sh/nvda?bg=76b900",
    time: "2m",
    marketCap: "$1.47M",
    volume: "$29K",
    floor: "0.014",
    tx: 1555,
    badges: [],
    socials: false,
    changes: [
      { label: "", val: "97%", color: "red" as const },
      { label: "20%", val: "", color: "red" as const },
    ],
    addressShort: "Dzht...PUCQ",
  },
  {
    name: "The republican face",
    symbol: "Republican",
    img: "https://avatar.vercel.sh/repub",
    time: "2m",
    marketCap: "$1.95M",
    volume: "$34K",
    floor: "0.0₂3",
    tx: 502,
    badges: [],
    socials: true,
    changes: [
      { label: "", val: "98%", color: "red" as const },
      { label: "20%", val: "", color: "red" as const },
    ],
    addressShort: "3ekf...7oj4",
  },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-black text-zinc-300 font-sans selection:bg-cyan-500/30">
      <div className="grid grid-cols-1 md:grid-cols-3 h-screen overflow-hidden">
        <Column title="New Pairs">
          {MOCK_NEW_PAIRS.map((token, i) => (
            <TokenCard key={i} data={token} />
          ))}
          {/* Duplicate for fill */}
          {MOCK_NEW_PAIRS.map((token, i) => (
            <TokenCard key={`d-${i}`} data={token} />
          ))}
        </Column>
        
        <Column title="Final Stretch">
           {MOCK_FINAL_STRETCH.map((token, i) => (
            <TokenCard key={i} data={token} />
          ))}
           {MOCK_FINAL_STRETCH.map((token, i) => (
            <TokenCard key={`d-${i}`} data={token} />
          ))}
        </Column>

        <Column title="Migrated">
           {MOCK_MIGRATED.map((token, i) => (
            <TokenCard key={i} data={token} />
          ))}
           {MOCK_MIGRATED.map((token, i) => (
            <TokenCard key={`d-${i}`} data={token} />
          ))}
        </Column>
      </div>
    </div>
  );
}