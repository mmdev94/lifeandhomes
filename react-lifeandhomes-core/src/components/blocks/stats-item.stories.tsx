import { StatsItem } from './stats-item';

export default {
  title: 'Blocks/StatsItem',
  component: StatsItem,
};

export const Default = () => (
  <StatsItem label="Inquiries" value="1,245" sublabel="vs. last 7 days" />
);

export const WithPercentChange = () => (
  <StatsItem label="Saves" value={45} percentChange="+23%" sublabel="this week" />
);

export const LongLabel = () => (
  <StatsItem label="Total Views (All Time)" value="12,345" percentChange="+10%" sublabel="vs. last month" />
);

export const StatsList = () => (
  <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mt-6 border-b border-t border-zinc-200 pt-4 pb-4">
    <StatsItem label="Days Listed" value="18" sublabel="1 new / day" />
    <StatsItem label="Total Views" value="1,245" percentChange="+10%" sublabel="45 new" />
    <StatsItem label="Saves" value="45" percentChange="+10%" sublabel="6 new" />
    <StatsItem label="Showings" value="1,245" percentChange="+10%" sublabel="6 new" />
    <StatsItem label="Inquiries" value="1,245" percentChange="+10%" sublabel="6 new" />
    <StatsItem label="Price/ft²" value="1,245" percentChange="+10%" sublabel="6 new" />
  </div>
); 
