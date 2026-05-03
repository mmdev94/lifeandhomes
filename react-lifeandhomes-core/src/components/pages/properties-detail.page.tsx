import type { FC } from "react";

import { propertiesRetrieveQueryOptions } from "@/gen";
import { useSuspenseQuery } from "@tanstack/react-query";

import { Breadcrumbs } from "@/components/blocks/breadcrumbs/breadcrumbs.tsx";
import { PropertiesDetail } from "@/components/features/properties/properties.detail.tsx";

interface PropertiesDetailPage {
  puuid: string;
}

const PropertiesDetailPage: FC<PropertiesDetailPage> = ({ puuid }) => {
  const propertyDetailQuery = useSuspenseQuery(
    propertiesRetrieveQueryOptions(puuid),
  );

  return (
    <>
      <Breadcrumbs
        pages={[
          { name: "Properties", href: "/app/p", current: false },
          {
            name: `Property ${propertyDetailQuery.data.uuid.slice(-8)}`,
            href: "/app/p/$puuid/s/details",
            current: true,
          },
        ]}
      />
      <PropertiesDetail property={propertyDetailQuery.data} />
    </>
  );
};

export { PropertiesDetailPage };
