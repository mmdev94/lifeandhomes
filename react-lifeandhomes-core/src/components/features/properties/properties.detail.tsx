import { useEffect, useRef, useState } from "react";

import {
  ArrowTopRightOnSquareIcon,
  HomeModernIcon,
  InformationCircleIcon,
} from "@heroicons/react/20/solid";
import { Outlet } from "@tanstack/react-router";

import type { PropertiesDetailProps } from "@/components/features/properties/properties.types.ts";
import {
  formatPropertyInfo,
} from "@/components/features/properties/properties.utils.ts";
import { Button } from "@/components/ui";
import { Divider } from "@/components/ui/divider.tsx";
import { Heading } from "@/components/ui/heading.tsx";
import { Link } from "@/components/ui/link.tsx";

const PropertiesDetail = ({ property }: PropertiesDetailProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftShadow, setShowLeftShadow] = useState(false);
  const [showRightShadow, setShowRightShadow] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const sectionNav = [
    {
      name: "Details",
      href: `/p/${property.uuid}/s/details`,
    },
    {
      name: "Documents",
      href: `/p/${property.uuid}/s/documents`,
    },
    {
      name: "History",
      href: `/p/${property.uuid}/s/history`,
    },
  ];


  const checkScrollIndicators = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftShadow(scrollLeft > 0);
      setShowRightShadow(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  useEffect(() => {
    checkScrollIndicators();

    const handleResize = () => checkScrollIndicators();
    const handleScroll = () => setScrollY(window.scrollY);

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {/* Header Section - Always Visible */}
      <div className="mt-4 mb-8 pt-[86px] sm:pt-0 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
              <Heading>
                <Link
                  to="/app"
                  className="hover:underline border-zinc-400 group flex items-center underline-offset-4 decoration-zinc-500 dark:decoration-zinc-400"
                >
                  {property.formatted_address}
                  <ArrowTopRightOnSquareIcon
                    aria-hidden="true"
                    className="size-5 shrink-0 ml-1.5 invisible group-hover:visible text-zinc-500 dark:text-zinc-400"
                  />
                </Link>
              </Heading>
              {/* <Badge color="blue">Active</Badge> */}
            </div>
            <div className="mt-2 text-sm/6 text-zinc-500 grid grid-cols-2 gap-x-4 gap-y-2 sm:flex sm:items-center sm:gap-x-4">
              <div className="flex items-center text-sm">
                <HomeModernIcon
                  aria-hidden="true"
                  className="size-5 shrink-0 mr-1.5"
                />
                {property.property_sub_type || property.property_type}
              </div>

              <div className="flex items-center text-sm">
                <InformationCircleIcon
                  aria-hidden="true"
                  className="size-5 shrink-0 mr-1.5"
                />
                {formatPropertyInfo(property)}
              </div>
{/* 
              <div className="flex items-center text-sm">
                <CalendarDaysIcon
                  aria-hidden="true"
                  className="size-5 shrink-0 mr-1.5"
                />
                Listed Date N/A
              </div>

              <div className="flex items-center text-sm">
                <CurrencyDollarIcon
                  aria-hidden="true"
                  className="size-5 shrink-0 mr-1.5"
                />
                Price TBD
              </div> */}
            </div>
          </div>
        </div>

        {/* <div className="flex items-center gap-6">
          <SwitchField>
            <Label htmlFor="toggle_status">Status</Label>
            <Switch
              onClick={handleStatusToggle}
              name="toggle_status"
              color="green"
              checked={false} // TODO: Status should come from associated listing
            />
          </SwitchField>
          <Button outline>
            <MinusCircleIcon />
            Withdraw
          </Button>
        </div> */}
      </div>

      {/* Stats Section */}
      {/* TODO: Stats should come from associated listing data
      <div className="mt-8 max-sm:hidden">
        <Divider />
        <div className={"mt-1 grid gap-8 grid-cols-6"}>
          <Stat
            title={"Days listed"}
            value={"--"}
            description={"Days on market"}
          />
          <Stat
            title={"Total Views"}
            value={"--"}
            description={"Not available"}
          />
          <Stat title={"Saves"} value={"--"} description={"Not available"} />
          <Stat title={"Showings"} value={"--"} description={"Not available"} />
          <Stat
            title={"Inquiries"}
            value={"--"}
            description={"Not available"}
          />
          <Stat
            title={"Price/Sqft"}
            value={
              "--"
            }
            description={"Per square foot"}
          />
        </div>
      </div>
      */}

      {/* Mobile Sticky Navigation */}
      <div
        className="sm:hidden fixed left-0 right-0 z-30 bg-white dark:bg-zinc-900 transition-all duration-200"
        style={{ top: scrollY > 50 ? "-0.9rem" : "3.2rem" }}
      >
        <Divider />
        <div className="relative py-3">
          {/* Left shadow indicator */}
          <div
            className={`absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white dark:from-zinc-900 to-transparent pointer-events-none z-10 transition-opacity duration-200 ${
              showLeftShadow ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Right shadow indicator */}
          <div
            className={`absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white dark:from-zinc-900 to-transparent pointer-events-none z-10 transition-opacity duration-200 ${
              showRightShadow ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Scrollable navigation container */}
          <div
            ref={scrollRef}
            onScroll={checkScrollIndicators}
            className="overflow-x-auto scrollbar-hide"
          >
            <div className="flex items-center gap-x-5 px-4">
              {sectionNav.map((item) => (
                <Button
                  plain
                  href={item.href}
                  key={item.name}
                  className="whitespace-nowrap"
                >
                  {item.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
        <Divider />
      </div>

      {/* Mobile Content */}
      <div className="sm:hidden">
        {/* Spacer for fixed nav */}
        <div className="h-[3.75rem]"></div>
        <div className="dark:bg-zinc-950 bg-zinc-100 p-6 rounded-lg ring-1 ring-zinc-950/8 dark:ring-white/10 min-h-screen">
          <Outlet />
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden sm:block">
        {/* Sticky Navigation Section */}
        <div className="sticky top-[1.5rem] z-30 bg-white dark:bg-zinc-900 py-8 md:pb-0 shadow-md">
          <Divider />
          <div className="py-3 flex items-center gap-x-5">
            {sectionNav.map((item) => (
              <Button plain href={item.href} key={item.name}>
                {item.name}
              </Button>
            ))}
          </div>
          <Divider />
        </div>

        {/* Scrollable Content Section */}
        <div className="flex-1 min-h-0">
          <div className="dark:bg-zinc-950 bg-zinc-100 p-6 rounded-lg ring-1 ring-zinc-950/8 dark:ring-white/10">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
};

export { PropertiesDetail };
