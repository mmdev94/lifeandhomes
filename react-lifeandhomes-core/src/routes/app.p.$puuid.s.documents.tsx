import { createFileRoute } from "@tanstack/react-router";

import { DocumentsSection } from "@/components/features/properties/sections/documents.section.tsx";

export const Route = createFileRoute("/app/p/$puuid/s/documents")({
  component: DocumentsSection,
});
