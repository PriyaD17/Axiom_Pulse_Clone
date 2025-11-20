import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Globe, Twitter, Search, FileText, ShieldCheck, Zap, MessageCircle } from "lucide-react";

interface TokenData {
  name: string;
  symbol: string;
  img: string;
  time: string;
  marketCap: string;
  volume: string;
  floor?: string;
  tx: number;
  badges: string[];
  socials: boolean;
  changes: { label: string; val: string; color: "green" | "red" | "gray" }[];
  addressShort: string;
  isMigrated?: boolean;
}

export default function TokenCard({ data }: { data: TokenData }) {
  return (
    <div className="flex gap-3 p-3 border-b border-zinc-800/50 hover:bg-zinc-900/50 transition-colors group bg-[#0a0a0a]">
      {/* Left: Image */}
      <div className="relative shrink-0">
        <Avatar className="h-12 w-12 rounded-md border border-zinc-800">
          <AvatarImage src={data.img} alt={data.symbol} className="object-cover" />
          <AvatarFallback className="rounded-md bg-zinc-800 text-[10px]">{data.symbol.substring(0, 2)}</AvatarFallback>
        </Avatar>
        {/* Network Icon Overlay (mock) */}
        <div className="absolute -bottom-1 -right-1 bg-black rounded-full p-[1px]">
          <div className="w-3 h-3 bg-teal-500 rounded-full border-2 border-black"></div>
        </div>
      </div>

      {/* Middle: Info */}
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        {/* Row 1: Name & Title */}
        <div className="flex items-center gap-1 text-sm leading-none">
          <span className="font-bold text-zinc-100 truncate">{data.symbol}</span>
          <span className="text-zinc-500 text-xs truncate hidden sm:block">{data.name}</span>
          <FileText className="w-3 h-3 text-zinc-600 ml-1" />
        </div>

        {/* Row 2: Time & Socials */}
        <div className="flex items-center gap-2 text-xs mt-1">
          <span className={`font-mono ${data.time.includes('s') ? 'text-green-400' : 'text-zinc-400'}`}>
            {data.time}
          </span>
          <div className="flex gap-1.5 text-zinc-500">
            {data.socials && (
              <>
                <Globe className="w-3 h-3 hover:text-zinc-300 cursor-pointer" />
                <Twitter className="w-3 h-3 hover:text-blue-400 cursor-pointer" />
                <MessageCircle className="w-3 h-3 hover:text-blue-400 cursor-pointer" />
              </>
            )}
            <Search className="w-3 h-3 hover:text-zinc-300 cursor-pointer" />
          </div>
          <div className="flex items-center gap-1 text-zinc-500 text-[10px]">
            <span className="flex items-center"><Zap className="w-2 h-2 mr-0.5"/> 1</span>
            <span className="flex items-center"><ShieldCheck className="w-2 h-2 mr-0.5"/> 0</span>
          </div>
        </div>

        {/* Row 3: Badges / Percentages */}
        <div className="flex items-center gap-2 mt-1.5 overflow-hidden">
          {data.changes.map((change, idx) => (
            <Badge 
              key={idx} 
              variant="outline" 
              className={`
                h-4 px-1 rounded-[2px] text-[9px] font-mono border-0 bg-zinc-900
                ${change.color === 'green' ? 'text-green-500' : change.color === 'red' ? 'text-red-500' : 'text-zinc-500'}
              `}
            >
              {change.label && <span className="opacity-50 mr-1">{change.label}</span>}
              {change.val}
            </Badge>
          ))}
        </div>
        
        {/* Address Hash */}
         <div className="text-[10px] text-zinc-600 font-mono mt-1">{data.addressShort}</div>
      </div>

      {/* Right: Stats & Action */}
      <div className="flex flex-col items-end justify-between min-w-[80px]">
        {/* Market Stats */}
        <div className="text-right space-y-[2px]">
          <div className="flex items-center justify-end gap-1 text-[10px]">
            <span className="text-zinc-500">V</span>
            <span className="text-zinc-200 font-mono">{data.volume}</span>
            <span className="text-zinc-500 ml-1">MC</span>
            <span className="text-cyan-400 font-mono font-bold">{data.marketCap}</span>
          </div>
          <div className="flex items-center justify-end gap-2 text-[10px] font-mono">
             <span className="text-zinc-400">F <span className="text-zinc-200">{data.floor || '-'}</span></span>
             <span className="text-zinc-400">TX <span className="text-zinc-200">{data.tx}</span></span>
          </div>
        </div>

        {/* Buy Button */}
        <Button 
          size="sm" 
          className="h-6 text-[10px] bg-[#4f46e5] hover:bg-[#4338ca] text-white font-bold px-3 py-0 rounded w-full mt-2 flex items-center justify-center gap-1"
        >
          <Zap className="w-3 h-3 fill-white" /> 0 SOL
        </Button>
      </div>
    </div>
  );
}