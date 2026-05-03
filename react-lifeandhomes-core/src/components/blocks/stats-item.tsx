interface StatsItemProps {
  label: string;
  value: string | number;
  percentChange?: string;
  sublabel?: string;
}

export function StatsItem({ label, value, percentChange, sublabel }: StatsItemProps) {
  return (
    <div className="flex flex-col items-center justify-center min-w-[110px] min-h-[90px]">
      <div className="text-xs font-mono text-zinc-800 mb-1">{label}</div>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold font-mono text-zinc-900">{value}</span>
        {percentChange && (
          <span className="text-sm font-mono text-green-600 font-bold">{percentChange}</span>
        )}
      </div>
      {sublabel && <div className="text-xs font-mono text-zinc-700 mt-1">{sublabel}</div>}
    </div>
  );
} 
