import type { FC } from "react";

import { Badge } from "@/components/ui/badge.tsx";

interface StatProps {
  title: string;
  value: string;
  change?: string;
  description?: string;
}

const Stat: FC<StatProps> = ({ title, value, change, description }) => {
  return (
    <div>
      <div className="mt-6 text-lg/6 font-medium sm:text-sm/6">{title}</div>
      <div className="mt-3 text-3xl/8 font-semibold sm:text-2xl/8">{value}</div>
      <div className="mt-3 text-sm/6 sm:text-xs/6">
        {change && (
          <Badge color={change?.startsWith("+") ? "lime" : "pink"}>
            {change}
          </Badge>
        )}{" "}
        {description && <span className="text-zinc-500">{description}</span>}
      </div>
    </div>
  );
};

export { Stat };
