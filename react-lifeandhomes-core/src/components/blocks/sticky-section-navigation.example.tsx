// [INFO]: Commenting this example because it's a general example but the
// useStickyNavigation hook is specific to properties and sections. It contains
// a fixed amount of sections and observers, which is not ideal for a general example.

// Example usage of the StickySectionNavigation component
// import { useState } from "react";
//
// import {
//   type Section,
//   useStickySectionNavigation,
// } from "@/hooks/use-sticky-section-navigation.tsx";
//
// import { StickySectionNavigation } from "@/components/blocks/sticky-section-navigation.tsx";
// import type { PropertyDetailSection } from "@/components/features/properties/properties.types.ts";
//
// // Example 1: Settings Page with Multiple Sections
// export const SettingsPageExample = () => {
//   const [activeSection, setActiveSection] = useState("profile");
//
//   // Define your sections
//   const sections: Section[] = [
//     {
//       id: "profile",
//       title: "Profile Settings",
//       component: <ProfileSettingsForm />,
//     },
//     {
//       id: "security",
//       title: "Security",
//       component: <SecuritySettings />,
//     },
//     {
//       id: "notifications",
//       title: "Notifications",
//       component: <NotificationPreferences />,
//     },
//     {
//       id: "billing",
//       title: "Billing & Subscription",
//       component: <BillingSettings />,
//     },
//   ];
//
//   // Handle section changes
//   const handleSectionChange = (sectionId: PropertyDetailSection) => {
//     setActiveSection(sectionId);
//   };
//
//   // Use the hook
//   const navigationProps = useStickySectionNavigation({
//     sections,
//     activeSection,
//     onSectionChange: handleSectionChange,
//   });
//
//   return (
//     <StickySectionNavigation
//       {...navigationProps}
//       sections={navigationProps.sectionsWithObservers}
//       activeSection={activeSection}
//       onSectionClick={navigationProps.handleSectionClick}
//       onScroll={navigationProps.checkScrollIndicators}
//       desktopTitle="Settings"
//     />
//   );
// };
//
// // Example 2: Documentation Page with Custom Offsets
// export const DocumentationPageExample = () => {
//   const [activeSection, setActiveSection] = useState("getting-started");
//
//   const sections = [
//     {
//       id: "getting-started",
//       title: "Getting Started",
//       component: <GettingStartedContent />,
//     },
//     {
//       id: "installation",
//       title: "Installation",
//       component: <InstallationGuide />,
//     },
//     {
//       id: "configuration",
//       title: "Configuration",
//       component: <ConfigurationDocs />,
//     },
//     {
//       id: "api-reference",
//       title: "API Reference",
//       component: <ApiReference />,
//     },
//   ];
//
//   const navigationProps = useStickySectionNavigation({
//     sections,
//     activeSection,
//     onSectionChange: setActiveSection,
//     scrollOffset: 100, // Custom scroll offset
//     observerOptions: {
//       rootMargin: "-20% 0px -70% 0px", // Custom observer margins
//     },
//   });
//
//   return (
//     <StickySectionNavigation
//       {...navigationProps}
//       sections={navigationProps.sectionsWithObservers}
//       activeSection={activeSection}
//       onSectionClick={navigationProps.handleSectionClick}
//       onScroll={navigationProps.checkScrollIndicators}
//       desktopTitle="Documentation"
//       desktopTopOffset="10rem" // Custom desktop offset
//       mobileTopOffset={{ scrolled: "3rem", default: "6rem" }} // Custom mobile offsets
//       scrollMarginTop={{ mobile: "scroll-mt-24", desktop: "sm:scroll-mt-32" }} // Custom scroll margins
//     />
//   );
// };
//
// // Example 3: Product Details Page
// export const ProductDetailsExample = () => {
//   const [activeSection, setActiveSection] = useState("overview");
//
//   const sections = [
//     {
//       id: "overview",
//       title: "Overview",
//       component: <ProductOverview />,
//     },
//     {
//       id: "specifications",
//       title: "Specifications",
//       component: <ProductSpecs />,
//     },
//     {
//       id: "reviews",
//       title: "Customer Reviews",
//       component: <ProductReviews />,
//     },
//     {
//       id: "related",
//       title: "Related Products",
//       component: <RelatedProducts />,
//     },
//   ];
//
//   const navigationProps = useStickySectionNavigation({
//     sections,
//     activeSection,
//     onSectionChange: setActiveSection,
//   });
//
//   return (
//     <div className="max-w-7xl mx-auto">
//       <StickySectionNavigation
//         {...navigationProps}
//         sections={navigationProps.sectionsWithObservers}
//         activeSection={activeSection}
//         onSectionClick={navigationProps.handleSectionClick}
//         onScroll={navigationProps.checkScrollIndicators}
//         desktopTitle="Product Details"
//       />
//     </div>
//   );
// };
//
// // Placeholder components for the examples
// const ProfileSettingsForm = () => <div>Profile Settings Form</div>;
// const SecuritySettings = () => <div>Security Settings</div>;
// const NotificationPreferences = () => <div>Notification Preferences</div>;
// const BillingSettings = () => <div>Billing Settings</div>;
// const GettingStartedContent = () => <div>Getting Started Content</div>;
// const InstallationGuide = () => <div>Installation Guide</div>;
// const ConfigurationDocs = () => <div>Configuration Docs</div>;
// const ApiReference = () => <div>API Reference</div>;
// const ProductOverview = () => <div>Product Overview</div>;
// const ProductSpecs = () => <div>Product Specifications</div>;
// const ProductReviews = () => <div>Product Reviews</div>;
// const RelatedProducts = () => <div>Related Products</div>;
