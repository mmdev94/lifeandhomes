import { useState, useEffect, useRef } from "react";
// import { LayoutNavbar } from "@/components/ui/layout-navbar";
// import { Breadcrumbs } from "@/components/ui/breadcrumb";
// import { Button } from "@/components/ui/button";
// import { ListingSummaryWithTransition } from "@/components/blocks/listing-summary";
// import { StatsItem } from "@/components/blocks/stats-item";
// import { Tabs } from "@/components/ui/tabs";
// import { DetailBlocks } from "@/components/blocks/detail-blocks";
// import { twMerge } from "tailwind-merge";

const ListingDetailsPage = () => {
  const [, setIsHeaderMinimized] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (headerRef.current) {
        const headerRect = headerRef.current.getBoundingClientRect();
        const shouldBeMinimized = headerRect.top <= 0;
        setIsHeaderMinimized(shouldBeMinimized);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // const breadcrumbItems = [
  //   { label: "Properties", href: "#" },
  //   { label: "Active Listings", href: "#" },
  //   { label: "MLS# 123-456" },
  // ];

  // const statsData = [
  //   { label: "Occupancy", value: "92%", sublabel: "55 of 60 units" },
  //   { label: "Monthly Income", value: "$4,500", sublabel: "Gross Collected" },
  //   {
  //     label: "Views",
  //     value: "1,245",
  //     percentChange: "+23%",
  //     sublabel: "vs. last 7 days",
  //   },
  //   {
  //     label: "Inquiries",
  //     value: "1,245",
  //     percentChange: "+23%",
  //     sublabel: "vs. last 7 days",
  //   },
  //   {
  //     label: "Price/sqft",
  //     value: "$245",
  //     percentChange: "+23%",
  //     sublabel: "vs. last 7 days",
  //   },
  // ];

  // const listingData = {
  //   mls: "123-456",
  //   listedDate: "June 5, 2024",
  //   daysListed: 18,
  //   address: "123 Main St, Providence, RI 02806",
  //   status: "Active",
  //   propertyType: "Single Family Home",
  //   beds: "4",
  //   baths: "3.5",
  //   sqft: "2,500",
  //   price: "$385,000",
  //   onChangeStatus: () => console.log("Change status clicked"),
  //   onWithdraw: () => console.log("Withdraw clicked"),
  // };

  // const [currentTab, setCurrentTab] = useState("Details");

  // const tabsData = [
  //   { name: "Details", href: "#details", current: currentTab === "Details" },
  //   { name: "Showings", href: "#showings", current: currentTab === "Showings" },
  //   {
  //     name: "Marketing",
  //     href: "#marketing",
  //     current: currentTab === "Marketing",
  //   },
  //   {
  //     name: "Documents",
  //     href: "#documents",
  //     current: currentTab === "Documents",
  //   },
  //   { name: "History", href: "#history", current: currentTab === "History" },
  // ];

  // type Tab = { name: string; href: string; current?: boolean };

  // const handleTabChange = (tab: Tab) => {
  //   setCurrentTab(tab.name);
  // };

  return (
    // <LayoutNavbar
    //   headerRef={headerRef}
    //   header={
    //     <div className="flex flex-col w-full">
    //       <div className="flex items-center justify-between w-full h-14 px-4 md:px-6 lg:px-8">
    //         <div className="flex-1 min-w-0">
    //           <Breadcrumbs items={breadcrumbItems} />
    //         </div>
    //
    //         <div className="flex items-center flex-shrink-0">
    //           <div className="flex md:hidden">
    //             <Button color="dark/zinc">Save Changes</Button>
    //           </div>
    //           <div className="hidden md:flex gap-2">
    //             <Button outline>Preview Listing</Button>
    //             <Button color="dark/zinc">Save Changes</Button>
    //           </div>
    //         </div>
    //       </div>
    //
    //       <div className="p-0">
    //         <ListingSummaryWithTransition {...listingData} isMinimized={isHeaderMinimized} />
    //       </div>
    //
    //       {!isHeaderMinimized && (
    //         <div className={twMerge("grid grid-cols-2 gap-4 px-8 py-4 border-b border-zinc-200 md:grid-cols-none md:flex md:justify-between")}>
    //           {statsData.map((stat, index) => (
    //             <StatsItem
    //               key={index}
    //               label={stat.label}
    //               value={stat.value}
    //               percentChange={stat.percentChange}
    //               sublabel={stat.sublabel}
    //             />
    //           ))}
    //         </div>
    //       )}
    //
    //       <div className="border-b border-zinc-200 bg-white">
    //         <Tabs tabs={tabsData} onTabChange={handleTabChange} />
    //       </div>
    //     </div>
    //   }
    // >
    //   {currentTab === 'Details' ? (
    //     <DetailBlocks />
    //   ) : (
    //     <div className="p-0">Listing details content goes here.</div>
    //   )}
    // </LayoutNavbar>
    <div />
  );
};

export { ListingDetailsPage };
