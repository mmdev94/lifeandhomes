import { propertiesListQueryOptions } from "@/gen";
import { useSuspenseQuery } from "@tanstack/react-query";

import { Breadcrumbs } from "@/components/blocks/breadcrumbs/breadcrumbs.tsx";
import { useFormatTableItems } from "@/components/features/properties/properties.hooks.ts";
import { PropertiesTable } from "@/components/features/properties/properties.table.tsx";
import { Heading } from "@/components/ui/heading.tsx";

const PropertiesListPage = () => {
  const propertyListQuery = useSuspenseQuery(propertiesListQueryOptions());
  // Handle both paginated and array responses
  const results = Array.isArray(propertyListQuery.data) 
    ? propertyListQuery.data 
    : propertyListQuery.data?.results;
  const propertiesTableItems = useFormatTableItems(results);

  return (
    <>
      <div className="mb-6">
        <Breadcrumbs
          pages={[{ name: "Properties", href: "/app/p", current: true }]}
        />
      </div>

      <div className="mb-8">
        <Heading>Properties</Heading>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Manage your property listings and track their status.
        </p>
      </div>

      <PropertiesTable properties={propertiesTableItems} />
    </>
  );
};

export { PropertiesListPage };
