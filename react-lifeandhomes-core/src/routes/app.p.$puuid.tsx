import { propertiesRetrieveQueryOptions } from "@/gen";
import { createFileRoute, redirect } from "@tanstack/react-router";

import { PropertiesDetailPage } from "@/components/pages/properties-detail.page.tsx";

export const Route = createFileRoute("/app/p/$puuid")({
  beforeLoad: ({ location, params }) => {
    // If we're exactly at /p/$puuid, redirect to details
    if (location.pathname === `/app/p/${params.puuid}`) {
      throw redirect({
        to: "/app/p/$puuid/s/details",
        params: { puuid: params.puuid },
      });
    }
  },
  loader: async ({ context: { queryClient }, params }) => {
    await queryClient.ensureQueryData(
      propertiesRetrieveQueryOptions(params.puuid),
    );
  },
  component: DetailComponent,
});

function DetailComponent() {
  const params = Route.useParams();

  return <PropertiesDetailPage puuid={params.puuid} />;
}
