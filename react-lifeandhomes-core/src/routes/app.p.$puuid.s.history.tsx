import { createFileRoute } from "@tanstack/react-router";

import { HistorySection } from "@/components/features/properties/sections/history.section.tsx";

export const Route = createFileRoute("/app/p/$puuid/s/history")({
  component: HistorySection,
});
