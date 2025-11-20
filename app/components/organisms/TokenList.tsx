import { Zap, Filter, Settings, ArrowUpDown } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ColumnProps {
  title: string;
  children: React.ReactNode;
  highlight?: boolean;
}

export default function Column({ title, children, highlight }: ColumnProps) {
  return (
    <div className="flex flex-col h-full border-r border-zinc-800 last:border-r-0 bg-black">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-800 bg-[#0a0a0a]">
        <div className="flex items-center gap-2">
          <span className={`text-sm font-bold ${highlight ? 'text-white' : 'text-zinc-200'}`}>
            {title}
          </span>
        </div>
        
        {/* Controls */}
        <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-2 py-1 bg-zinc-900 rounded border border-zinc-800">
                <Zap className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                <span className="text-[10px] text-zinc-400 font-mono">0</span>
            </div>
            
            <div className="flex text-[10px] font-bold text-zinc-500">
                <button className="hover:text-cyan-400 px-1">P1</button>
                <button className="hover:text-cyan-400 px-1 text-cyan-500">P2</button>
                <button className="hover:text-cyan-400 px-1">P3</button>
            </div>
            
            <Settings className="w-3 h-3 text-zinc-500 cursor-pointer hover:text-zinc-300" />
        </div>
      </div>

      {/* List */}
      <ScrollArea className="flex-1 h-[calc(100vh-50px)] bg-black">
        <div className="flex flex-col">
            {children}
        </div>
      </ScrollArea>
    </div>
  );
}