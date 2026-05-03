import type { PropertiesRetrieve200 } from "@/gen/types/PropertiesRetrieve";
import { useStickySectionNavigation } from "@/hooks/use-sticky-section-navigation.tsx";
import { getRouteApi } from "@tanstack/react-router";

import { StickySectionNavigation } from "@/components/blocks/sticky-section-navigation.tsx";
import { getPropertyForms } from "@/components/features/properties/forms/get-property-forms.tsx";
import { type PropertyDetailSection } from "@/components/features/properties/properties.types.ts";

const routeApi = getRouteApi("/app/p/$puuid/s/details");

interface DetailsSectionProps {
  property: PropertiesRetrieve200;
}

const DetailsSection = ({ property }: DetailsSectionProps) => {
  const navigate = routeApi.useNavigate();
  const search = routeApi.useSearch();
  const activeSection = search.section;

  // Get dynamic forms based on property type
  const dynamicSections = getPropertyForms(property);

  // Handle section change
  const handleSectionChange = (sectionId: PropertyDetailSection) => {
    navigate({
      search: (prev) => ({
        ...prev,
        section: sectionId,
      }),
      replace: true,
    });
  };

  // Use the sticky navigation hook
  const {
    scrollRef,
    showLeftShadow,
    showRightShadow,
    scrollY,
    sectionsWithObservers,
    handleSectionClick,
    checkScrollIndicators,
  } = useStickySectionNavigation({
    sections: dynamicSections,
    activeSection,
    onSectionChange: handleSectionChange,
  });

  return (
    <StickySectionNavigation
      sections={sectionsWithObservers}
      activeSection={activeSection}
      onSectionClick={handleSectionClick}
      scrollRef={scrollRef}
      showLeftShadow={showLeftShadow}
      showRightShadow={showRightShadow}
      scrollY={scrollY}
      onScroll={checkScrollIndicators}
      desktopTitle="Property details sections"
    />
  );
};

export { DetailsSection };
