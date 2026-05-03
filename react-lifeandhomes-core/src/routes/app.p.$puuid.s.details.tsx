import { propertiesRetrieveQueryOptions } from "@/gen";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { DetailsSection } from "@/components/features/properties/sections/details.section.tsx";
import { detailsSearchSchema } from "@/components/features/properties/properties.types.ts";

export const Route = createFileRoute("/app/p/$puuid/s/details")({
  validateSearch: detailsSearchSchema,
  component: DetailsSectionWithData,
});

// This component fetches the property data and passes it to the DetailsSection component.
function DetailsSectionWithData() {
  const params = Route.useParams();
  const { data: property } = useSuspenseQuery(
    propertiesRetrieveQueryOptions(params.puuid),
  );

  return <DetailsSection property={property} />;
}
